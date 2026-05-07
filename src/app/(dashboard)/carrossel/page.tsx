"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Layout, Sparkles, Download } from "lucide-react"

interface Slide {
  slide: number
  title: string
  content: string
  visualHint?: string
}

export default function CarrosselPage() {
  const [scriptInput, setScriptInput] = useState("")
  const [slideCount, setSlideCount] = useState(5)
  const [loading, setLoading] = useState(false)
  const [slides, setSlides] = useState<Slide[]>([])
  const [error, setError] = useState("")
  const previewRef = useRef<HTMLDivElement>(null)

  async function generateCarousel() {
    if (!scriptInput.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/ai/gerar-carrossel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script: scriptInput, slideCount }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setSlides(data.slides)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao gerar carrossel")
    } finally {
      setLoading(false)
    }
  }

  async function downloadImage() {
    if (!previewRef.current) return
    const { toPng } = await import("html-to-image")
    const dataUrl = await toPng(previewRef.current, { quality: 0.95 })
    const link = document.createElement("a")
    link.download = "carrossel.png"
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Layout className="size-6" />
          Carrossel
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Transforme roteiros em posts carrossel para redes sociais
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Configuração</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Conteúdo do Roteiro
              </label>
              <textarea
                className="flex min-h-[200px] w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900"
                placeholder="Cole o roteiro aqui..."
                value={scriptInput}
                onChange={(e) => setScriptInput(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Número de Slides
              </label>
              <input
                type="number"
                min={3}
                max={15}
                className="flex h-10 w-24 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900"
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
              />
            </div>
            <Button onClick={generateCarousel} loading={loading}>
              <Sparkles className="size-4" />
              Gerar Carrossel
            </Button>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </CardContent>
        </Card>

        {slides.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Pré-visualização</CardTitle>
                <Button variant="secondary" size="sm" onClick={downloadImage}>
                  <Download className="size-4" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div ref={previewRef} className="space-y-4">
                {slides.map((slide) => (
                  <div
                    key={slide.slide}
                    className="aspect-square rounded-xl border-2 border-neutral-200 bg-white p-6 flex flex-col justify-center dark:border-neutral-700 dark:bg-neutral-950"
                  >
                    <p className="text-xs font-medium text-neutral-400 mb-2">
                      Slide {slide.slide}/{slides.length}
                    </p>
                    <h3 className="text-xl font-bold mb-3">{slide.title}</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{slide.content}</p>
                    {slide.visualHint && (
                      <p className="text-xs text-neutral-400 mt-4 italic">
                        Visual: {slide.visualHint}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
