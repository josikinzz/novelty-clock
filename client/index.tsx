import type { JSX } from "preact";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { calculateStepChartGeometry } from "./chartGeometry";
import { fitPosterPercentageText } from "./posterPercentageLayout";
import { createStageIconFaviconHref, StageIcon } from "./stageIcons";
import { useLiveClock } from "./useLiveClock";
import {
  buildStagesModel,
  formatClock,
  formatPercentage,
  percentToWidth,
  type StageGroup,
  type StageValue,
} from "../shared/stages";

export function App() {
  const now = useLiveClock(100);
  const model = useMemo(() => buildStagesModel(now), [now]);

  useEffect(() => {
    document.title = "Novelty Clock";
    document
      .querySelector<HTMLLinkElement>('link[rel="icon"]')
      ?.remove();

    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/svg+xml";
    favicon.href = createStageIconFaviconHref({
      color: "#c084fc",
      id: "chart-no-axes-combined",
      title: "Cosmological novelty clock icon",
    });
    document.head.append(favicon);
  }, []);

  return (
    <>
      <GlobalStyle />
      <FullscreenPoster model={model} now={now} />
    </>
  );
}

function GlobalStyle() {
  return (
    <style>
      {`html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:oklch(0.072 0.017 205);}*{box-sizing:border-box;}body{font-family:"Avenir Next","Gill Sans",ui-sans-serif,system-ui,sans-serif;font-kerning:normal;text-rendering:geometricPrecision;}.poster{--ease-out-quart:cubic-bezier(0.25,1,0.5,1);--ease-out-quint:cubic-bezier(0.22,1,0.36,1);--ease-out-expo:cubic-bezier(0.16,1,0.3,1);font-feature-settings:"kern" 1,"liga" 1;}.poster h1,.poster h2,.poster h3{font-family:"Avenir Next","Gill Sans",ui-sans-serif,system-ui,sans-serif;letter-spacing:0;}.poster .mono{font-family:Menlo,Monaco,Consolas,"Liberation Mono",monospace;font-variant-numeric:tabular-nums slashed-zero;}.poster-shell{isolation:isolate;}.poster-shell::before{content:"";position:absolute;inset:-20%;z-index:0;pointer-events:none;background:radial-gradient(circle at 18% 20%,oklch(0.42 0.11 19/.16),transparent 26%),radial-gradient(circle at 84% 28%,oklch(0.42 0.09 154/.12),transparent 24%),radial-gradient(circle at 52% 86%,oklch(0.45 0.1 82/.09),transparent 32%);animation:cosmic-drift 28s var(--ease-out-quart) infinite alternate;}.poster-shell>header,.poster-shell>section,.poster-shell>.site-footer{position:relative;z-index:1;}.poster-title-gradient{color:oklch(0.91 0.085 295);background:linear-gradient(98deg,oklch(0.97 0.035 300) 0%,oklch(0.87 0.105 292) 46%,oklch(0.78 0.12 312) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 18px oklch(0.5 0.08 292/.16);}.site-footer{align-self:end;justify-self:end;min-width:0;font-size:clamp(7px,.55vw,9px);font-weight:500;line-height:1;text-align:right;color:oklch(0.86 0.025 78/.58);text-shadow:0 1px 8px oklch(0.02 0.012 205/.8);white-space:nowrap;}.site-footer a{color:oklch(0.88 0.09 292/.78);text-decoration:none;}.site-footer a:hover,.site-footer a:focus{text-decoration:underline;text-underline-offset:2px;color:oklch(0.93 0.08 292);}.hero-orbit{animation:hero-orbit 18s linear infinite;transform-origin:center;}.reveal-panel{animation:panel-rise .7s var(--ease-out-expo) both;animation-delay:var(--delay,0ms);}.poster-card{position:relative;transition:border-color .24s var(--ease-out-quart),background-color .24s var(--ease-out-quart),box-shadow .24s var(--ease-out-quart),transform .24s var(--ease-out-quart);animation:panel-rise .58s var(--ease-out-expo) both;animation-delay:var(--delay,0ms);}.poster-card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(135deg,transparent 0 42%,color-mix(in oklch,var(--stage-accent) 24%,transparent) 48%,transparent 56%);opacity:0;transform:translateX(-18%);transition:opacity .24s var(--ease-out-quart),transform .24s var(--ease-out-quart);}.poster-card:hover{border-color:color-mix(in oklch,var(--stage-accent) 70%,oklch(0.9 0.04 88));box-shadow:0 0 0 1px color-mix(in oklch,var(--stage-accent) 20%,transparent),0 12px 34px oklch(0.02 0.014 205/.34);transform:translateY(-2px);}.poster-card:hover::after{opacity:.35;transform:translateX(0);}.poster-percentage{font-variant-numeric:tabular-nums slashed-zero;letter-spacing:0;}.poster-percentage-line{display:block;line-height:1.04;}.poster-percentage-char{display:inline-block;vertical-align:baseline;}.poster-percentage-integer{font-size:clamp(10px,0.82vw,14px);font-weight:800;opacity:1;text-shadow:0 0 8px color-mix(in oklch,currentColor 24%,transparent);}.poster-percentage-decimal{font-size:.86em;font-weight:700;opacity:.76;}.poster-percentage-fraction{font-size:.96em;font-weight:650;opacity:var(--digit-opacity,.72);}.poster-percentage-symbol{font-size:1.14em;font-weight:850;opacity:.98;text-shadow:0 0 8px color-mix(in oklch,currentColor 20%,transparent);}.progress-fill{transform-origin:left center;animation:bar-fill .9s var(--ease-out-expo) both;animation-delay:var(--delay,120ms);transition:width .18s linear,filter .2s var(--ease-out-quart);}.poster-card:hover .progress-fill,.recent-card .progress-fill{filter:drop-shadow(0 0 6px var(--stage-accent));}.live-clock{position:relative;text-shadow:0 0 14px color-mix(in oklch,var(--clock-accent,oklch(0.86 0.12 78)) 30%,transparent);}.live-clock::after{content:"";display:inline-block;width:.42em;height:.42em;margin-left:.28em;border:1px solid currentColor;border-radius:999px;opacity:.55;animation:clock-pulse 1.2s var(--ease-out-quart) infinite;vertical-align:.08em;}.chart-path{stroke-dasharray:1;stroke-dashoffset:1;animation:chart-draw .95s var(--ease-out-expo) both;animation-delay:var(--delay,180ms);}.chart-marker{animation:marker-pop .42s var(--ease-out-quint) both;animation-delay:var(--delay,420ms);transform-box:fill-box;transform-origin:center;}.chart-marker .stage-icon,.poster-card .stage-icon,.stage-icon-animated{transition:transform .25s var(--ease-out-quart),opacity .25s var(--ease-out-quart),filter .25s var(--ease-out-quart);transform-origin:center;transform-box:fill-box;}.poster-card:hover .stage-icon{opacity:1;filter:drop-shadow(0 0 5px currentColor);transform:scale(1.08);}.chart-marker:hover .stage-icon{opacity:1;filter:drop-shadow(0 0 5px currentColor);}.recent-card{box-shadow:0 0 0 1px color-mix(in oklch,var(--stage-accent) 42%,transparent),0 0 24px color-mix(in oklch,var(--stage-accent) 18%,transparent);animation:panel-rise .58s var(--ease-out-expo) both,recent-breathe 3.8s var(--ease-out-quart) infinite alternate;animation-delay:var(--delay,0ms),calc(var(--delay,0ms) + .7s);}.dormant-stage-card{transition:border-color .22s var(--ease-out-quart),box-shadow .22s var(--ease-out-quart),transform .22s var(--ease-out-quart);}.dormant-stage-card:hover{transform:translateY(-2px);box-shadow:0 16px 36px oklch(0.02 0.014 205/.32);}.hero-action{transition:border-color .2s var(--ease-out-quart),box-shadow .2s var(--ease-out-quart),transform .2s var(--ease-out-quart);}.hero-action:hover{box-shadow:0 0 0 1px oklch(0.84 0.08 82/.36),0 10px 28px oklch(0.02 0.014 205/.28);transform:translateY(-1px);}@media (max-width:640px){html,body,#app{height:auto;min-height:100%;overflow-x:hidden;overflow-y:auto;}.poster-shell{position:relative!important;inset:auto!important;width:100%!important;min-height:100svh!important;height:auto!important;overflow-x:hidden!important;overflow-y:visible!important;grid-template-rows:clamp(62px,14svh,78px) minmax(0,1fr) clamp(7px,1.9vw,10px)!important;padding:calc(clamp(7px,2.2vw,10px) + env(safe-area-inset-top)) calc(clamp(7px,2.2vw,10px) + env(safe-area-inset-right)) calc(clamp(7px,2.2vw,10px) + env(safe-area-inset-bottom)) calc(clamp(7px,2.2vw,10px) + env(safe-area-inset-left))!important;gap:clamp(6px,1.7vw,9px)!important;}.poster-header{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto!important;align-content:center!important;align-items:center!important;gap:4px!important;padding:0!important;}.poster-title-icon{width:clamp(26px,7vw,32px)!important;height:clamp(26px,7vw,32px)!important;}.poster-title{font-size:clamp(12px,3.8vw,18px)!important;}.poster-subtitle{display:none!important;}.poster-header>div:last-child{justify-items:start!important;text-align:left!important;padding-left:calc(clamp(26px,7vw,32px) + clamp(10px,0.95vw,16px))!important;}.poster-now-label{display:none!important;}.poster-clock{font-size:clamp(10px,3.1vw,13px)!important;}.poster-stage-grid{grid-template-columns:none!important;grid-template-rows:repeat(3,minmax(0,1fr))!important;gap:clamp(5px,1.5vw,8px)!important;}.poster-column{grid-template-rows:auto minmax(0,1fr)!important;padding:clamp(6px,1.7vw,8px)!important;}.poster-column-header{margin-bottom:clamp(4px,1.1vw,6px)!important;gap:3px!important;}.poster-column-heading{gap:6px!important;}.poster-column-icon{width:clamp(14px,3.9vw,18px)!important;height:clamp(14px,3.9vw,18px)!important;}.poster-column-title{font-size:clamp(12px,3.3vw,16px)!important;}.poster-column-span{font-size:clamp(6px,1.7vw,8px)!important;letter-spacing:.08em!important;}.poster-existence-label{font-size:clamp(6px,1.6vw,7px)!important;letter-spacing:.08em!important;}.poster-card-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(3,minmax(0,1fr))!important;gap:clamp(4px,1.15vw,6px)!important;}.poster-chart{display:none!important;}.poster-card{grid-template-rows:auto auto minmax(0,1fr) auto!important;padding:clamp(4px,1.2vw,6px)!important;}.poster-card-age{font-size:clamp(5px,1.45vw,7px)!important;letter-spacing:.08em!important;}.poster-card-icon{width:clamp(10px,2.8vw,13px)!important;height:clamp(10px,2.8vw,13px)!important;}.poster-card-title-wrap{min-height:auto!important;}.poster-card-title{margin-top:2px!important;min-height:auto!important;font-size:clamp(7px,2vw,10px)!important;line-height:1.02!important;}.poster-card-phrase,.poster-card-share{display:none!important;}.poster-card-percent{margin-top:2px!important;font-size:clamp(7px,2.15vw,10px)!important;line-height:1!important;}.poster-card-bar{margin-top:3px!important;height:2px!important;}.site-footer{font-size:clamp(6px,1.7vw,8px)!important;}}@keyframes panel-rise{from{opacity:0;transform:translateY(10px) scale(.992);}to{opacity:1;transform:translateY(0) scale(1);}}@keyframes bar-fill{from{transform:scaleX(0);}to{transform:scaleX(1);}}@keyframes chart-draw{to{stroke-dashoffset:0;}}@keyframes marker-pop{from{opacity:0;transform:scale(.55);}to{opacity:1;transform:scale(1);}}@keyframes clock-pulse{0%,100%{opacity:.28;transform:scale(.72);}45%{opacity:.95;transform:scale(1);}}@keyframes cosmic-drift{from{transform:translate3d(-1.4%,.6%,0) scale(1);}to{transform:translate3d(1.2%,-.8%,0) scale(1.04);}}@keyframes hero-orbit{to{transform:rotate(360deg);}}@keyframes recent-breathe{from{box-shadow:0 0 0 1px color-mix(in oklch,var(--stage-accent) 36%,transparent),0 0 18px color-mix(in oklch,var(--stage-accent) 12%,transparent);}to{box-shadow:0 0 0 1px color-mix(in oklch,var(--stage-accent) 54%,transparent),0 0 34px color-mix(in oklch,var(--stage-accent) 22%,transparent);}}@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important;}.poster-shell::before{transform:none!important;}.live-clock::after{animation:none!important;}}`}
    </style>
  );
}

