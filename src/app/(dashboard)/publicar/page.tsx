"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Linkedin, Instagram, Youtube, Check } from "lucide-react"

const platforms = [
  { id: "linkedin", label: "LinkedIn", icon: Linkedin },
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "youtube", label: "YouTube", icon: Youtube },
] as const

export default function PublicarPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)
  const [content, setContent] = useState("")
  const [scheduledDate, setScheduledDate] = useState("")
  const [published, setPublished] = useState(false)

  async function handlePublish() {
    if (!selectedPlatform || !content.trim()) return
    // Simula publicação (MVP: salva no banco)
    setPublished(true)
    setTimeout(() => setPublished(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Send className="size-6" />
          Publicar
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Publique seu conteúdo nas redes sociais
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {platforms.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setSelectedPlatform(id)}
            className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
              selectedPlatform === id
                ? "border-neutral-900 bg-neutral-50 dark:border-white dark:bg-neutral-900"
                : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
            }`}
          >
            <Icon className="size-6" />
            <span className="font-medium">{label}</span>
            {selectedPlatform === id && <Check className="size-4 ml-auto" />}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conteúdo da Publicação</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Texto da Publicação
            </label>
            <textarea
              className="flex min-h-[200px] w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900"
              placeholder="Escreva o conteúdo da publicação..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <Input
            label="Agendar (opcional)"
            type="datetime-local"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
          />

          <div className="flex gap-3">
            <Button onClick={handlePublish} disabled={!selectedPlatform || !content.trim()}>
              {published ? "Publicado!" : "Publicar Agora"}
            </Button>
            {scheduledDate && (
              <Button variant="secondary" onClick={handlePublish}>
                Agendar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
