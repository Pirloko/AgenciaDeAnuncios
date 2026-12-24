import Image from "next/image";
import Comparador from "@/components/Comparador";
import { obtenerSitio } from "@/lib/sitios";
import { ofertasPublicas } from "@/lib/ofertas-publicas";
import {
  cargarPreciosPublicos,
  mapaPreciosPorSitio,
} from "@/lib/precios-publicos";
import {
  cargarPromosSkokkaPublicas,
  aplicarPromosSkokkaASitio,
} from "@/lib/promos-pagina-skokka";
import "./portada.css";
import Link from "next/link";
import type { Metadata } from "next";
import HomeBannerCarousel from "@/components/HomeBannerCarousel";
import HomeCiudadesSeo from "@/components/HomeCiudadesSeo";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import { listarSitios } from "@/lib/sitios";
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  SITE_LOGO,
  getKeywords,
  organizationJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: `Publicidad para escort en Chile | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: getKeywords(),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `Publicidad para escort en Chile | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    images: [{ url: SITE_LOGO, width: 496, height: 332, alt: SITE_NAME }],
  },
};

export default async function Home() {
  const [sitios, precios, promos] = await Promise.all([
    listarSitios(),
    cargarPreciosPublicos(),
    cargarPromosSkokkaPublicas(),
  ]);
  const filas = await Promise.all(
    sitios.map(async (s) => {
      const base = s.disponible ? await obtenerSitio(s.slug) : null;
      const sitio =
        base && s.slug === "skokka"
          ? aplicarPromosSkokkaASitio(base, promos)
          : base;
      const ofertas = sitio
        ? ofertasPublicas(sitio, mapaPreciosPorSitio(precios, s.slug))
        : [];
      // Solo enviar el mínimo de cada duración y zona al navegador.
      const minimos = new Map<
        string,
        { dias: number; zona: string | null; precio: number; plan: string }
      >();
      for (const o of ofertas) {
        const key = o.dias + "-" + o.zona;
        const precio = Number(o.price);
        if (precio < (minimos.get(key)?.precio ?? Infinity))
          minimos.set(key, {
            dias: o.dias,
            zona: o.zona,
            precio,
            plan:
              s.slug === "skokka"
                ? (o.name.includes("(madrugada)") ? "Madrugada" : "1 horario") +
                  " · " +
                  o.name.split(" · ")[0]
                : s.slug === "simpleescort"
                  ? o.name.includes("(full)")
                    ? "4 horarios"
                    : "1 horario"
                  : o.name.split(" · ")[0],
          });
      }
      return { ...s, tarifas: Array.from(minimos.values()) };
    }),
  );
  return (
    <main className="portada">
      <JsonLd data={organizationJsonLd()} />
      <header className="mast">
        <Link href="/" className="wordmark">
          <span className="pe-original">
            <Image src="/logo-agencia.png" alt="" width={496} height={332} priority unoptimized />
          </span>
          Publicaciones
          <br />
          Escort Chile
        </Link>
        <nav>
          <Link href="/como-funciona">Cómo funciona</Link>
          <Link href="/contacto">Contacto ↗</Link>
        </nav>
      </header>
      <div className="front-grid">
        <div className="intro-pe">
          <span>AGENCIA DE PUBLICACIONES · DESDE 2015</span>
          <h1>
            Publicidad para escort <em>en Chile</em>
          </h1>
          <p>
            Compara precios y elige dónde publicar. Te ayudamos con el texto y
            la privacidad de tus fotos.
          </p>
          <Link className="budget" href="/promociones">
            Arma un pack según tu presupuesto <b>→</b>
          </Link>
        </div>
        <Comparador sitios={filas} />
        <aside className="extras">
          <HomeBannerCarousel />
          <nav aria-label="Guías">
            <Link href="/donde-publicar-escort-chile">Dónde publicar</Link>
            <Link href="/publicidad-para-escort">Preparar tu aviso</Link>
            <Link href="/publicaciones-escort-chile">
              Gestión y renovaciones
            </Link>
            <Link href="/anuncios-escort-chile">Tipos de destacados</Link>
            <Link href="/publicidad-escort-chile">Cobertura en Chile</Link>
          </nav>
        </aside>
      </div>
      <HomeCiudadesSeo />
      <SiteFooter />
    </main>
  );
}