function FullscreenPoster({ model, now }: { model: ReturnType<typeof buildStagesModel>; now: Date }) {
  const groups = [
    {
      ...model.universe,
      values: model.universe.values.filter((stage) => stage.posterVisible),
    },
    model.earth,
    model.human,
  ];

  return (
    <main
      className="poster poster-shell fixed inset-0 w-screen overflow-hidden text-[oklch(0.94_0.016_78)]"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.088 0.022 206), oklch(0.072 0.017 205) 45%, oklch(0.082 0.02 150))",
        display: "grid",
        gridTemplateRows: "clamp(54px, 6.8vh, 72px) minmax(0, 1fr) clamp(8px, 0.8vw, 12px)",
        height: "100vh",
        minHeight: "100vh",
        padding: "clamp(12px, 1.3vw, 22px)",
        gap: "clamp(10px, 0.9vw, 16px)",
      }}
    >
      <header
        className="poster-header grid min-h-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-[clamp(6px,0.7vw,12px)] py-0"
      >
        <div className="flex min-w-0 items-center gap-[clamp(10px,0.95vw,16px)]">
          <StageIcon
            className="poster-title-icon stage-icon-animated h-[clamp(44px,4vw,66px)] w-[clamp(44px,4vw,66px)] shrink-0 text-[oklch(0.86_0.13_292)]"
            id="chart-no-axes-combined"
            title="Cosmological novelty clock icon"
          />
          <div className="min-w-0">
            <h1 className="poster-title poster-title-gradient min-w-0 whitespace-nowrap text-[clamp(25px,2.8vw,50px)] font-bold leading-none tracking-normal">
              COSMOLOGICAL NOVELTY CLOCK
              <sup className="ml-[0.16em] inline-block translate-y-[-0.58em] align-baseline text-[0.3em] font-semibold leading-none">
                TM
              </sup>
            </h1>
            <p className="poster-subtitle mt-[clamp(3px,0.34vw,5px)] truncate text-[clamp(10px,0.88vw,14px)] font-medium italic leading-tight text-[oklch(0.77_0.05_292)]">
              Real time tracking for existence's exponential self-complexification!
            </p>
          </div>
        </div>
        <div className="grid justify-items-end gap-[clamp(3px,0.32vw,5px)] text-right">
          <div className="poster-now-label mono text-[clamp(8px,0.62vw,10px)] uppercase tracking-[0.22em] text-[oklch(0.68_0.055_292)]">
            now
          </div>
          <div className="poster-clock live-clock mono text-[clamp(12px,1.08vw,20px)] font-semibold leading-tight text-[oklch(0.86_0.13_292)]">
            {formatClock(now)}
          </div>
        </div>
      </header>

      <section
        className="poster-stage-grid min-h-0"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          alignItems: "stretch",
          gap: "clamp(10px, 1vw, 16px)",
        }}
      >
        {groups.map((group, index) => (
          <PosterColumn key={group.id} group={group} index={index} universeSpan={model.universe.span} />
        ))}
      </section>
      <footer className="site-footer">
        Created by{" "}
        <a href="https://x.com/Josikinz" rel="noreferrer" target="_blank">
          Josie Kins
        </a>
        . Proudly hosted on{" "}
        <a href="https://lakebed.dev" rel="noreferrer" target="_blank">
          lakebed
        </a>
        !
      </footer>
    </main>
  );
}

