import { NextRequest, NextResponse } from "next/server"
import { writeScript } from "@/lib/ai"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const { title, description, tone } = await req.json()
    if (!title?.trim() || !description?.trim()) {
      return NextResponse.json({ error: "Título e descrição obrigatórios" }, { status: 400 })
    }

    const script = await writeScript({ title, description, tone })

    const saved = await prisma.script.create({
      data: {
        title: script.title,
        content: script.sections,
        tone: tone || "educacional",
        wordCount: script.wordCount,
        userId: session.user.id,
      },
    })

    return NextResponse.json({ ...script, id: saved.id })
  } catch (error) {
    console.error("Erro ao escrever roteiro:", error)
    return NextResponse.json({ error: "Erro ao escrever roteiro" }, { status: 500 })
  }
}
