import { createFileRoute } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import buzziniLogo from "@/assets/logo_buzzini.svg";
import heroRio1600 from "@/assets/maratona-rio-hero-1600.webp";
import heroRio960 from "@/assets/maratona-rio-hero-960.webp";
import officialRio1 from "@/assets/maratona-rio-oficial-1.webp";
import officialRio2 from "@/assets/maratona-rio-oficial-2.webp";
import officialRio3 from "@/assets/maratona-rio-oficial-3.webp";
import orlaRioPhoto from "@/assets/maratona-rio-orla.webp";
import { sendGTMEvent } from "@/lib/gtm";

const whatsappNumber = "5517988026622";

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const defaultWhatsappLink = buildWhatsAppLink(
  "Olá! Tenho interesse na campanha Maratona do Rio da Buzzini Sports (planos a partir de R$ 114,90/mês, de Janeiro até Maio). Pode me orientar sobre a contratação?",
);

interface RioPlan {
  id: string;
  tag: string;
  title: string;
  price: string;
  period: string;
  requirement: string | null;
  highlights: string[];
  description: string;
  whatsappMessage: string;
  featured?: boolean;
}

const rioPlans: RioPlan[] = [
  {
    id: "maratona",
    tag: "42 km",
    title: "Plano Maratona",
    price: "R$ 249,90",
    period: "Início em Janeiro até Maio",
    requirement: "Já correr por pelo menos 3 anos",
    highlights: [
      "4-5 treinos por semana",
      "1 recovery por semana (4 no mês)",
      "1 camiseta regata Buzzini",
    ],
    description:
      "Para quem quer encarar os 42 km com segurança, estratégia de ritmo e recuperação em dia — do primeiro longão à chegada no Aterro.",
    whatsappMessage:
      "Olá! Tenho interesse na campanha Maratona do Rio da Buzzini Sports: Plano Maratona (Janeiro até Maio) por R$ 249,90/mês. Já corro há pelo menos 3 anos e gostaria de iniciar minha preparação.",
  },
  {
    id: "meia-maratona",
    tag: "21 km",
    title: "Plano Meia Maratona",
    price: "R$ 199,90",
    period: "Início em Janeiro até Maio",
    requirement: "Já correr por pelo menos 2 anos",
    highlights: ["3-4 treinos por semana", "Plano de fortalecimento para corredores"],
    description:
      "Evolua pace e resistência nos 21 km com treinos específicos e fortalecimento muscular pensado para sustentar o ritmo até o fim.",
    whatsappMessage:
      "Olá! Tenho interesse na campanha Maratona do Rio da Buzzini Sports: Plano Meia Maratona (Janeiro até Maio) por R$ 199,90/mês. Já corro há pelo menos 2 anos e gostaria de iniciar minha preparação.",
    featured: true,
  },
  {
    id: "5k-10k",
    tag: "5 km e 10 km",
    title: "Plano 5K e 10K",
    price: "R$ 114,90",
    period: "Início em Janeiro até Maio",
    requirement: null,
    highlights: ["3 treinos por semana"],
    description:
      "Viva a energia da Maratona do Rio nos 5 km ou 10 km ganhando fôlego, constância e confiança a cada semana de treino.",
    whatsappMessage:
      "Olá! Tenho interesse na campanha Maratona do Rio da Buzzini Sports: Plano 5K e 10K (Janeiro até Maio) por R$ 114,90/mês. Gostaria de iniciar minha preparação.",
  },
];

export const Route = createFileRoute("/maratona-do-rio")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Maratona do Rio Buzzini Sports | Planos a partir de R$ 114,90/mês" },
      {
        name: "description",
        content:
          "Campanha Maratona do Rio Buzzini Sports a partir de R$ 114,90/mês. Planos 5K e 10K, Meia Maratona e Maratona com início em janeiro até maio.",
      },
      {
        property: "og:title",
        content: "Maratona do Rio Buzzini Sports | Planos a partir de R$ 114,90/mês",
      },
      {
        property: "og:description",
        content:
          "Prepare-se para a Maratona do Rio com a Buzzini Sports. Planos de Janeiro até Maio para 5K e 10K (R$ 114,90/mês), Meia Maratona (R$ 199,90/mês) e Maratona (R$ 249,90/mês).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://buzzinisports.lovable.app/maratona-do-rio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://buzzinisports.lovable.app/maratona-do-rio" }],
  }),
  component: MaratonaDoRioPage,
});

