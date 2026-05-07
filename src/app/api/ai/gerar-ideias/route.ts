import { NextRequest, NextResponse } from "next/server"
import { generateIdeas } from "@/lib/ai"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const { topic } = await req.json()
    if (!topic?.trim()) {
      return NextResponse.json({ error: "Tema é obrigatório" }, { status: 400 })
    }

    const ideas = await generateIdeas(topic)

    const saved = await Promise.all(
      ideas.map((idea: { title: string; description: string; niche: string; angle: string; targetAudience: string }) =>
        prisma.idea.create({
          data: {
            title: idea.title,
            description: idea.description,
            niche: idea.niche || null,
            angle: idea.angle || null,
            targetAudience: idea.targetAudience || null,
            source: "manual",
            userId: session.user.id,
          },
        })
      )
    )

    return NextResponse.json({ ideas: saved })
  } catch (error) {
    console.error("Erro ao gerar ideias:", error)
    return NextResponse.json({ error: "Erro ao gerar ideias" }, { status: 500 })
  }
}
