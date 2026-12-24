import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { NUMERO_WHATSAPP } from "@/lib/whatsapp";
export const metadata = {
  title: "Sobre Publicaciones Escort Chile",
  description: "Agencia de publicaciones en Chile desde 2015.",
  alternates: { canonical: "/sobre-nosotros" },
  openGraph: {
    title: "Sobre Publicaciones Escort Chile",
    description: "Agencia de publicaciones en Chile desde 2015.",
    url: "/sobre-nosotros",
  },
};
export default function Page() {
  const texto = "Hola, quisiera consultar por una publicación.";
  return (
    <main className="app pe-info">
      <Link href="/">← Publicaciones Escort Chile</Link>
      <h1>Sobre Publicaciones Escort Chile</h1>
      <p>Agencia de publicaciones en Chile desde 2015.</p>
      <h2>Nuestro trabajo</h2>
      <p>
        Ayudamos a comparar tarifas, preparar textos y coordinar publicaciones
        para personas adultas independientes en Santiago y regiones. Somos una
        agencia intermediaria. Cada portal establece sus propias reglas.
      </p>
      <h2>Cómo leer nuestros precios</h2>
      <p>
        Los importes en pesos chilenos corresponden a nuestra oferta de
        publicación. El total depende del plan, los días y, en algunas
        plataformas, la zona o los horarios. Confirma la vigencia antes de
        contratar.
      </p>
      <h2>Qué puedes solicitar</h2>
      <p>
        Podemos ayudarte con la redacción, la privacidad de tus imágenes y la
        renovación. Una posición destacada no garantiza un número de contactos.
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