function MaratonaDoRioPage() {
  const trackWhatsAppClick = (placement: string, planName = "Maratona do Rio") => {
    sendGTMEvent("whatsapp_click", {
      campaign: "maratona_do_rio",
      source: "maratona_do_rio",
      plan_name: planName,
      placement,
      method: "whatsapp",
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#090a0b] text-[#f5f2ec]">
      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <img
            src={buzziniLogo}
            alt="Buzzini Sports"
            className="h-9 w-auto sm:h-11"
            width="137"
            height="44"
          />
          <span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-xs">
            <span className="size-2 rounded-full bg-[#f36b2b]" aria-hidden="true" />
            Maratona do Rio
          </span>
        </div>
      </header>

      <main>
        <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden">
          <picture className="absolute inset-0 -z-20">
            <source
              type="image/webp"
              srcSet={`${heroRio960} 960w, ${heroRio1600} 1600w`}
              sizes="100vw"
            />
            <img
              src={heroRio1600}
              sizes="100vw"
              width="1600"
              height="900"
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full min-h-[calc(100svh-5rem)] w-full object-cover object-center"
            />
          </picture>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,9,10,0.96)_0%,rgba(8,9,10,0.82)_46%,rgba(8,9,10,0.28)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#090a0b_0%,transparent_40%)]" />
          <div className="absolute -right-24 top-20 -z-10 size-80 rounded-full bg-[#f36b2b]/15 blur-[100px]" />

          <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="w-full max-w-3xl">
              <p className="flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#ff8954] sm:text-xs">
                <span className="h-px w-8 bg-[#ff8954]" aria-hidden="true" />
                Rumo à Maratona do Rio · Janeiro a Maio
              </p>
              <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3.1rem,11vw,7.4rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-white">
                Maratona
                <br />
                do Rio<span className="text-[#f36b2b]">.</span>
              </h1>
              <p className="mt-6 max-w-xl font-display text-xl font-medium leading-snug text-white/90 sm:mt-8 sm:text-2xl">
                Você se inscreveu para a Maratona do Rio, e agora? Venha treinar com a Buzzini.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
                Cinco meses de treino inteligente para você cruzar o Aterro do Flamengo no seu
                melhor ritmo — com planilha personalizada no app Runy e contato direto com
                treinador.
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-3 sm:mt-10 sm:gap-x-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff8954]">
                    Planos a partir de
                  </p>
                  <p className="mt-1 font-display text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl">
                    R$ 114,90
                    <span className="ml-2 text-lg font-medium text-white/60 sm:text-xl">/mês</span>
                  </p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white/65">
                <Calendar className="size-3.5 text-[#ff8954]" aria-hidden="true" />
                Ciclo de preparação: Janeiro até Maio
              </p>

              <div className="mt-8 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#planos"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#f36b2b] px-7 py-4 text-sm font-bold text-[#17100d] shadow-[0_12px_50px_rgba(243,107,43,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff8954] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#090a0b] sm:w-auto sm:min-w-64"
                >
                  Escolher meu plano
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={defaultWhatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackWhatsAppClick("hero")}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-[#ff8954] hover:bg-white/5 hover:text-white motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8954] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090a0b] sm:w-auto"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Falar pelo WhatsApp
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <a
            href="#planos"
            aria-label="Ver planos da campanha Maratona do Rio"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8954] sm:flex"
          >
            Ver planos disponíveis
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </section>

        <section
          id="planos"
          aria-labelledby="planos-title"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff8954] sm:text-xs">
                Ciclo Janeiro — Maio
              </p>
              <h2
                id="planos-title"
                className="mt-4 max-w-[16ch] font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl"
              >
                Qual é o seu desafio no Rio?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
              Escolha a distância ideal para o seu momento. Todos os planos começam em janeiro e
              seguem até maio, a partir de{" "}
              <strong className="font-semibold text-white">R$ 114,90/mês</strong>.
            </p>
          </div>

          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-xl border border-[#f36b2b]/40 bg-[#f36b2b]/10 px-4 py-3.5 text-sm text-white/90 sm:items-center sm:px-5"
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0 text-[#ff8954] sm:mt-0"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-semibold text-white">Importante:</strong> não possuímos nem
              garantimos inscrições para a prova. Os planos contemplam exclusivamente a preparação
              para você correr na Maratona do Rio.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {rioPlans.map((plan) => (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                  plan.featured
                    ? "border-[#f36b2b]/60 bg-[#141210] shadow-[0_20px_60px_rgba(243,107,43,0.12)]"
                    : "border-white/15 bg-[#111213]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff8954]">
                      {plan.tag}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                      Jan – Mai
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    {plan.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/65">{plan.description}</p>

                  <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar
                        className="mt-0.5 size-4 shrink-0 text-[#ff8954]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                          Período
                        </dt>
                        <dd className="font-medium text-white/90">{plan.period}</dd>
                      </div>
                    </div>

                    {plan.requirement && (
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          className="mt-0.5 size-4 shrink-0 text-[#ff8954]"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                            Requisito
                          </dt>
                          <dd className="font-medium text-white/90">{plan.requirement}</dd>
                        </div>
                      </div>
                    )}
                  </dl>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/85">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-[#ff8954]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                      Valor mensal
                    </span>
                    <p className="font-display text-2xl font-semibold tracking-tight text-white">
                      {plan.price}
                      <span className="ml-1 text-xs font-normal text-white/60">/mês</span>
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(plan.whatsappMessage)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackWhatsAppClick("plan_card", plan.title)}
                    className={`mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
                      plan.featured
                        ? "bg-[#f36b2b] text-[#17100d] hover:bg-[#ff8954] focus-visible:ring-white focus-visible:ring-offset-[#141210]"
                        : "border border-[#f36b2b]/70 text-white hover:border-[#ff8954] hover:bg-[#f36b2b]/10 focus-visible:ring-[#ff8954] focus-visible:ring-offset-[#111213]"
                    }`}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Quero o {plan.title}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="sobre-a-assessoria"
          className="border-t border-white/10 bg-[#0d0e10] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src={orlaRioPhoto}
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
                alt="Corredores treinando ao nascer do sol na orla do Rio de Janeiro com o Morro Dois Irmãos ao fundo"
                className="aspect-video w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(9,10,11,0.88)_100%)]" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/85 sm:bottom-5 sm:left-6">
                <MapPin className="size-4 shrink-0 text-[#ff8954]" aria-hidden="true" />
                Rio de Janeiro · Preparação Buzzini Sports
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff8954] sm:text-xs">
                Metodologia Buzzini
              </p>
              <h2 className="mt-4 max-w-[15ch] font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Você não corre o Rio no improviso.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
                Cada semana de janeiro a maio tem um propósito: volume progressivo, treinos
                adaptados à sua rotina, contato direto com treinador e suporte da Buzzini no dia da
                prova.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {[
                  "Planilha personalizada no app Runy",
                  "Contato direto com treinador",
                  "Ajustes conforme sua rotina",
                  "Estrutura Buzzini no dia da prova",
                ].map((benefit, index) => (
                  <div
                    key={benefit}
                    className="flex min-h-20 items-center gap-4 border-t border-white/15 py-4 sm:min-h-24 sm:px-2"
                  >
                    <span className="font-mono text-xs text-[#ff8954]">0{index + 1}</span>
                    <p className="text-sm font-medium text-white/85">{benefit}</p>
                    <Check className="ml-auto size-4 shrink-0 text-[#ff8954]" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="galeria-rio-title"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff8954] sm:text-xs">
                Clima de prova
              </p>
              <h2
                id="galeria-rio-title"
                className="mt-3 max-w-[18ch] font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
              >
                A energia oficial da Maratona do Rio.
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
              Registros recentes · Maratona do Rio
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                src: officialRio1,
                alt: "Multidão de corredores concentrada no pórtico de largada da Maratona do Rio",
                caption: "Largada oficial no Rio",
              },
              {
                src: officialRio2,
                alt: "Corredora celebrando com os braços erguidos ao cruzar o pórtico de chegada dos 42K da Maratona do Rio",
                caption: "Emoção na chegada dos 42K",
              },
              {
                src: officialRio3,
                alt: "Atleta cruzando a faixa de chegada da Maratona do Rio no Aterro do Flamengo",
                caption: "Linha de chegada no Aterro",
              },
            ].map((photo) => (
              <figure
                key={photo.caption}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111213]"
              >
                <img
                  src={photo.src}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  alt={photo.alt}
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(9,10,11,0.88)_100%)]" />
                <figcaption className="absolute bottom-3.5 left-4 right-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#111213]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1fr_auto] lg:px-12">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff8954] sm:text-xs">
                Temporada Maratona do Rio · Jan – Mai
              </p>
              <h2 className="mt-3 max-w-[22ch] font-display text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
                Cinco meses de preparação estruturada a partir de R$ 114,90/mês.
              </h2>
              <p className="mt-3 text-sm text-white/60">
                Vagas abertas para 5K e 10K, Meia Maratona (21K) e Maratona (42K).
              </p>
            </div>
            <a
              href={defaultWhatsappLink}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick("offer")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#f36b2b]/70 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#ff8954] hover:bg-[#f36b2b]/10 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8954] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111213]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Falar sobre a campanha
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-24"
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff8954] sm:text-xs">
              Antes de começar
            </p>
            <h2
              id="faq-title"
              className="mt-3 max-w-[12ch] font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
            >
              Dúvidas sobre a campanha?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              Informações sobre o ciclo de janeiro a maio, requisitos de cada distância e o valor
              mensal.
            </p>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>A inscrição para a Maratona do Rio está incluída?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                Não. A Buzzini Sports não possui nem garante inscrições para a prova. Os planos
                oferecem exclusivamente a preparação física e o acompanhamento de treino para você
                correr a distância escolhida.
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>Qual é o período dos treinos?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                Todos os planos da campanha Maratona do Rio têm início em janeiro e seguem até maio,
                cobrindo o ciclo completo até a prova.
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>Quais são os requisitos para cada plano?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                Para o Plano Maratona é necessário já correr por pelo menos 3 anos. Para o Plano
                Meia Maratona é necessário já correr por pelo menos 2 anos. O Plano 5K e 10K não
                exige tempo mínimo prévio de corrida.
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>O que está incluído na assessoria?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                A assessoria inclui planilha personalizada, contato com treinador, acesso ao app
                Runy e estrutura Buzzini no dia da prova.
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>O que posso fazer pelo app Runy?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                Pelo app Runy você acompanha suas planilhas semanais, registra seus treinos e pode
                sincronizar com seu relógio GPS.
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>Qual é o valor mensal de cada plano?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                No ciclo de janeiro até maio, o Plano 5K e 10K custa R$ 114,90/mês (3
                treinos/semana), o Plano Meia Maratona custa R$ 199,90/mês (3-4 treinos/semana +
                plano de fortalecimento) e o Plano Maratona custa R$ 249,90/mês (4-5 treinos/semana
                + 1 recovery por semana/4 no mês + 1 camiseta regata Buzzini).
              </p>
            </details>

            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff8954] sm:text-base [&::-webkit-details-marker]:hidden">
                <span>Como faço para começar?</span>
                <ChevronDown
                  className="size-5 shrink-0 text-[#ff8954] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-white/65">
                Escolha o seu plano acima ou fale com a equipe Buzzini pelo WhatsApp para receber
                orientação sobre a contratação.{" "}
                <a
                  href={defaultWhatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackWhatsAppClick("faq")}
                  className="font-semibold text-[#ff8954] underline decoration-[#ff8954]/50 underline-offset-4 transition-colors hover:text-white motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8954]"
                >
                  Chamar no WhatsApp
                </a>
                .
              </p>
            </details>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#111213]">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 sm:py-12 md:flex-row md:items-center md:justify-between lg:px-12">
            <div>
              <h2 className="font-display text-xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-2xl">
                Pronto para correr no Rio com a Buzzini?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Fale com nossa equipe e garanta sua vaga no ciclo de janeiro até maio.
              </p>
            </div>
            <a
              href={defaultWhatsappLink}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick("post_faq")}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#f36b2b]/70 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#ff8954] hover:bg-[#f36b2b]/10 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8954] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111213] md:w-auto"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chamar no WhatsApp
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>Buzzini Sports · Assessoria de corrida</span>
        <span>
          Campanha Maratona do Rio · Planos a partir de R$ 114,90/mês · Preparação esportiva (não
          inclui inscrição na prova).
        </span>
      </footer>
    </div>
  );
}
