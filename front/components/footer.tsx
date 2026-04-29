import Link from "next/link"

const footerLinks = [
  { label: "Experiencias", href: "#experiences" },
  { label: "Habitaciones", href: "#accommodations" },
  { label: "Características", href: "#features" },
  { label: "Contacto", href: "#contact" },
]

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/smaragdushotel/" },
]

export function Footer() {
  return (
    <footer className="px-6 py-16 md:px-12 lg:px-20 border-t border-border">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
        <div className="md:col-span-5">
          <Link
            href="/"
            className="text-xs font-medium tracking-[0.3em] uppercase text-foreground"
          >
            Smaragdus Hotel
          </Link>
          <p className="text-sm leading-[1.75] text-muted-foreground mt-5 max-w-xs font-light">
            Un refugio de lujo en Chivor, Boyacá. Donde las montañas de esmeraldas se encuentran 
            con la elegancia y el bienestar.
          </p>
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground/50 mb-5 font-light">
            Navegación
          </p>
          <div className="flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 font-light"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 md:col-start-11">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground/50 mb-5 font-light">
            Social
          </p>
          <div className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 font-light"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-8 border-t border-border gap-4">
        <p className="text-[11px] tracking-[0.1em] text-muted-foreground/50 font-light">
          {"Smaragdus Hotel. Todos los derechos reservados."}
        </p>
        <p className="text-[11px] tracking-[0.1em] text-muted-foreground/50 font-light">
          Chivor, Boyacá — Colombia
        </p>
      </div>
    </footer>
  )
}
