import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ *
 * Configuração do player (VTurb / smart play)
 * ------------------------------------------------------------------ */

const VIDEO_ID = "d3660003-9a09-4f4e-b401-997906efe46d";
const RATIO: "16:9" | "9:16" = "16:9";
const FLUTUANTE = true;
const POSICAO: "bottom-right" | "bottom-left" = "bottom-right";
const LARGURA_FLUTUANTE = 410;
const PODE_FECHAR = true;

const SRC =
  `https://turb-front.aryaraj.shop/?embed=${VIDEO_ID}` +
  `&ratio=${encodeURIComponent(RATIO)}&width=100%25&transparent=0`;

type MsgVturb = {
  type?: string;
  isPlaying?: boolean;
  targetSelector?: string;
  autoScroll?: boolean;
  scrollOffset?: number;
  persistence?: boolean;
  videoId?: string;
  eventName?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    ttq?: { track?: (...args: unknown[]) => void };
  }
}

/**
 * O player da VSL.
 *
 * É o embed do smart play do usuário (turb-front.aryaraj.shop), portado
 * do <script> solto para um efeito de React. O que o script original
 * fazia continua acontecendo: desbloqueio de áudio na primeira
 * interação, id de visitante 1st-party (que evita contagem dupla no
 * Safari do iOS e no navegador do Instagram), revelação dos elementos
 * `.delay-pitch` na hora do pitch, repasse de eventos para o pixel, e
 * o mini player flutuante quando o vídeo sai da tela.
 *
 * O que mudou, e por quê:
 *
 * - Tudo vive num useEffect com limpeza. O script original registrava
 *   listeners e dois IntersectionObserver e criava um botão no body sem
 *   nunca desfazer nada; em SPA, cada visita à rota empilharia outra
 *   cópia de tudo.
 * - O bloco de `trackingConfig` saiu: ele vinha `{}` no embed, então a
 *   condição `trackingConfig.enabled` nunca era verdadeira e nada ali
 *   rodava. Quem inicializa o fbq nesta página é a própria rota.
 * - O botão de fechar é procurado antes de ser criado, para o
 *   hot-reload não deixar dois.
 */
