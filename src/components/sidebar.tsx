"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Lightbulb,
  FileText,
  Layout,
  Mic,
  Send,
  Search,
  LogOut,
} from "lucide-react"

const links = [
  { href: "/ideias", label: "Ideias", icon: Lightbulb },
  { href: "/roteiros", label: "Roteiros", icon: FileText },
  { href: "/carrossel", label: "Carrossel", icon: Layout },
  { href: "/transcricao", label: "Transcrição", icon: Mic },
  { href: "/publicar", label: "Publicar", icon: Send },
  { href: "/pesquisa", label: "Pesquisa", icon: Search },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex h-14 items-center border-b border-neutral-200 px-6 dark:border-neutral-800">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="size-6 rounded-lg bg-neutral-900 dark:bg-white" />
          <span>Conteúdo.AI</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-neutral-200 p-3 dark:border-neutral-800">
        <form action="/api/auth/signout" method="POST">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
          >
            <LogOut className="size-4" />
            Sair
          </button>
        </form>
      </div>
    </aside>
  )
}
