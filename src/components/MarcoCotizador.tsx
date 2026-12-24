"use client";
import { useEffect, useRef, type ReactNode } from "react";

// El último botón puede quedar varias pantallas por debajo del total en móvil.
export default function MarcoCotizador({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const marco = ref.current;
    if (!marco) return;
    const observer = new MutationObserver(() => {
      const resultado = marco.querySelector<HTMLElement>(".result");
      if (!resultado || resultado.hasAttribute("tabindex")) return;
      resultado.tabIndex = -1;
      resultado.focus({ preventScroll: true });
      if (resultado.getBoundingClientRect().top < 0) {
        marco.scrollIntoView({ block: "start" });
      }
    });
    observer.observe(marco, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="quote-frame">
      {children}
    </div>
  );
}
