import { Fragment } from "react";
import Image from "next/image";
import { site, whatsappLink } from "@/config/site";
import { ThemeToggle } from "@/components/ThemeToggle";

const ROUTE = "M80 100 C240 20 340 20 500 100 S760 180 920 100";

const steps = [
  { title: "El negocio", text: "El negocio local recibe tu pedido a través de Yevo." },
  { title: "Yevo", text: "Yevo conecta el pedido, al negocio y a ti." },
  { title: "Tu puerta", text: "Tu antojo llega a tu puerta." },
];

const marqueeItems = ["Próximamente en Ciudad Acuña", "Tu antojo, ya va.", "Pide local. Yevo.", "Ciudad Acuña, Coahuila"];

const btnPrimary =
  "press inline-flex min-h-11 items-center justify-center rounded-2xl bg-lime px-6 py-3 font-semibold text-ink transition hover:brightness-95";
const btnForest =
  "press inline-flex min-h-11 items-center justify-center rounded-2xl bg-forest px-6 py-3 font-semibold text-cream transition hover:brightness-110";
const contactCard =
  "reveal lift press flex min-h-11 w-full items-center gap-4 rounded-3xl border border-border bg-card px-5 py-4 font-semibold text-fg";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-cream">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const titleWords = ["Tu", "antojo,", "ya", "va."];
  const band = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <header className="enter mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href="#inicio" aria-label="Yevo, ir al inicio" className="rounded-lg">
          <Image src="/brand/yevo/yevo-horizontal-negro.svg" alt="Yevo" width={118} height={36} unoptimized priority className="h-8 w-auto dark:hidden" />
          <Image src="/brand/yevo/yevo-horizontal-lima.svg" alt="Yevo" width={118} height={36} unoptimized priority className="hidden h-8 w-auto dark:block" />
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contacto" className={btnForest}>
            Contáctanos
          </a>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        <section aria-labelledby="portada" className="relative overflow-hidden bg-surface text-fg">
          <div className="mx-auto grid max-w-5xl gap-12 px-5 pb-24 pt-10 md:grid-cols-2 md:items-center md:pt-24">
            <div>
              <p className="enter inline-flex rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink" style={{ animationDelay: "60ms" }}>
                Próximamente en Ciudad Acuña
              </p>
              <h1 id="portada" className="mt-6 font-display text-[clamp(2.75rem,9vw,5.5rem)] leading-[1.05] font-bold text-balance">
                {titleWords.map((w, i) => (
                  <Fragment key={w + i}>
                    {i > 0 && " "}
                    <span className={`enter inline-block ${i >= 2 ? "text-accent" : ""}`} style={{ animationDelay: `${160 + i * 90}ms` }}>
                      {w}
                    </span>
                  </Fragment>
                ))}
              </h1>
              <p className="enter mt-6 max-w-xl text-lg text-muted" style={{ animationDelay: "560ms" }}>
                Yevo conecta a los negocios locales de Ciudad Acuña con quien tiene antojo. Estamos preparando todo para abrir.
              </p>
              <a href={whatsappLink(site.whatsappMessages.waitlist)} className={`${btnPrimary} enter mt-8`} style={{ animationDelay: "680ms" }}>
                Avísenme cuando abra
              </a>
            </div>

            <div className="enter relative mx-auto w-full max-w-sm md:max-w-none" style={{ animationDelay: "300ms" }}>
              <span aria-hidden="true" className="spin absolute -inset-6 rounded-full border-2 border-dashed border-accent/60" />
              <Image src="/brand/yevo/yevo-icono-app.svg" alt="" width={1024} height={1024} unoptimized className="float relative h-auto w-full rounded-3xl" />
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="overflow-hidden bg-forest py-5 text-cream">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-2xl font-bold">
            {band.map((t, i) => (
              <span key={i} className="flex items-center gap-10">
                {t}
                <span className="text-lime">•</span>
              </span>
            ))}
          </div>
        </div>

        <section aria-labelledby="como" className="scroll-mt-24">
          <div className="mx-auto max-w-5xl px-5 py-24">
            <h2 id="como" className="reveal font-display text-[clamp(2rem,6vw,3.75rem)] leading-tight font-bold">
              Cómo funcionará
            </h2>
            <svg viewBox="0 0 1000 200" className="mt-10 w-full text-accent" role="presentation" aria-hidden="true">
              <path className="draw" d={ROUTE} pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              {[80, 500, 920].map((x) => (
                <circle key={x} cx={x} cy={100} r="16" fill="currentColor" style={{ stroke: "var(--surface)" }} strokeWidth="5" />
              ))}
              <circle className="route-dot" r="11" fill="#B6F23A" stroke="#2F5D12" strokeWidth="3">
                <animateMotion dur="6s" repeatCount="indefinite" path={ROUTE} />
              </circle>
            </svg>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="reveal lift rounded-3xl border border-border bg-card p-6">
                  <span className="flex size-11 items-center justify-center rounded-full bg-forest font-display text-lg font-bold text-cream">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="negocios" className="on-ink scroll-mt-24 bg-forest text-cream">
          <div className="mx-auto max-w-5xl px-5 py-24">
            <h2 id="negocios" className="reveal max-w-3xl font-display text-[clamp(2rem,6vw,3.75rem)] leading-tight font-bold">
              Tú cocinas, Yevo te conecta.
            </h2>
            <p className="reveal mt-6 max-w-xl text-lg">
              Si tienes un negocio de comida en Ciudad Acuña, queremos platicar contigo antes de abrir.
            </p>
            <div className="reveal relative mt-10 inline-block">
              <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-2xl border-2 border-lime" />
              <a href={whatsappLink(site.whatsappMessages.business)} className={`${btnPrimary} relative`}>
                Quiero sumar mi negocio
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="contacto" id="contacto" className="scroll-mt-24">
          <div className="mx-auto max-w-5xl px-5 py-24">
            <h2 id="contacto" className="reveal font-display text-[clamp(2rem,6vw,3.75rem)] leading-tight font-bold">
              Contáctanos
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              <li className="reveal md:col-span-2">
                <a href={whatsappLink(site.whatsappMessages.contact)} className={`${btnForest} w-full text-lg`}>
                  Escríbenos por WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={contactCard}>
                  <Icon>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </Icon>
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.instagram} className={contactCard}>
                  <Icon>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" />
                  </Icon>
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.facebook} className={contactCard}>
                  <Icon>
                    <path d="M14 8h2.5V4.5H14a3.5 3.5 0 0 0-3.5 3.5V10H8v3.5h2.5V21H14v-7.5h2.7l.5-3.5H14V8.5" />
                  </Icon>
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="on-ink bg-ink text-cream">
        <div className="reveal mx-auto flex max-w-5xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <Image src="/brand/yevo/yevo-horizontal-blanco.svg" alt="Yevo" width={118} height={36} unoptimized className="h-8 w-auto" />
            <p className="mt-4 font-display text-3xl font-bold">Pide local. Yevo.</p>
          </div>
          <div>
            <p className="text-sm">Diseñado por</p>
            <Image
              src="/brand/viralabs/ViraLabs_negativo_sobre_oscuro_horizontal.svg"
              alt="VIRALABS"
              width={160}
              height={50}
              unoptimized
              className="mt-2 h-12 w-auto"
            />
          </div>
        </div>
        <p className="reveal mx-auto max-w-5xl px-5 pb-10 text-sm">© {year} Yevo. Ciudad Acuña, Coahuila.</p>
      </footer>
    </>
  );
}
