"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, Upload, Play } from "lucide-react"

interface TranscriptSegment {
  start: number
  end: number
  text: string
}

interface TranscriptionResult {
  id: string
  transcript: TranscriptSegment[]
  summary: string
  seoKeywords: string[]
  suggestedTitle: string
}

export default function TranscricaoPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TranscriptionResult | null>(null)
  const [error, setError] = useState("")

  async function handleTranscribe() {
    if (!file) return
    setLoading(true)
    setError("")
    try {
      const formData = new FormData()
      formData.append("audio", file)

      const res = await fetch("/api/ai/transcrever", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setResult(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao transcrever")
    } finally {
      setLoading(false)
    }
  }

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Mic className="size-6" />
          Transcrição
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Transcreva vídeos e áudios automaticamente
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload de Áudio/Vídeo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="flex flex-1 cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-neutral-300 p-4 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500">
              <Upload className="size-5 text-neutral-400" />
              <span className="text-sm text-neutral-500">
                {file ? file.name : "Clique para selecionar um arquivo"}
              </span>
              <input
                type="file"
                accept="audio/*,video/*"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
            <Button onClick={handleTranscribe} disabled={!file} loading={loading}>
              <Play className="size-4" />
              Transcrever
            </Button>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {result && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Resumo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs font-medium text-neutral-400 uppercase">Título Sugerido</p>
                <p className="font-medium">{result.suggestedTitle}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-neutral-400 uppercase">Resumo</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{result.summary}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-neutral-400 uppercase">Palavras-chave SEO</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {result.seoKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium dark:bg-neutral-800"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Transcrição</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.transcript.map((seg, i) => (
                <div key={i} className="flex gap-3">
                  <span className="shrink-0 text-xs font-mono text-neutral-400 w-12 pt-0.5">
                    {formatTime(seg.start)}
                  </span>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">{seg.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
