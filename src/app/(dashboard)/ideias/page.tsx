"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lightbulb, Sparkles, RefreshCw, ChevronDown, ChevronUp } from "lucide-react"

interface Idea {
  id: string
  title: string
  description: string
  niche: string
  angle: string
  targetAudience: string
}

export default function IdeiasPage() {
  const [topic, setTopic] = useState("")
  const [loading, setLoading] = useState(false)
  const [refining, setRefining] = useState<string | null>(null)
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [refined, setRefined] = useState<Record<string, unknown> | null>(null)
  const [selectedIdea, setSelectedIdea] = useState<string | null>(null)
  const [error, setError] = useState("")

  async function generateIdeas() {
    if (!topic.trim()) return
    setLoading(true)
    setError("")
    setRefined(null)
    try {
      const res = await fetch("/api/ai/gerar-ideias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setIdeas(data.ideas)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao gerar ideias")
    } finally {
      setLoading(false)
    }
  }

  async function refineIdea(idea: Idea) {
    setRefining(idea.id)
    setSelectedIdea(idea.id)
    setError("")
    try {
      const res = await fetch("/api/ai/refinar-ideia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: idea.title, description: idea.description }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setRefined(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao refinar ideia")
    } finally {
      setRefining(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Lightbulb className="size-6" />
          Ideias
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Gere e refine ideias para seu próximo conteúdo
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gerar Novas Ideias</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Digite um tema..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generateIdeas()}
            />
            <Button onClick={generateIdeas} loading={loading}>
              <Sparkles className="size-4" />
              Gerar
            </Button>
          </div>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {ideas.length > 0 && (
        <div className="grid gap-4">
          {ideas.map((idea) => (
            <Card key={idea.id}>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-semibold text-lg">{idea.title}</h3>
                    <p className="text-sm text-neutral-500">{idea.description}</p>
                    <div className="flex gap-2 pt-2">
                      {idea.niche && (
                        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium dark:bg-neutral-800">
                          {idea.niche}
                        </span>
                      )}
                      {idea.angle && (
                        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium dark:bg-neutral-800">
                          {idea.angle}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => refineIdea(idea)}
                    loading={refining === idea.id}
                  >
                    <RefreshCw className="size-3" />
                    Refinar
                  </Button>
                </div>

                {selectedIdea === idea.id && refined && (
                  <div className="mt-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase">Título Refinado</p>
                      <p className="font-medium">{(refined as Record<string, string>).refinedTitle}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase">Descrição</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {(refined as Record<string, string>).expandedDescription}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase">Público-Alvo</p>
                      <p className="text-sm">{(refined as Record<string, string>).targetAudience}</p>
                    </div>
                    {(refined as Record<string, string[]>).angles && (
                      <div>
                        <p className="text-xs font-medium text-neutral-400 uppercase">Ângulos</p>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                          {(refined as Record<string, string[]>).angles.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!loading && ideas.length === 0 && !error && (
        <div className="text-center py-12 text-neutral-400">
          <Lightbulb className="size-12 mx-auto mb-3 opacity-50" />
          <p>Digite um tema e clique em "Gerar" para começar</p>
        </div>
      )}
    </div>
  )
}
