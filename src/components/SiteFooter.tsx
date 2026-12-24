import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_NAME } from "@/lib/seo";

type Props = {
  note?: ReactNode;
};

export default function SiteFooter({ note }: Props) {
  return (
    <footer className="foot site-footer">
      <nav className="public-links" aria-label="Información de la agencia">
      <Link href="/#comparar">Comparar precios</Link>
      <Link href="/como-funciona">Cómo funciona</Link>
      <Link href="/requisitos-y-privacidad">Requisitos y privacidad</Link>
      <Link href="/sobre-nosotros">Sobre nosotros</Link>
      <Link href="/contacto">Contacto</Link>
      </nav>
      <div className="site-footer__note">
        {note ?? `${SITE_NAME} · Publicidad y avisos destacados en todo Chile`}
      </div>
    </footer>
  );
}
