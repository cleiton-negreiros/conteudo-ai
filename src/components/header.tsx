"use client"

import { useSession } from "next-auth/react"

export function Header() {
  const { data: session } = useSession()

  return (
    <header className="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-6 dark:border-neutral-800 dark:bg-neutral-950">
      <h1 className="text-lg font-semibold" />
      <div className="flex items-center gap-3">
        {session?.user?.image && (
          <img
            src={session.user.image}
            alt={session.user.name || ""}
            className="size-8 rounded-full"
          />
        )}
        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {session?.user?.name}
        </span>
      </div>
    </header>
  )
}
