import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { NUMERO_WHATSAPP } from "@/lib/whatsapp";
export const metadata = {
  title: "Cómo funciona la publicación",
  description:
    "Compara plataformas y revisa el total antes de enviar tu consulta.",
  alternates: { canonical: "/como-funciona" },
  openGraph: {
    title: "Cómo funciona la publicación",
    description:
      "Compara plataformas y revisa el total antes de enviar tu consulta.",
    url: "/como-funciona",
  },
};
export default function Page() {
  const texto = "Hola, quisiera consultar por una publicación.";
  return (
    <main className="app pe-info">
      <Link href="/">← Publicaciones Escort Chile</Link>
      <h1>Cómo funciona la publicación</h1>
      <p>Compara plataformas y revisa el total antes de enviar tu consulta.</p>
      <h2>1. Elige una duración</h2>
      <p>
        Selecciona tu zona y los días en el comparador. El precio inicial
        muestra la opción más económica disponible para ese período. Cada
        plataforma incluye prestaciones distintas.
      </p>
      <h2>2. Personaliza tu cotización</h2>
      <p>
        Entra al sitio elegido y selecciona el plan. Revisa las subidas, franjas
        y fechas. Si cambias de plataforma, vuelve a elegir tus opciones.
      </p>
      <h2>3. Revisa antes de publicar</h2>
      <p>
        El botón de WhatsApp prepara una consulta. Revisa el mensaje antes de
        enviarlo y confirma el valor, la fecha de inicio y el material que
        autorizas. Cotizar no publica ni cobra automáticamente.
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