function PosterColumn({
  group,
  index,
  universeSpan,
}: {
  group: StageGroup;
  index: number;
  universeSpan: number;
}) {
  const meta = group.meta;
  const existencePercentage = (group.span / universeSpan) * 100;
  const existenceBarMinWidth = group.id === "human" && existencePercentage > 0 ? "1px" : undefined;

  return (
    <article
      className="poster-column grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] border p-[clamp(10px,1vw,16px)]"
      style={{
        "--delay": `${index * 90}ms`,
        "--stage-accent": meta.accent,
        borderColor: `color-mix(in oklch, ${meta.accent} 30%, oklch(0.82 0.05 78 / 0.2))`,
        background: `linear-gradient(180deg, color-mix(in oklch, ${meta.surface} 74%, oklch(0.105 0.018 205)) 0%, color-mix(in oklch, oklch(0.085 0.015 205) 88%, ${meta.accent}) 100%)`,
        height: "100%",
      } as JSX.CSSProperties}
    >
      <header className="poster-column-header mb-[clamp(6px,0.62vw,9px)] grid gap-[clamp(4px,0.42vw,6px)]">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="poster-column-heading flex min-w-0 items-center gap-[clamp(7px,0.68vw,11px)]">
            <StageIcon
              className={`poster-column-icon stage-icon h-[clamp(20px,1.75vw,30px)] w-[clamp(20px,1.75vw,30px)] shrink-0 opacity-90`}
              id={meta.iconId}
              title={`${group.title} icon`}
              style={{ color: meta.accent }}
            />
            <h2 className="poster-column-title min-w-0 truncate text-[clamp(20px,1.86vw,31px)] font-bold leading-[1.02] tracking-normal text-[oklch(0.95_0.018_78)]">
              {group.title}
            </h2>
          </div>
          <div className="poster-column-span mono pt-[clamp(1px,0.18vw,3px)] text-right text-[clamp(8px,0.66vw,10px)] uppercase tracking-[0.13em] text-[oklch(0.66_0.035_78)]">
            span = <span style={{ color: meta.accent }}>{formatCompactYears(group.span)} yrs</span>
          </div>
        </div>
        <div className="grid gap-[clamp(2px,0.28vw,4px)]">
          <div className="poster-existence-label mono flex items-center justify-between gap-3 text-[clamp(7px,0.55vw,9px)] uppercase tracking-[0.13em] text-[oklch(0.64_0.03_78)]">
            <span>share of universe's age</span>
            <span style={{ color: meta.accent }}>{formatExistencePercentage(existencePercentage)}%</span>
          </div>
          <div className="h-[clamp(3px,0.38vw,5px)] bg-[oklch(0.82_0.05_78/.12)]">
            <div
              className="progress-fill h-full"
              style={{
                width: `${percentToWidth(existencePercentage)}%`,
                minWidth: existenceBarMinWidth,
                background: meta.accent,
              }}
            />
          </div>
        </div>
      </header>

      <div className="poster-card-grid grid min-h-0 grid-cols-3 grid-rows-3 gap-[clamp(6px,0.62vw,10px)]">
        {group.values.map((stage, stageIndex) => (
          <PosterCard key={stage.id} group={group} index={stageIndex} stage={stage} />
        ))}
      </div>

      <div className="poster-chart mt-[clamp(8px,0.8vw,12px)]">
        <PosterStepChart group={group} />
      </div>
    </article>
  );
}

