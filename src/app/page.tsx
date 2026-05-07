import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="mx-auto max-w-2xl text-center space-y-6">
        <div className="size-16 rounded-2xl bg-neutral-900 mx-auto mb-4 dark:bg-white" />
        <h1 className="text-4xl font-bold tracking-tight">Conteúdo.AI</h1>
        <p className="text-lg text-neutral-500 dark:text-neutral-400">
          Plataforma completa para criar, refinar e publicar conteúdo com inteligência artificial
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
          >
            Entrar
          </Link>
          <Link
            href="/ideias"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-neutral-300 px-6 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Dashboard
          </Link>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl">
        {[
          { title: "Ideias", desc: "Gere e refine ideias com IA" },
          { title: "Roteiros", desc: "Escreva roteiros completos" },
          { title: "Carrossel", desc: "Crie posts interativos" },
          { title: "Transcrição", desc: "Transcreva vídeos automaticamente" },
          { title: "Publicação", desc: "Publique em várias redes" },
          { title: "Pesquisa", desc: "Descubra tendências" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
          >
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
