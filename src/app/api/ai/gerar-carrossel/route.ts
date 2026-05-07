import { NextRequest, NextResponse } from "next/server"
import { generateCarouselText } from "@/lib/ai"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const { script, slideCount } = await req.json()
    if (!script?.trim()) {
      return NextResponse.json({ error: "Conteúdo do roteiro obrigatório" }, { status: 400 })
    }

    const slides = await generateCarouselText(script, slideCount || 5)

    const saved = await prisma.carouselPost.create({
      data: {
        slides,
        status: "completed",
        userId: session.user.id,
      },
    })

    return NextResponse.json({ slides, id: saved.id })
  } catch (error) {
    console.error("Erro ao gerar carrossel:", error)
    return NextResponse.json({ error: "Erro ao gerar carrossel" }, { status: 500 })
  }
}