function PosterCard({
  group,
  index,
  stage,
}: {
  group: StageGroup;
  index: number;
  stage: StageValue;
}) {
  const meta = group.meta;
  const isEmphasizedCheckpoint = group.id === "human" && stage.id === "intelligence-age";

  return (
    <div
      className={`poster-card grid min-h-0 grid-rows-[auto_auto_minmax(0,1fr)_auto_auto] border p-[clamp(7px,0.7vw,10px)]${isEmphasizedCheckpoint ? " recent-card" : ""}`}
      style={{
        "--delay": `${140 + index * 34}ms`,
        "--stage-accent": meta.accent,
        borderColor: isEmphasizedCheckpoint
          ? meta.accent
          : `color-mix(in oklch, ${meta.accent} 24%, oklch(0.82 0.05 92 / 0.16))`,
        background: isEmphasizedCheckpoint
          ? `linear-gradient(180deg, color-mix(in oklch, oklch(0.062 0.014 205 / 0.94) 92%, ${meta.accent}) 0%, oklch(0.044 0.012 205 / 0.96) 100%)`
          : "oklch(0.057 0.012 205 / 0.82)",
      } as JSX.CSSProperties}
    >
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <div className="poster-card-age mono truncate text-[clamp(7px,0.55vw,9px)] uppercase tracking-[0.16em] text-[oklch(0.58_0.028_78)]">
          {formatPosterAgeLabel(stage.ageLabel)}
        </div>
        <StageIcon
          className={`poster-card-icon stage-icon mt-[-1px] h-[clamp(13px,1.08vw,19px)] w-[clamp(13px,1.08vw,19px)] shrink-0 opacity-80`}
          id={stage.iconId}
          title={stage.name}
          style={{ color: meta.accent }}
        />
      </div>
      <div className="poster-card-title-wrap min-h-[calc(2.15em+clamp(5px,0.46vw,7px)+1.05em)]">
        <h3 className="poster-card-title mt-1 line-clamp-2 min-h-[2.15em] text-[clamp(10px,0.82vw,14px)] font-bold leading-[1.08] tracking-normal text-[oklch(0.93_0.015_78)]">
          {stage.name}
        </h3>
        <div className="poster-card-phrase mt-[clamp(5px,0.46vw,7px)] text-[clamp(8px,0.62vw,10px)] font-semibold leading-[1.05] text-[oklch(0.76_0.03_78)]">
          {stage.existencePhrase}
        </div>
      </div>
      <div
        className="poster-card-percent mono mt-[clamp(2px,0.26vw,4px)] h-full min-h-0 min-w-0 overflow-hidden text-[clamp(8px,0.78vw,13px)] font-semibold leading-[1.06]"
        style={{ color: meta.accent }}
      >
        <AdaptivePosterPercentage value={stage.percentage} />
      </div>
      <div className="poster-card-share mono mt-[clamp(4px,0.38vw,6px)] truncate text-[clamp(7px,0.55vw,9px)] uppercase tracking-[0.11em] text-[oklch(0.72_0.035_78)]">
        {meta.shareLabel}
      </div>
      <div className="poster-card-bar mt-[clamp(5px,0.5vw,8px)] h-1 bg-[oklch(0.82_0.05_78/.12)]">
        <div
          className="progress-fill h-full"
          style={{
            width: `${percentToWidth(stage.percentage)}%`,
            background: meta.accent,
          }}
        />
      </div>
    </div>
  );
}

