"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, TrendingUp, Youtube as YoutubeIcon, Globe } from "lucide-react"

interface TrendResult {
  keyword: string
  source: string
  volume: number
  relatedTopics: string[]
}

export default function PesquisaPage() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [trends, setTrends] = useState<TrendResult[]>([])
  const [error, setError] = useState("")

  async function searchTrends() {
    if (!query.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/pesquisa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setTrends(data.trends)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao buscar tendências")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Search className="size-6" />
          Pesquisa de Tendências
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Descubra o que está em alta para criar conteúdo relevante
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Buscar Tendências</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Ex: marketing digital, inteligência artificial..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchTrends()}
            />
            <Button onClick={searchTrends} loading={loading}>
              <Search className="size-4" />
              Buscar
            </Button>
          </div>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {trends.length > 0 && (
        <div className="grid gap-4">
          {trends.map((trend, i) => (
            <Card key={i}>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {trend.source === "youtube" ? (
                        <YoutubeIcon className="size-4 text-red-500" />
                      ) : (
                        <Globe className="size-4 text-blue-500" />
                      )}
                      <h3 className="font-semibold">{trend.keyword}</h3>
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium dark:bg-neutral-800">
                        {trend.source}
                      </span>
                    </div>
                    {trend.volume && (
                      <div className="flex items-center gap-1 text-sm text-neutral-500">
                        <TrendingUp className="size-3" />
                        {trend.volume.toLocaleString()} pesquisas
                      </div>
                    )}
                    {trend.relatedTopics.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {trend.relatedTopics.map((topic, j) => (
                          <span
                            key={j}
                            className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium dark:bg-neutral-800"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
