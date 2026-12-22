import { animate } from "framer-motion";
import { useEffect, type RefObject } from "react";

// Duração da viagem do topo até a próxima seção (a maré sobe durante esse tempo).
const SNAP_DURATION = 1.15;
const SNAP_EASE = [0.6, 0, 0.25, 1] as const;
// Depois da viagem, o trackpad ainda solta eventos de inércia; eles são ignorados até haver essa pausa.
const INERTIA_GAP_MS = 220;
// Rolagem por teclado ou pela barra: espera parar para decidir para onde ir.
const SETTLE_MS = 140;
const SWIPE_PX = 24;

/**
 * Faz o topo funcionar como uma página inteira: um gesto para baixo leva direto à próxima seção,
 * um gesto para cima (dentro dele) volta ao começo. Nunca fica parado no meio da maré.
 */
export function useHeroSnap(sectionRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    let animating = false;
    let stop: (() => void) | null = null;
    let lastWheel = 0;
    let afterSnap = false; // acabou de chegar: segura a inércia do trackpad
    let settled = window.scrollY;
    let settleTimer = 0;

    // Fim do topo: onde começa a próxima seção (inclui a faixa de transição logo abaixo dele).
    const bottom = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const next = el.nextElementSibling as HTMLElement | null;
      const end = next && next.getAttribute("aria-hidden") === "true" ? next : el;
      return Math.round(end.getBoundingClientRect().bottom + window.scrollY);
    };
    const y = () => window.scrollY;
    // Está numa posição em que um gesto nessa direção deve virar a "página"?
    const inZone = (down: boolean) => (down ? y() < bottom() - 1 : y() > 0 && y() <= bottom() + 1);

    const go = (down: boolean) => {
      const target = down ? bottom() : 0;
      if (Math.abs(target - y()) < 1) return;
      stop?.();
      animating = true;
      const controls = animate(y(), target, {
        duration: SNAP_DURATION,
        ease: SNAP_EASE,
        onUpdate: (v) => window.scrollTo({ top: v, behavior: "instant" }),
        onComplete: () => {
          animating = false;
          settled = target;
          lastWheel = performance.now();
          afterSnap = true;
        },
      });
      stop = () => {
        controls.stop();
        animating = false;
      };
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const inertia = now - lastWheel < INERTIA_GAP_MS;
      lastWheel = now;
      if (afterSnap && !inertia) afterSnap = false;
      if (animating || afterSnap) {
        e.preventDefault();
        return;
      }
      if (e.deltaY === 0) return;
      const down = e.deltaY > 0;
      if (!inZone(down)) return;
      e.preventDefault();
      go(down);
    };

    let touchY: number | null = null;
    let touchDone = false;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? null;
      touchDone = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      if (animating || touchDone) {
        e.preventDefault();
        return;
      }
      const dy = touchY - (e.touches[0]?.clientY ?? touchY); // > 0: dedo sobe, página desce
      const down = dy > 0;
      // No topo da página, puxar para baixo é o "puxar para atualizar" do navegador: deixa passar.
      if (!inZone(down)) return;
      e.preventDefault();
      if (Math.abs(dy) >= SWIPE_PX) {
        touchDone = true;
        go(down);
      }
    };
    const onTouchEnd = () => {
      touchY = null;
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.altKey || e.ctrlKey || e.metaKey || t?.closest("input, textarea, select, [contenteditable]")) return;
      const downKeys = ["ArrowDown", "PageDown", " "];
      const upKeys = ["ArrowUp", "PageUp"];
      const down =
        downKeys.includes(e.key) && !e.shiftKey
          ? true
          : upKeys.includes(e.key) || (e.key === " " && e.shiftKey)
            ? false
            : null;
      if (down === null) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      if (!inZone(down)) return;
      e.preventDefault();
      go(down);
    };

    // Qualquer outro jeito de rolar (barra de rolagem, link, etc.): quando parar no meio, completa o movimento.
    const onScroll = () => {
      window.clearTimeout(settleTimer);
      if (animating) return;
      settleTimer = window.setTimeout(() => {
        const now = y();
        if (now > 0 && now < bottom() - 1) go(now > settled);
        else settled = now;
      }, SETTLE_MS);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      stop?.();
      window.clearTimeout(settleTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionRef, enabled]);
}
