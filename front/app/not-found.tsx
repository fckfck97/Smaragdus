import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
      <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-6 font-light">404</p>
      <h1 className="text-3xl md:text-4xl font-light tracking-tight text-foreground mb-4 text-center">
        Página no encontrada
      </h1>
      <p className="text-sm text-muted-foreground font-light mb-10 text-center max-w-xs">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="text-xs tracking-[0.2em] uppercase font-light text-foreground border-b border-foreground/30 pb-0.5 hover:border-foreground transition-colors duration-300"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