export function PlayerVsl() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const ifr = iframeRef.current;
    if (!wrapper || !ifr) return;

    const limpeza: Array<() => void> = [];

    /* --- id de visitante 1st-party, antes de qualquer carga --- */
    try {
      let sid = localStorage.getItem("vturb_visitor_id");
      if (!sid) {
        sid = `vis_${Math.random().toString(36).substring(2, 11)}_${Date.now().toString(36)}`;
        localStorage.setItem("vturb_visitor_id", sid);
      }
      if (ifr.src && !ifr.src.includes("sid=")) {
        ifr.src = `${ifr.src}${ifr.src.includes("?") ? "&" : "?"}sid=${encodeURIComponent(sid)}`;
      }
    } catch {
      /* navegação privada: segue sem id, o player se vira */
    }

    /* --- pitch já alcançado numa visita anterior --- */
    const revelarPitch = (sel: string) => {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        el.style.display = "block";
      });
    };
    try {
      if (localStorage.getItem(`vturb_pitch_${VIDEO_ID}`) === "1") revelarPitch(".delay-pitch");
    } catch {
      /* idem */
    }

    /* --- mensagens vindas do player --- */
    const aoReceber = (e: MessageEvent<MsgVturb>) => {
      const d = e.data;
      if (!d || typeof d !== "object") return;

      if (d.type === "VTURB_PITCH_REACHED") {
        const sel = d.targetSelector || ".delay-pitch";
        revelarPitch(sel);
        if (d.autoScroll) {
          const primeiro = document.querySelector(sel);
          if (primeiro) {
            const topo =
              primeiro.getBoundingClientRect().top + window.pageYOffset - (d.scrollOffset || 50);
            window.scrollTo({ top: topo, behavior: "smooth" });
          }
        }
        if (d.persistence && d.videoId) {
          try {
            localStorage.setItem(`vturb_pitch_${d.videoId}`, "1");
          } catch {
            /* idem */
          }
        }
      }

      if (d.type === "VTURB_PIXEL_TRACK" && d.eventName) {
        const evt = d.eventName;
        if (typeof window.fbq === "function") window.fbq("trackCustom", evt, { video_id: d.videoId });
        if (typeof window.gtag === "function") window.gtag("event", evt, { video_id: d.videoId });
        if (window.ttq && typeof window.ttq.track === "function") {
          window.ttq.track(evt, { video_id: d.videoId });
        }
      }
    };
    window.addEventListener("message", aoReceber);
    limpeza.push(() => window.removeEventListener("message", aoReceber));

    /* --- desbloqueio de áudio na primeira interação da página --- */
    let desbloqueado = false;
    const avisarIframe = () => {
      if (desbloqueado) return;
      desbloqueado = true;
      try {
        ifr.contentWindow?.postMessage({ type: "VTURB_PARENT_INTERACTION" }, "*");
      } catch {
        /* cross-origin ainda carregando */
      }
    };
    const gestos = ["click", "touchstart", "scroll", "keydown"] as const;
    gestos.forEach((g) => window.addEventListener(g, avisarIframe, { once: true, passive: true }));
    limpeza.push(() => gestos.forEach((g) => window.removeEventListener(g, avisarIframe)));

    /* --- avisa o player quando ele aparece na tela --- */
    if ("IntersectionObserver" in window) {
      const obsVis = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              try {
                ifr.contentWindow?.postMessage({ type: "VTURB_VISIBILITY", visible: true }, "*");
              } catch {
                /* idem */
              }
            }
          });
        },
        { threshold: 0.05 }
      );
      obsVis.observe(wrapper);
      limpeza.push(() => obsVis.disconnect());
    }

    /* --- mini player flutuante --- */
    if (FLUTUANTE && "IntersectionObserver" in window) {
      let dispensado = false;
      let flutuando = false;

      const idBotao = `vturb-close-floating-${VIDEO_ID}`;
      let botao = document.getElementById(idBotao) as HTMLButtonElement | null;
      if (!botao && PODE_FECHAR) {
        botao = document.createElement("button");
        botao.id = idBotao;
        botao.innerHTML = "&#x2715;";
        botao.title = "Fechar mini player";
        Object.assign(botao.style, {
          position: "fixed",
          zIndex: "100000",
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          backgroundColor: "rgba(0,0,0,0.8)",
          border: "1px solid rgba(255,255,255,0.3)",
          color: "#fff",
          cursor: "pointer",
          display: "none",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
        } as Partial<CSSStyleDeclaration>);
        document.body.appendChild(botao);
        const criado = botao;
        limpeza.push(() => criado.remove());
      }

      const aplicar = (deveFlutuar: boolean) => {
        flutuando = deveFlutuar && FLUTUANTE && !dispensado;

        if (flutuando) {
          const vertical = RATIO === "9:16";
          const largura = vertical ? Math.min(LARGURA_FLUTUANTE, 250) : LARGURA_FLUTUANTE;
          const altura = vertical
            ? Math.round((largura * 16) / 9)
            : Math.round((largura * 9) / 16);
          const margem = 32;
          const margemDir = 56;

          Object.assign(ifr.style, {
            position: "fixed",
            top: "auto",
            bottom: `${margem}px`,
            width: `${largura}px`,
            height: `${altura}px`,
            zIndex: "99999",
            backgroundColor: "#000",
            borderRadius: "12px",
            boxShadow: "0 12px 35px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.15)",
            transition: "box-shadow .2s ease, border-radius .2s ease",
          } as Partial<CSSStyleDeclaration>);
          if (POSICAO === "bottom-left") {
            ifr.style.left = `${margem}px`;
            ifr.style.right = "auto";
          } else {
            ifr.style.right = `${margemDir}px`;
            ifr.style.left = "auto";
          }

          if (botao) {
            botao.style.display = "flex";
            botao.style.top = "auto";
            botao.style.bottom = `${margem + altura - 14}px`;
            if (POSICAO === "bottom-left") {
              botao.style.left = `${margem + largura - 14}px`;
              botao.style.right = "auto";
            } else {
              botao.style.right = `${margemDir - 12}px`;
              botao.style.left = "auto";
            }
          }
        } else {
          Object.assign(ifr.style, {
            transition: "none",
            position: "absolute",
            top: "0",
            left: "0",
            right: "auto",
            bottom: "auto",
            width: "100%",
            height: "100%",
            zIndex: "1",
            borderRadius: "0px",
            boxShadow: "none",
          } as Partial<CSSStyleDeclaration>);
          if (botao) botao.style.display = "none";
        }
      };

      if (botao) {
        const aoFechar = (ev: MouseEvent) => {
          ev.stopPropagation();
          dispensado = true;
          aplicar(false);
          try {
            ifr.contentWindow?.postMessage({ type: "VTURB_COMMAND", action: "pause" }, "*");
          } catch {
            /* idem */
          }
        };
        botao.addEventListener("click", aoFechar);
        const b = botao;
        limpeza.push(() => b.removeEventListener("click", aoFechar));
      }

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const passouDoTopo = entry.boundingClientRect.bottom < 80;
            if (!passouDoTopo || entry.intersectionRatio > 0.35) dispensado = false;

            if (!flutuando) {
              if (passouDoTopo && entry.intersectionRatio < 0.15) aplicar(true);
            } else if (!passouDoTopo || entry.intersectionRatio > 0.35) {
              aplicar(false);
            }
          });
        },
        { threshold: [0, 0.1, 0.2, 0.35, 0.5] }
      );
      obs.observe(wrapper);
      limpeza.push(() => {
        obs.disconnect();
        aplicar(false);
      });
    }

    return () => limpeza.forEach((f) => f());
  }, []);

  return (
    <div
      ref={wrapperRef}
      id={`vturb-wrapper-${VIDEO_ID}`}
      /* Sem .ds-vidro aqui de propósito: aquela classe aplica
         backdrop-filter, e um ancestral com backdrop-filter (como com
         filter ou transform) vira bloco de contenção para descendentes
         `position: fixed` — o mini player flutuante ficaria preso
         dentro do cartão em vez de ir para o canto da tela. A moldura
         abaixo é só borda e raio, sem filtro. */
      className="relative w-full overflow-hidden rounded-[24px]"
      style={{
        background: "#000",
        border: "1px solid var(--ds-glass-border)",
        boxShadow: "0 24px 60px -20px rgba(0,0,0,0.7)",
      }}
    >
      {/* O padding-top de 56.25% segura o 16:9 antes de o iframe
          carregar, para a página não pular quando ele entra. */}
      <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", background: "#000" }}>
        <iframe
          ref={iframeRef}
          src={SRC}
          title="Bússola Astrológica — apresentação em vídeo"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
            borderRadius: 0,
            background: "#000",
          }}
          allow="autoplay *; fullscreen *; encrypted-media *"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default PlayerVsl;
