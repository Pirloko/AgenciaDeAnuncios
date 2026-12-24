"use client";
import Link from "next/link";
import { useState } from "react";
import type { SitioHome } from "@/lib/sitios";
import { clp } from "@/lib/precios";
import { esValoresSitio } from "@/lib/valores-seo";

type Fila = SitioHome & {
  tarifas: {
    dias: number;
    zona: string | null;
    precio: number;
    plan: string;
  }[];
};
export default function Comparador({ sitios }: { sitios: Fila[] }) {
  const [zona, setZona] = useState("santiago");
  const [dias, setDias] = useState(7);
  return (
    <section id="comparar" aria-label="Comparador de precios">
      <div className="pe-select">
        <label htmlFor="pe-zone">Zona</label>
        <select
          id="pe-zone"
          value={zona}
          onChange={(e) => setZona(e.target.value)}
        >
          <option value="santiago">Santiago / RM</option>
          <option value="ciudades">Otras regiones</option>
        </select>
      </div>
      <div className="pe-days" role="group" aria-label="Duración">
        {[1, 3, 7].map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={d === dias}
            onClick={() => setDias(d)}
          >
            {d} {d === 1 ? "día" : "días"}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h2>
          Compara {sitios.filter((s) => s.disponible).length} sitios{" "}
          <small>Desde · CLP</small>
        </h2>
        {sitios.map((s) => {
          const disponibles = s.tarifas.filter(
            (t) => !t.zona || t.zona === zona,
          );
          const t = disponibles.find((t) => t.dias === dias);
          const min = Math.min(...disponibles.map((t) => t.dias));
          if (!s.disponible)
            return (
              <p key={s.slug}>
                {s.nombre} · {s.mensajePronto || "Próximamente"}
              </p>
            );
          return (
            <div key={s.slug} className="pe-row">
              <span
                className="pe-letter"
                aria-hidden="true"
                style={{ backgroundColor: s.color + "1a", color: s.color }}
              >
                {s.nombre[0].toUpperCase()}
              </span>
              <div>
                <Link className="pe-name" href={"/" + s.slug}>
                  {s.nombre === "skokka" ? "Skokka" : s.nombre}
                </Link>
                {esValoresSitio(s.slug) && (
                  <Link
                    className="pe-values"
                    href={"/" + s.slug + "-valores"}
                    aria-label={"Ver valores de " + s.nombre}
                  >
                    Ver valores
                  </Link>
                )}
              </div>
              <Link
                className="pe-total"
                href={"/" + s.slug}
                aria-label={"Cotizar en " + s.nombre}
              >
                {t ? (
                  <>
                    {clp(t.precio)}
                    <small>{t.plan}</small>
                  </>
                ) : (
                  <small>
                    {min > dias && isFinite(min)
                      ? "Desde " + min + " días"
                      : "Ver planes"}
                  </small>
                )}
              </Link>
              <span aria-hidden="true">›</span>
            </div>
          );
        })}
      </div>
      <p>
        Precios iniciales por la duración elegida. La zona cambia las tarifas de
        Chimbis. Confirma el plan y los días en cada cotizador.
      </p>
    </section>
  );
}
