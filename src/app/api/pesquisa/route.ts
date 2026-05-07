import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const { query } = await req.json()
    if (!query?.trim()) {
      return NextResponse.json({ error: "Termo de busca obrigatório" }, { status: 400 })
    }

    const trends: Array<{ keyword: string; source: string; volume: number; relatedTopics: string[] }> = []

    // Busca no YouTube Data API
    const YT_API_KEY = process.env.YOUTUBE_API_KEY
    if (YT_API_KEY) {
      try {
        const ytRes = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=5&key=${YT_API_KEY}`
        )
        const ytData = await ytRes.json()
        if (ytData.items) {
          trends.push({
            keyword: query,
            source: "youtube",
            volume: ytData.pageInfo?.totalResults || 0,
            relatedTopics: ytData.items.map((i: { snippet: { title: string } }) => i.snippet.title).slice(0, 5),
          })
        }
      } catch (e) {
        console.error("Erro YouTube API:", e)
      }
    }

    // Salva trends no banco
    if (trends.length > 0) {
      await prisma.trend.createMany({
        data: trends.map((t) => ({
          source: t.source,
          keyword: t.keyword,
          volume: t.volume,
          relatedTopics: t.relatedTopics,
        })),
      })
    }

    return NextResponse.json({ trends })
  } catch (error) {
    console.error("Erro na pesquisa:", error)
    return NextResponse.json({ error: "Erro ao buscar tendências" }, { status: 500 })
  }
}
