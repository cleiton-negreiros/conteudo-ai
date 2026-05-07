import { NextRequest, NextResponse } from "next/server"
import { generateContent } from "@/lib/ai"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const audio = formData.get("audio") as File | null

    if (!audio) {
      return NextResponse.json({ error: "Arquivo de áudio obrigatório" }, { status: 400 })
    }

    const buffer = await audio.arrayBuffer()

    const transcription = await prisma.transcription.create({
      data: {
        videoUrl: "",
        transcript: [],
        status: "processing",
        userId: session.user.id,
      },
    })

    // Chama Whisper via Hugging Face
    const response = await fetch(
      "https://api-inference.huggingface.co/models/openai/whisper-large-v3",
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY || ""}`,
          "Content-Type": audio.type || "audio/mpeg",
        },
        method: "POST",
        body: buffer,
      }
    )

    if (!response.ok) {
      throw new Error("Falha na transcrição via Hugging Face")
    }

    const whisperResult = await response.json()

    const segments = (whisperResult.chunks || []).map(
      (chunk: { timestamp: number[]; text: string }) => ({
        start: chunk.timestamp[0],
        end: chunk.timestamp[1],
        text: chunk.text.trim(),
      })
    )

    const fullText = segments.map((s: { text: string }) => s.text).join(" ")

    const summaryPrompt = `Resuma o texto a seguir em 3 frases e extraia palavras-chave SEO e um título sugestivo:
    
    "${fullText.substring(0, 3000)}"
    
    Formato JSON: { "summary": "...", "seoKeywords": [...], "suggestedTitle": "..." }`

    const summaryResult = await generateContent(summaryPrompt)
    const parsed = JSON.parse(
      summaryResult.replace(/```json?/g, "").replace(/```/g, "").trim()
    )

    const updated = await prisma.transcription.update({
      where: { id: transcription.id },
      data: {
        transcript: segments,
        summary: parsed.summary,
        seoKeywords: parsed.seoKeywords || [],
        suggestedTitle: parsed.suggestedTitle || "",
        status: "completed",
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error("Erro na transcrição:", error)
    return NextResponse.json({ error: "Erro ao transcrever áudio" }, { status: 500 })
  }
}
