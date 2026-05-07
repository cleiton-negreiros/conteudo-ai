"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileText, Sparkles } from "lucide-react"

interface ScriptSection {
  heading: string
  content: string
  duration_seconds: number
}

interface ScriptResult {
  title: string
  sections: ScriptSection[]
  totalDuration: number
  wordCount: number
}

export default function RoteirosPage() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tone, setTone] = useState("educacional")
  const [loading, setLoading] = useState(false)
  const [script, setScript] = useState<ScriptResult | null>(null)
  const [error, setError] = useState("")

  async function generateScript() {
    if (!title.trim() || !description.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/ai/escrever-roteiro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, tone }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setScript(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao gerar roteiro")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="size-6" />
          Roteiros
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Crie roteiros completos para seus vídeos
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Novo Roteiro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Título do Conteúdo"
            placeholder="Ex: Como criar conteúdo viral"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Descrição
            </label>
            <textarea
              className="flex min-h-[100px] w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900"
              placeholder="Descreva o conteúdo do roteiro..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Tom do Roteiro
            </label>
            <select
              className="flex h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              <option value="educacional">Educacional</option>
              <option value="entretenimento">Entretenimento</option>
              <option value="inspiracional">Inspiracional</option>
              <option value="tutorial">Tutorial</option>
              <option value="humoristico">Humorístico</option>
            </select>
          </div>
          <Button onClick={generateScript} loading={loading}>
            <Sparkles className="size-4" />
            Gerar Roteiro
          </Button>
          {error && <p className="text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {script && (
        <Card>
          <CardHeader>
            <CardTitle>{script.title}</CardTitle>
            <p className="text-sm text-neutral-500">
              ~{script.wordCount} palavras · {Math.round(script.totalDuration / 60)} min de vídeo
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {script.sections.map((section, i) => (
              <div key={i}>
                <h3 className="font-semibold text-sm text-neutral-500 uppercase mb-2">
                  {section.heading}
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 whitespace-pre-line">
                  {section.content}
                </p>
                <p className="text-xs text-neutral-400 mt-1">~{section.duration_seconds}s</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