const MEASUREMENT_CANVAS = document.createElement("canvas");
const MEASUREMENT_CONTEXT = MEASUREMENT_CANVAS.getContext("2d");
const STYLED_PERCENTAGE_RIGHT_RESERVE = 28;

function AdaptivePosterPercentage({ value }: { value: number }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [metrics, setMetrics] = useState({
    availableHeight: 0,
    availableWidth: 0,
    font: "",
    lineHeight: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const measure = () => {
      const style = window.getComputedStyle(container);
      const availableWidth = Math.max(0, container.clientWidth - STYLED_PERCENTAGE_RIGHT_RESERVE);
      const availableHeight = Math.max(
        container.clientHeight,
        container.parentElement?.clientHeight ?? 0,
      );
      const fontSize = Number.parseFloat(style.fontSize) || 16;
      const lineHeightValue = Number.parseFloat(style.lineHeight);
      const lineHeight = Number.isFinite(lineHeightValue) ? lineHeightValue : fontSize;
      const font = style.font;

      setMetrics((current) => current.availableWidth === availableWidth
        && current.availableHeight === availableHeight
        && current.font === font
        && current.lineHeight === lineHeight
        ? current
        : { availableHeight, availableWidth, font, lineHeight });
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    window.addEventListener("resize", measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const integerDigitCount = Math.max(1, Math.floor(Math.abs(value)).toString().length);
  const layout = useMemo(
    () => {
      if (!MEASUREMENT_CONTEXT) {
        return { decimals: 0, splitAt: [] };
      }

      MEASUREMENT_CONTEXT.font = metrics.font;
      return fitPosterPercentageText(
        (decimals) => getPercentageMeasurementText(integerDigitCount, decimals),
        metrics,
        (text) => measureStyledPercentageWidth(text, MEASUREMENT_CONTEXT),
      );
    },
    [integerDigitCount, metrics],
  );

  const percentage = `${formatPercentage(value, layout.decimals)}%`;
  return (
    <span
      ref={containerRef}
      className="poster-percentage block h-full min-w-0 overflow-hidden whitespace-normal pr-[28px] break-all"
    >
      <span className="poster-percentage-line">
        {renderPercentageLine(percentage, percentage, 0)}
      </span>
    </span>
  );
}

function getPercentageMeasurementText(integerDigitCount: number, decimals: number): string {
  const integerPart = "8".repeat(integerDigitCount);
  return decimals === 0 ? `${integerPart}%` : `${integerPart}.${"8".repeat(decimals)}%`;
}

function measureStyledPercentageWidth(text: string, context: CanvasRenderingContext2D): number {
  const decimalIndex = text.indexOf(".");
  const percentIndex = text.indexOf("%");
  const fractionStart = decimalIndex === -1 ? -1 : decimalIndex + 1;

  return Array.from(text).reduce((width, character, index) => {
    const baseWidth = context.measureText(character).width;
    const isInteger = /\d/.test(character) && (decimalIndex === -1 || index < decimalIndex);
    const isDecimal = character === ".";
    const isPercent = index === percentIndex;
    const isFraction = /\d/.test(character) && fractionStart !== -1 && index >= fractionStart && index < percentIndex;
    const scale = isInteger ? 1.16 : isPercent ? 1.14 : isDecimal ? 0.86 : isFraction ? 0.96 : 1;

    return width + baseWidth * scale;
  }, 0);
}

function getLineStarts(lines: string[]): number[] {
  const starts: number[] = [];
  let start = 0;

  for (const line of lines) {
    starts.push(start);
    start += line.length;
  }

  return starts;
}

function renderPercentageLine(percentage: string, line: string, lineStart: number): JSX.Element[] {
  const decimalIndex = percentage.indexOf(".");
  const percentIndex = percentage.indexOf("%");
  const fractionStart = decimalIndex === -1 ? -1 : decimalIndex + 1;
  const fractionDigitCount = fractionStart === -1 || percentIndex === -1
    ? 0
    : Math.max(0, percentIndex - fractionStart);

  return Array.from(line).map((character, index) => {
    const absoluteIndex = lineStart + index;
    const isInteger = /\d/.test(character) && (decimalIndex === -1 || absoluteIndex < decimalIndex);
    const isDecimal = character === ".";
    const isPercent = absoluteIndex === percentIndex;
    const isFraction = /\d/.test(character) && fractionStart !== -1 && absoluteIndex >= fractionStart && absoluteIndex < percentIndex;
    const fractionDepth = isFraction ? absoluteIndex - fractionStart : 0;
    const fadeProgress = fractionDigitCount <= 1 ? 0 : fractionDepth / (fractionDigitCount - 1);
    const opacity = 0.34 + (0.9 - 0.34) * (1 - Math.pow(fadeProgress, 1.7));

    let className = "poster-percentage-char";
    if (isInteger) {
      className += " poster-percentage-integer";
    } else if (isDecimal) {
      className += " poster-percentage-decimal";
    } else if (isPercent) {
      className += " poster-percentage-symbol";
    } else if (isFraction) {
      className += " poster-percentage-fraction";
    }

    return (
      <span
        key={`${absoluteIndex}-${character}`}
        className={className}
        style={isFraction ? { "--digit-opacity": opacity } as JSX.CSSProperties : undefined}
      >
        {character}
      </span>
    );
  });
}

function splitPercentage(percentage: string, splitAt: number[]): string[] {
  if (splitAt.length === 0) {
    return [percentage];
  }

  const lines: string[] = [];
  let start = 0;
  for (const split of splitAt) {
    lines.push(percentage.slice(start, split));
    start = split;
  }
  lines.push(percentage.slice(start));
  return lines;
}

function formatCompactYears(value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  return Math.round(value).toLocaleString();
}

function formatPosterAgeLabel(label: string): string {
  return label.toUpperCase();
}

function formatExistencePercentage(value: number): string {
  if (value >= 99.995) {
    return "100";
  }
  if (value >= 1) {
    return value.toFixed(2);
  }
  return value.toFixed(4);
}

function PosterStepChart({ group }: { group: StageGroup }) {
  const meta = group.meta;
  const width = 720;
  const height = 88;
  const markerSize = 18;
  const geometry = calculateStepChartGeometry({
    percentages: group.values.map((stage) => stage.percentage),
    width,
    height,
    markerSize,
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[clamp(50px,7vh,84px)] w-full" role="img">
      {geometry.gridlines.map((gridline) => (
        <line
          key={gridline.value}
          x1={gridline.x1}
          x2={gridline.x2}
          y1={gridline.y}
          y2={gridline.y}
          stroke="oklch(0.86 0.04 88 / 0.12)"
        />
      ))}
      <path
        className="chart-path"
        d={geometry.stepPath}
        fill="none"
        pathLength={1}
        stroke={meta.accent}
        stroke-width="3"
      />
      {geometry.markerPoints.map((point, index) => (
        <ChartStageMarker
          key={group.values[index].id}
          group={group}
          index={index}
          point={point}
          size={markerSize}
          stage={group.values[index]}
        />
      ))}
    </svg>
  );
}

function ChartStageMarker({
  group,
  index,
  point,
  size,
  stage,
}: {
  group: StageGroup;
  index: number;
  point: { x: number; y: number };
  size: number;
  stage: StageValue;
}) {
  const meta = group.meta;
  const haloRadius = size / 2 + 2;

  return (
    <g className="chart-marker" style={{ "--delay": `${420 + index * 42}ms` } as JSX.CSSProperties}>
      <circle
        cx={point.x}
        cy={point.y}
        fill="oklch(0.072 0.017 205)"
        r={haloRadius}
        stroke={meta.accent}
        stroke-width="1.5"
      />
      <StageIcon
        className={`stage-icon`}
        height={size}
        id={stage.iconId}
        style={{ color: meta.accent }}
        title={stage.name}
        width={size}
        x={point.x - size / 2}
        y={point.y - size / 2}
      />
    </g>
  );
}
