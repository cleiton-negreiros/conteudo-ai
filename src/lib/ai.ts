import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

const MODEL = "gemini-2.0-flash"
const PRO_MODEL = "gemini-1.5-pro"

export async function generateContent(prompt: string, usePro = false) {
  const model = genAI.getGenerativeModel({ model: usePro ? PRO_MODEL : MODEL })
  const result = await model.generateContent(prompt)
  return result.response.text()
}

export async function generateIdeas(topic: string, count = 10) {
  const prompt = `Você é um estrategista de conteúdo digital. 
  Gere ${count} ideias criativas de conteúdo sobre o tema: "${topic}".
  Para cada ideia, inclua: título, descrição curta, nicho, ângulo e público-alvo.
  Formato JSON: [{ "title": "...", "description": "...", "niche": "...", "angle": "...", "targetAudience": "..." }]`
  
  const response = await generateContent(prompt)
  const json = response.replace(/```json?/g, "").replace(/```/g, "").trim()
  return JSON.parse(json)
}

export async function refineIdea(idea: { title: string; description: string }) {
  const prompt = `Você é um mentor de criadores de conteúdo.
  Refine a seguinte ideia de conteúdo:
  
  TÍTULO: ${idea.title}
  DESCRIÇÃO: ${idea.description}
  
  Forneça:
  1. Título refinado e mais chamativo
  2. Descrição expandida com abordagem detalhada
  3. Público-alvo específico
  4. 3 ângulos diferentes para abordar o tema
  5. Palavras-chave SEO relacionadas
  
  Formato JSON: { "refinedTitle": "...", "expandedDescription": "...", "targetAudience": "...", "angles": [...], "seoKeywords": [...] }`
  
  const response = await generateContent(prompt, true)
  const json = response.replace(/```json?/g, "").replace(/```/g, "").trim()
  return JSON.parse(json)
}

export async function writeScript(idea: { title: string; description: string; tone?: string }) {
  const tone = idea.tone || "educacional"
  const prompt = `Você é um roteirista profissional.
  Escreva um roteiro completo de vídeo sobre:
  
  TÍTULO: ${idea.title}
  DESCRIÇÃO: ${idea.description}
  TOM: ${tone}
  
  Estrutura:
  1. Hook / Abertura (chamativo)
  2. Contexto / Problema
  3. Desenvolvimento (com tópicos)
  4. Exemplo prático
  5. Conclusão / CTA
  
  Formato JSON: {
    "title": "...",
    "sections": [{ "heading": "...", "content": "...", "duration_seconds": 30 }],
    "totalDuration": 0,
    "wordCount": 0
  }`
  
  const response = await generateContent(prompt, true)
  const json = response.replace(/```json?/g, "").replace(/```/g, "").trim()
  return JSON.parse(json)
}

export async function transcribeAudio(audioBuffer: ArrayBuffer) {
  const response = await fetch(
    `https://api-inference.huggingface.co/models/openai/whisper-large-v3`,
    {
      headers: {
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        "Content-Type": "audio/mpeg",
      },
      method: "POST",
      body: audioBuffer,
    }
  )
  const data = await response.json()
  return data
}

export async function generateCarouselText(script: string, slideCount = 5) {
  const prompt = `Você é um designer de conteúdo para redes sociais.
  Crie um post carrossel com ${slideCount} slides baseado neste roteiro:
  
  "${script.substring(0, 2000)}"
  
  Para cada slide, forneça: título, conteúdo e nota sobre sugestão visual.
  Formato JSON: [{ "slide": 1, "title": "...", "content": "...", "visualHint": "..." }]`
  
  const response = await generateContent(prompt)
  const json = response.replace(/```json?/g, "").replace(/```/g, "").trim()
  return JSON.parse(json)
}
