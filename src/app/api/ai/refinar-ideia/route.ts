import { NextRequest, NextResponse } from "next/server"
import { refineIdea } from "@/lib/ai"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const { title, description } = await req.json()
    if (!title?.trim() || !description?.trim()) {
      return NextResponse.json({ error: "Título e descrição obrigatórios" }, { status: 400 })
    }

    const refined = await refineIdea({ title, description })

    return NextResponse.json(refined)
  } catch (error) {
    console.error("Erro ao refinar ideia:", error)
    return NextResponse.json({ error: "Erro ao refinar ideia" }, { status: 500 })
  }
}
