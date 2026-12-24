import { planLabel } from "@/lib/precios";
import {
  iterarOfertasWenas,
  WENAS_PLAN_INFO,
  precioWenasEfectivo,
  type WenasDias,
} from "@/lib/wenas";
import { ofertasGemidosEfectivas, GEMIDOS_PLAN_INFO } from "@/lib/gemidos";
import {
  precioLocantoEfectivo,
  LOCANTO_DIAS,
  LOCANTO_PLAN_INFO,
  type LocantoPlan,
} from "@/lib/locanto";
import {
  precioEscorcitasEfectivo,
  ESCORCITAS_PLAN_INFO,
  type EscorcitasDias,
  type EscorcitasPlan,
} from "@/lib/escorcitas";
import {
  calcularTotalSimpleEscortEfectivo,
  SIMPLEESCORT_DIAS,
  SIMPLEESCORT_HORARIOS_TOTAL,
  type SimpleEscortDias,
} from "@/lib/simpleescort";
import {
  iterarOfertasChimbis,
  CHIMBIS_REGION_LABEL,
  nombrePlanChimbis,
  precioChimbisEfectivo,
} from "@/lib/chimbis";
import type { Sitio } from "@/types/sitio";
// Misma oferta para los datos estructurados y la comparación pública.
export function ofertasPublicas(
  sitio: Sitio,
  preciosAdmin: Record<string, number>,
) {
  const slug = sitio.slug;
  const offers =
    slug === "chimbis"
      ? iterarOfertasChimbis().map((o) => ({
          dias: o.dias,
          zona: o.region,
          "@type": "Offer" as const,
          name: `${nombrePlanChimbis(o.plan, o.subidas)} · ${o.dias} día${o.dias > 1 ? "s" : ""} · ${CHIMBIS_REGION_LABEL[o.region]}`,
          price: String(
            precioChimbisEfectivo(
              o.region,
              o.dias,
              o.subidas,
              o.plan,
              preciosAdmin,
            ) ?? o.precio,
          ),
          priceCurrency: "CLP",
          availability: "https://schema.org/InStock",
        }))
      : slug === "locanto"
        ? (["TOP", "GALERIA", "TOP_GALERIA"] as LocantoPlan[]).map((plan) => ({
            dias: LOCANTO_DIAS,
            zona: null,
            "@type": "Offer" as const,
            name: `${LOCANTO_PLAN_INFO[plan].nombre} · ${LOCANTO_DIAS} días`,
            price: String(precioLocantoEfectivo(plan, preciosAdmin)),
            priceCurrency: "CLP",
            availability: "https://schema.org/InStock",
          }))
        : slug === "simpleescort"
          ? SIMPLEESCORT_DIAS.flatMap((dias) => {
              const d = dias as SimpleEscortDias;
              return [
                {
                  dias: d,
                  zona: null,
                  "@type": "Offer" as const,
                  name: `Super Turbo 5X · 4 horarios (full) · ${d} día${d > 1 ? "s" : ""}`,
                  price: String(
                    calcularTotalSimpleEscortEfectivo(
                      d,
                      SIMPLEESCORT_HORARIOS_TOTAL,
                      preciosAdmin,
                    ),
                  ),
                  priceCurrency: "CLP",
                  availability: "https://schema.org/InStock",
                },
                {
                  dias: d,
                  zona: null,
                  "@type": "Offer" as const,
                  name: `Super Turbo 5X · por horario · ${d} día${d > 1 ? "s" : ""}`,
                  price: String(
                    calcularTotalSimpleEscortEfectivo(d, 1, preciosAdmin),
                  ),
                  priceCurrency: "CLP",
                  availability: "https://schema.org/InStock",
                },
              ];
            })
          : slug === "escorcitas"
            ? ([1, 3, 7] as EscorcitasDias[]).flatMap((dias) =>
                (["TOP", "PREMIUM", "GOLD"] as EscorcitasPlan[]).map(
                  (plan) => ({
                    dias: dias,
                    zona: null,
                    "@type": "Offer" as const,
                    name: `${ESCORCITAS_PLAN_INFO[plan].nombre} · ${dias} día${dias > 1 ? "s" : ""}`,
                    price: String(
                      precioEscorcitasEfectivo(dias, plan, preciosAdmin),
                    ),
                    priceCurrency: "CLP",
                    availability: "https://schema.org/InStock",
                  }),
                ),
              )
            : slug === "wenas"
              ? iterarOfertasWenas().map((o) => ({
                  dias: o.dias,
                  zona: null,
                  "@type": "Offer" as const,
                  name: `${WENAS_PLAN_INFO.VIP.nombre} · ${o.dias} días`,
                  price: String(
                    precioWenasEfectivo(o.dias as WenasDias, preciosAdmin),
                  ),
                  priceCurrency: "CLP",
                  availability: "https://schema.org/InStock",
                }))
              : slug === "gemidos"
                ? ofertasGemidosEfectivas(preciosAdmin).map((o) => ({
                    dias: o.dias,
                    zona: null,
                    "@type": "Offer" as const,
                    name: `${GEMIDOS_PLAN_INFO[o.plan].nombre} · ${o.dias} día${o.dias > 1 ? "s" : ""}`,
                    price: String(o.precio),
                    priceCurrency: "CLP",
                    availability: "https://schema.org/InStock",
                  }))
                : [
                    ...Object.entries(sitio.diurno).flatMap(
                      ([key, precios]) => {
                        const [s, d] = key.split("-").map(Number);
                        return sitio.niveles.map((n) => ({
                          dias: d,
                          zona: null,
                          "@type": "Offer" as const,
                          name: `${n.nombre} · ${planLabel(s, d)} (diurno, por horario)`,
                          price: String(precios[n.id]),
                          priceCurrency: "CLP",
                          availability: "https://schema.org/InStock",
                        }));
                      },
                    ),
                    ...Object.entries(sitio.madrugada).flatMap(
                      ([key, precios]) => {
                        const [s, d] = key.split("-").map(Number);
                        return sitio.niveles.map((n) => ({
                          dias: d,
                          zona: null,
                          "@type": "Offer" as const,
                          name: `${n.nombre} · ${planLabel(s, d)} (madrugada)`,
                          price: String(precios[n.id]),
                          priceCurrency: "CLP",
                          availability: "https://schema.org/InStock",
                        }));
                      },
                    ),
                  ];

  return offers.filter(
    (o) => Number.isFinite(Number(o.price)) && Number(o.price) > 0,
  );
}
