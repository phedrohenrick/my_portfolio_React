import { useReducedMotion, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import oceanSvg from "../../assets/images/AnimatedBackground/AnimatedBackground.svg?raw";

// Ondas do hero desenhadas em canvas a partir do próprio AnimatedBackground.svg:
// mesmas formas (cristas e vales), cores e animação. Por cima disso entra a interação.
// O SVG é aplicado como "cover", centralizado na horizontal e alinhado embaixo.
const VIEW_W = 1366;
const VIEW_H = 633;
// Altura da faixa de ondas na tela. O canvas pode ser mais alto (ocupa o hero todo),
// para as ondas terem espaço para subir.
const BAND_PX = 420;

// Entrada: ao abrir a página, as camadas sobem de baixo, das de trás para as da frente.
const INTRO_DELAY = 0.15; // s
const INTRO_STAGGER = 0.11; // s entre uma camada e a seguinte
const INTRO_DURATION = 0.9; // s por camada

// Maré: com a rolagem (rise de 0 a 1), cada camada sobe até cobrir a tela,
// começando pelas de trás. A última é a cor clara da página.
const RISE_STAGGER = 0.5; // fração do progresso em que a última camada começa a subir
const RISE_OVERSHOOT_PX = 90; // sobe um pouco além do topo, para as cristas não aparecerem
const RISE_SWELL = 1.4; // enquanto sobe, cristas e vales ficam até (1 + 1.4)× mais altos

// Física da superfície: cada coluna é uma mola ligada às vizinhas.
const COLUMN_PX = 8;
const STIFFNESS = 0.025;
const DAMPING = 0.025;
const SPREAD = 0.24;
const SPREAD_PASSES = 4;

// Interação.
const HOVER_FORCE = 0.55; // empurrão do mouse, proporcional à velocidade do cursor
const TAP_IMPULSE = 10; // marola do toque/clique
const BRUSH_COLUMNS = 4; // raio (em colunas) da área afetada
const ZONE_ABOVE_PX = 90; // a interação começa um pouco acima da primeira onda
const MAX_OFFSET_PX = 60;

// Agitação: onde o mar é mexido, a curvatura original das ondas é amplificada (cristas mais
// altas, vales mais fundos) e surgem marolas curtas que sobem e descem, cada camada numa fase.
// A agitação se espalha para os lados e se acalma aos poucos, voltando ao padrão normal.
const AGITATION_AMPLIFY = 0.9; // no máximo, cristas e vales ficam (1 + 0.9)× mais pronunciados
const CHOP_AMPLITUDE = 7; // altura das marolas, em unidades do viewBox
const CHOP_WAVELENGTH = 280; // comprimento das marolas, em unidades do viewBox
const CHOP_PERIOD = 2.6; // segundos por sobe-e-desce
const AGITATION_DECAY = 0.985; // por passo (60/s): ~2–3 s para acalmar
const AGITATION_SPREAD = 0.18;
const AGITATION_RADIUS = 14; // colunas
const HOVER_AGITATION = 0.08; // por movimento do mouse, proporcional à velocidade
const TAP_AGITATION = 1;
const MAX_AGITATION = 1;

// Frente de onda do clique: um anel de agitação que corre para os dois lados, como uma pedra na água.
const RIPPLE_SPEED = 520; // px/s
const RIPPLE_WIDTH = 140; // largura da frente, em px
const RIPPLE_LIFE = 3.2; // segundos até sumir
const RIPPLE_STRENGTH = 1.2;
const MAX_RIPPLES = 8;

type Ripple = { x: number; born: number; strength: number };
const clock = () => performance.now() / 1000;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOutCubic = (x: number) => 1 - (1 - x) ** 3;
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

const NUM_RE = /-?\d*\.?\d+(?:e-?\d+)?/g;

type Layer = {
  color: string;
  parts: string[]; // texto do path entre os números
  a: number[]; // forma 1
  b: number[]; // forma 2 (a animação vai a → b → a)
  dur: number;
  shiftBegin: number; // atraso do deslizamento lateral, em segundos
  shift: number; // deslocamento lateral máximo, em unidades do viewBox
  top: number; // linha de base aproximada, para a zona de interação
  mean: number; // altura média da superfície, referência para amplificar cristas e vales
  highest: number; // crista mais alta (menor y) entre as duas formas
  lowest: number; // vale mais fundo (maior y) entre as duas formas
};

// Lê as camadas do SVG: cada <path> tem um <animate> de "d" e um <animateTransform> de translate.
const parseLayers = (svg: string): Layer[] => {
  const re = /<path[^>]*fill="(#[0-9a-fA-F]+)"[^>]*>\s*<animate([^>]*)>[\s\S]*?<animateTransform([^>]*)>/g;
  const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
  const layers: Layer[] = [];
  for (const m of svg.matchAll(re)) {
    const frames = attr(m[2], "values").split(";");
    const nums = (d: string) => (d.match(NUM_RE) ?? []).map(Number);
    const a = nums(frames[0]);
    const shiftValues = attr(m[3], "values").split(";").map(Number);
    const b = nums(frames[1] ?? frames[0]);
    const surfaceYs = a.filter((y, n) => n % 2 === 1 && y < VIEW_H - 1);
    const bothYs = [...surfaceYs, ...b.filter((y, n) => n % 2 === 1 && y < VIEW_H - 1)];
    layers.push({
      color: m[1],
      parts: frames[0].replace(NUM_RE, "\u0000").split("\u0000"),
      a,
      b,
      dur: parseFloat(attr(m[2], "dur")) || 10,
      shiftBegin: parseFloat(attr(m[3], "begin")) || 0,
      shift: Math.max(...shiftValues, 0),
      top: a[1] ?? 400,
      mean: surfaceYs.reduce((sum, y) => sum + y, 0) / Math.max(1, surfaceYs.length),
      highest: Math.min(...bothYs),
      lowest: Math.max(...bothYs),
    });
  }
  return layers;
};

const LAYERS = parseLayers(oceanSvg);
// Altura, em unidades do SVG, da crista mais alta (em repouso) até a base.
const WAVE_SPAN = VIEW_H - Math.min(...LAYERS.map((l) => l.highest));

// cubic-bezier(0.3, 0, 0.7, 1), o mesmo keySplines do SVG.
const ease = (x: number) => {
  let t = x;
  for (let i = 0; i < 6; i++) {
    const bx = 3 * (1 - t) * (1 - t) * t * 0.3 + 3 * (1 - t) * t * t * 0.7 + t * t * t;
    const dx = 3 * (1 - t) * (1 - t) * 0.3 + 6 * (1 - t) * t * (0.7 - 0.3) + 3 * t * t * (1 - 0.7);
    if (Math.abs(dx) < 1e-6) break;
    t -= (bx - x) / dx;
  }
  return 3 * (1 - t) * t * t + t * t * t;
};

// Camadas da frente reagem mais que as do fundo, para dar profundidade.
const layerWeight = (i: number) => 0.25 + (0.75 * i) / Math.max(1, LAYERS.length - 1);

// Camadas oscilam em ritmos diferentes, para não se moverem em bloco.
const layerStiffness = (i: number) => STIFFNESS * (0.7 + (0.6 * i) / Math.max(1, LAYERS.length - 1));

type Surface = { h: Float32Array; v: Float32Array; e: Float32Array };

type Props = {
  className?: string;
  rise?: MotionValue<number>;
  // Altura máxima, em px a partir da base, que as cristas podem ocupar em repouso (para não cobrir o texto).
  maxBand?: number;
};

const OceanWaves = ({ className = "", rise, maxBand }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || LAYERS.length === 0) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let scale = 1; // escala vertical
    let sx = 1; // escala horizontal: as ondas sempre cobrem a largura toda
    let offsetX = 0;
    let offsetY = 0;
    let columns = 0;
    let surfaces: Surface[] = [];
    let scratch = new Float32Array(0);
    let ripples: Ripple[] = [];

    // Agitação vinda das frentes de onda numa posição x da tela, no instante "now".
    const rippleAt = (x: number, now: number) => {
      let sum = 0;
      for (const r of ripples) {
        const age = now - r.born;
        if (age < 0 || age > RIPPLE_LIFE) continue;
        const fade = 1 - age / RIPPLE_LIFE;
        const front = (Math.abs(x - r.x) - RIPPLE_SPEED * age) / RIPPLE_WIDTH;
        sum += r.strength * fade * fade * Math.exp(-front * front);
      }
      return sum;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // As ondas são formas suaves: 1,5x já fica nítido e pinta bem menos pixels que 2x ou 3x.
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      sx = Math.max(width / VIEW_W, Math.min(height, BAND_PX) / VIEW_H);
      scale = sx;
      // Telas largas e baixas: a largura aumentaria as ondas até o texto. Achata a altura para caber no espaço livre.
      if (maxBand !== undefined) scale = Math.max(sx * 0.4, Math.min(sx, maxBand / WAVE_SPAN));
      offsetX = (width - VIEW_W * sx) / 2;
      offsetY = height - VIEW_H * scale;
      columns = Math.ceil(width / COLUMN_PX) + 1;
      surfaces = LAYERS.map(() => ({
        h: new Float32Array(columns),
        v: new Float32Array(columns),
        e: new Float32Array(columns),
      }));
      scratch = new Float32Array(columns);
    };

    // Valor de um campo por coluna numa posição x da tela, interpolando entre colunas.
    const sampleAt = (h: Float32Array, x: number) => {
      const p = x / COLUMN_PX;
      const c = Math.floor(p);
      if (c < 0) return h[0];
      if (c >= columns - 1) return h[columns - 1];
      return h[c] + (h[c + 1] - h[c]) * (p - c);
    };

    // Deslocamento vertical de cada camada, em px (positivo = para baixo).
    const introStart = clock();
    const layerMotion = (layer: Layer, i: number, now: number, animated: boolean) => {
      if (!animated) return { shift: 0, swell: 0 };
      const surface = offsetY + layer.top * scale; // onde a crista está em repouso
      // entrada: começa escondida abaixo da tela
      const k = easeOutCubic(clamp01((now - introStart - INTRO_DELAY - i * INTRO_STAGGER) / INTRO_DURATION));
      const hidden = (1 - k) * (height - surface + 40);
      // maré: sobe até a crista passar do topo
      const p = rise?.get() ?? 0;
      const start = (i / Math.max(1, LAYERS.length - 1)) * RISE_STAGGER;
      const r = easeInOutCubic(clamp01((p - start) / (1 - RISE_STAGGER)));
      const lifted = r * (surface + RISE_OVERSHOOT_PX);
      // ondulação extra no meio do movimento (zero parada embaixo e no topo)
      const swell = RISE_SWELL * Math.sin(Math.PI * r) + 0.6 * Math.sin(Math.PI * k) * (1 - k);
      return { shift: hidden - lifted, swell };
    };

    // Folga, em px, para cristas que crescem (ondulação, agitação, física) além da forma original.
    const CREST_SLACK_PX = 150;

    const draw = (t: number, animated = true) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = clock();
      ripples = ripples.filter((r) => now - r.born <= RIPPLE_LIFE);
      const motions = LAYERS.map((layer, i) => layerMotion(layer, i, now, animated));
      const crestY = (i: number) => offsetY + motions[i].shift + LAYERS[i].highest * scale;
      const troughY = (i: number) => offsetY + motions[i].shift + LAYERS[i].lowest * scale;
      // Uma camada cuja crista já passou do topo cobre a tela com as da frente: as de trás nem são desenhadas.
      let first = 0;
      for (let i = LAYERS.length - 1; i >= 0; i--) {
        if (offsetY + motions[i].shift + LAYERS[i].lowest * scale + CREST_SLACK_PX < 0) {
          first = i;
          break;
        }
      }
      LAYERS.forEach((layer, i) => {
        if (i < first) return;
        if (crestY(i) - CREST_SLACK_PX > height) return; // ainda toda abaixo da tela (entrada)
        // Fundo da camada: só até abaixo do vale mais fundo da camada da frente, que cobre o resto.
        // A última vai até bem abaixo da tela, para não abrir vão quando sobe.
        const floor =
          i === LAYERS.length - 1
            ? VIEW_H + (3 * height) / scale
            : Math.max(
                layer.lowest + CREST_SLACK_PX / scale,
                (troughY(i + 1) + CREST_SLACK_PX - offsetY - motions[i].shift) / scale,
              );
        // Forma: a → b → a ao longo de "dur" (linear, como no SVG).
        const phase = (t % layer.dur) / layer.dur;
        const k = phase < 0.5 ? phase * 2 : 2 - phase * 2;
        // Deslizamento lateral 0 → shift → 0 com easing e atraso por camada.
        const sp = ((((t - layer.shiftBegin) % layer.dur) + layer.dur) % layer.dur) / layer.dur;
        const tx = layer.shift * (sp < 0.5 ? ease(sp * 2) : 1 - ease(sp * 2 - 1));

        const { h, e } = surfaces[i];
        const { shift, swell } = motions[i];
        const chopDir = i % 2 === 0 ? 1 : -1;
        const chopLength = CHOP_WAVELENGTH * (0.85 + 0.03 * i);
        const chopPhase = (2 * Math.PI * t) / CHOP_PERIOD;
        let d = layer.parts[0];
        for (let n = 0; n < layer.a.length; n++) {
          let value = layer.a[n] + (layer.b[n] - layer.a[n]) * k;
          if (n % 2 === 1 && value >= VIEW_H - 1) {
            d += floor.toFixed(2) + layer.parts[n + 1];
            continue;
          }
          // Coordenadas y da superfície (não as do fechamento embaixo) recebem a interação.
          if (n % 2 === 1 && value < VIEW_H - 1) {
            const x = layer.a[n - 1] + (layer.b[n - 1] - layer.a[n - 1]) * k;
            const screenX = offsetX + (x + tx) * sx;
            const agitation = Math.min(
              MAX_AGITATION,
              sampleAt(e, screenX) + rippleAt(screenX, now) * (0.5 + 0.5 * layerWeight(i)),
            );
            if (swell > 0.001) value = layer.mean + (value - layer.mean) * (1 + swell);
            if (agitation > 0.001) {
              value = layer.mean + (value - layer.mean) * (1 + AGITATION_AMPLIFY * agitation);
              value +=
                agitation *
                CHOP_AMPLITUDE *
                Math.sin((2 * Math.PI * (x + tx)) / chopLength - chopDir * chopPhase + i * 1.3);
            }
            value += sampleAt(h, screenX) / scale;
          }
          d += value.toFixed(2) + layer.parts[n + 1];
        }
        ctx.setTransform(dpr * sx, 0, 0, dpr * scale, dpr * (offsetX + tx * sx), dpr * (offsetY + shift));
        ctx.fillStyle = layer.color;
        ctx.fill(new Path2D(d));
      });
    };

    const step = () => {
      surfaces.forEach(({ h, v, e }, i) => {
        const stiffness = layerStiffness(i);
        for (let c = 0; c < columns; c++) {
          v[c] += -stiffness * h[c] - DAMPING * v[c];
          h[c] = Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, h[c] + v[c]));
        }
        for (let pass = 0; pass < SPREAD_PASSES; pass++) {
          for (let c = 1; c < columns; c++) {
            const d = SPREAD * (h[c] - h[c - 1]);
            v[c - 1] += d;
            v[c] -= d;
          }
        }
        // Agitação: espalha para os lados e se acalma.
        for (let c = 0; c < columns; c++) {
          const left = e[c > 0 ? c - 1 : c];
          const right = e[c < columns - 1 ? c + 1 : c];
          scratch[c] = (e[c] + AGITATION_SPREAD * (left + right - 2 * e[c])) * AGITATION_DECAY;
        }
        e.set(scratch);
      });
    };

    // Empurra a superfície para cima (y negativo) em torno de x, com queda suave nas bordas.
    const push = (x: number, strength: number) => {
      const center = Math.round(x / COLUMN_PX);
      surfaces.forEach(({ v }, i) => {
        const w = layerWeight(i) * strength;
        for (let k = -BRUSH_COLUMNS; k <= BRUSH_COLUMNS; k++) {
          const c = center + k;
          if (c < 0 || c >= columns) continue;
          const falloff = Math.cos((k / (BRUSH_COLUMNS + 1)) * (Math.PI / 2));
          v[c] -= w * falloff * falloff;
        }
      });
    };

    // Mexe o mar em torno de x: aumenta a agitação (cristas, vales e marolas).
    const agitate = (x: number, amount: number) => {
      const center = Math.round(x / COLUMN_PX);
      surfaces.forEach(({ e }, i) => {
        const w = (0.5 + 0.5 * layerWeight(i)) * amount;
        for (let k = -AGITATION_RADIUS; k <= AGITATION_RADIUS; k++) {
          const c = center + k;
          if (c < 0 || c >= columns) continue;
          const falloff = Math.cos((k / (AGITATION_RADIUS + 1)) * (Math.PI / 2));
          e[c] = Math.min(MAX_AGITATION, e[c] + w * falloff * falloff);
        }
      });
    };

    // Proximidade do ponteiro com as ondas: 0 longe acima, 1 sobre elas.
    const proximity = (y: number) => {
      const top = offsetY + Math.min(...LAYERS.map((l) => l.top)) * scale;
      if (y >= top) return 1;
      return Math.max(0, 1 - (top - y) / ZONE_ABOVE_PX);
    };

    resize();

    if (reduce) {
      draw(0, false);
      const ro = new ResizeObserver(() => {
        resize();
        draw(0, false);
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }

    let lastX: number | null = null;

    const local = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = local(e);
      if (x < 0 || x > width || y > height) {
        lastX = null;
        return;
      }
      const near = proximity(y);
      if (near > 0 && lastX !== null) {
        const speed = Math.min(1, Math.abs(x - lastX) / 20);
        push(x, HOVER_FORCE * speed * near);
        agitate(x, HOVER_AGITATION * speed * near);
      }
      lastX = x;
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = local(e);
      if (x < 0 || x > width || y > height) return;
      const near = proximity(y);
      if (near > 0) {
        push(x, TAP_IMPULSE * near);
        agitate(x, TAP_AGITATION * near);
        ripples = [...ripples, { x, born: clock(), strength: RIPPLE_STRENGTH * near }].slice(-MAX_RIPPLES);
      }
    };

    let frame = 0;
    let running = false;
    let visible = true;
    let last = performance.now();
    let acc = 0;
    let t = 0;
    const STEP_MS = 1000 / 60;

    const loop = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      t += dt / 1000;
      acc += dt;
      let steps = 0;
      while (acc >= STEP_MS && steps < 3) {
        step();
        acc -= STEP_MS;
        steps++;
      }
      if (steps === 3) acc = 0;
      draw(t);
      frame = requestAnimationFrame(loop);
    };

    // Só anima com o hero visível e a aba em primeiro plano.
    const sync = () => {
      const shouldRun = visible && document.visibilityState === "visible";
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    sync();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [reduce, rise, maxBand]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none block ${className}`} />;
};

export default OceanWaves;
