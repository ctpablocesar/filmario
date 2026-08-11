import Image from 'next/image'
import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-20 items-center justify-center rounded-md bg-foreground text-primary-foreground p-2">
            <Image src="/logo.png" alt="Cinéfilos" width={200} height={200} />
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/muro"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground hidden md:block"
          >
            El muro
          </Link>
          <Link
            href="/buscar"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Buscar película
          </Link>
          <Link
            href="/registrar"
            className="rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Registrar gustos
          </Link>
        </nav>
      </div>
    </header>
  )
}
