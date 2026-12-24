import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { NUMERO_WHATSAPP } from "@/lib/whatsapp";
export const metadata = {
  title: "Contacto y consultas",
  description:
    "Consulta por disponibilidad, precios o cambios en una publicación.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: "Contacto y consultas",
    description:
      "Consulta por disponibilidad, precios o cambios en una publicación.",
    url: "/contacto",
  },
};
import { PUBLICIDAD_LANDINGS } from "@/lib/seo-regiones";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ zona?: string }>;
}) {
  const { zona } = await searchParams;
  const region = PUBLICIDAD_LANDINGS.find(
    (l) => l.regionLabel === zona,
  )?.regionLabel;
  const texto = region
    ? "Hola, quisiera consultar por una publicación en " + region
    : "Hola, quisiera consultar por una publicación.";
  return (
    <main className="app pe-info">
      <Link href="/">← Publicaciones Escort Chile</Link>
      <h1>Contacto y consultas</h1>
      <p>Consulta por disponibilidad, precios o cambios en una publicación.</p>
      <h2>Antes de escribir</h2>
      <p>
        Indica tu ciudad, la plataforma y los días que te interesan. Si ya
        cotizaste, usa el botón de WhatsApp del resultado para incluir el
        detalle.
      </p>
      <h2>Si necesitas ayuda con un aviso</h2>
      <p>
        Comparte el enlace y explica qué necesitas corregir o retirar. Evita
        enviar datos privados innecesarios.
      </p>
      <a
        className="pe-contact"
        href={
          "https://wa.me/" +
          NUMERO_WHATSAPP +
          "?text=" +
          encodeURIComponent(texto)
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        Consultar por WhatsApp ↗
      </a>
      <SiteFooter />
    </main>
  );
}
