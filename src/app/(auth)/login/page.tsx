import { signIn } from "@/lib/auth"

export default async function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="mx-auto max-w-sm w-full space-y-6 text-center">
        <div className="size-12 rounded-xl bg-neutral-900 mx-auto dark:bg-white" />
        <h1 className="text-2xl font-bold">Conteúdo.AI</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Entre com sua conta para continuar
        </p>

        <div className="space-y-3">
          <form
            action={async () => {
              "use server"
              await signIn("google", { redirectTo: "/ideias" })
            }}
          >
            <button
              type="submit"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Entrar com Google
            </button>
          </form>

          <form
            action={async () => {
              "use server"
              await signIn("github", { redirectTo: "/ideias" })
            }}
          >
            <button
              type="submit"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Entrar com GitHub
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
