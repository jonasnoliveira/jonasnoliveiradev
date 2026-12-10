import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-4 px-5">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Página não encontrada · Page not found</h1>
      <p className="text-muted">
        <Link href="/pt" className="underline underline-offset-4 hover:text-primary">Ir para o início</Link>
        {" · "}
        <Link href="/en" className="underline underline-offset-4 hover:text-primary">Go to home</Link>
      </p>
    </main>
  );
}
