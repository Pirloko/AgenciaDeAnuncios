import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { NUMERO_WHATSAPP } from "@/lib/whatsapp";
export const metadata = {
  title: "Requisitos y privacidad",
  description:
    "Revisa qué información compartir y cómo cuidar tu identidad antes de publicar.",
  alternates: { canonical: "/requisitos-y-privacidad" },
  openGraph: {
    title: "Requisitos y privacidad",
    description:
      "Revisa qué información compartir y cómo cuidar tu identidad antes de publicar.",
    url: "/requisitos-y-privacidad",
  },
};
export default function Page() {
  const texto = "Hola, quisiera consultar por una publicación.";
  return (
    <main className="app pe-info">
      <Link href="/">← Publicaciones Escort Chile</Link>
      <h1>Requisitos y privacidad</h1>
      <p>
        Revisa qué información compartir y cómo cuidar tu identidad antes de
        publicar.
      </p>
      <h2>Mayoría de edad y consentimiento</h2>
      <p>
        El servicio es exclusivo para mayores de 18 años. Publica solo en tu
        propio nombre y con material propio autorizado. Cada plataforma puede
        solicitar verificación adicional.
      </p>
      <h2>Antes de enviar fotos</h2>
      <p>
        Comprueba qué aparece en el fondo y qué rasgos te identifican. Puedes
        pedir que se difumine el rostro o se cubran tatuajes. Confirma la
        versión final antes de autorizar su publicación.
      </p>
      <h2>Datos y correcciones</h2>
      <p>
        El navegador recuerda tu confirmación de edad en este dispositivo. Al
        continuar a WhatsApp revisa qué datos compartes. Para pedir una
        corrección o retiro, indica la plataforma y el enlace del aviso. No
        envíes contraseñas ni documentos en la consulta inicial.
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
