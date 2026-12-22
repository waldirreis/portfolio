import Image from "next/image";
import { perfil } from "@/content/perfil";
import CorteDashboard from "@/components/dashboard/CorteDashboard";

const p = perfil;

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:py-24">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink">{s}</li>
      ))}
    </ul>
  );
}

export function Nav() {
  const links = [
    ["#power-up", "Power UP"],
    ["#bi", "Dashboard"],
    ["#automacao", "Automação"],
    ["#software", "Software"],
    ["#trajetoria", "Sobre mim"],
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#topo" className="font-display text-lg font-semibold">Waldir Reis</a>
        <div className="hidden gap-6 text-sm text-muted md:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="hover:text-ink">{l}</a>)}
        </div>
        <a href="#contato" className="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-bg hover:brightness-110">Falar comigo</a>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:pt-20 md:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="text-muted">{p.nome} · {p.local}</p>
          <h1 className="mt-4 font-display text-[2.4rem] font-bold leading-[1.04] tracking-tight sm:text-6xl">
            {p.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{p.heroTexto}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#bi" className="rounded-xl bg-accent px-5 py-3 font-semibold text-bg hover:brightness-110">Ver projetos de BI</a>
            <a href="#contato" className="rounded-xl border border-accent px-5 py-3 font-semibold text-accent hover:bg-accent hover:text-bg">Falar comigo</a>
            <a href={p.contato.curriculo} className="rounded-xl border border-line px-5 py-3 font-semibold hover:border-accent">Baixar currículo</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line">
            <Image src="/img/perfil.png" alt={`Foto de ${p.nome}`} fill priority sizes="(max-width: 768px) 90vw, 380px" className="object-cover" />
          </div>
          <svg viewBox="0 0 300 60" className="absolute -bottom-6 -left-6 w-[85%]" aria-hidden>
            <polyline className="energy-line" points="0,50 40,48 70,40 100,44 130,30 160,34 190,18 220,22 250,8 300,4"
              fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export function PowerUp() {
  const u = p.powerup;
  return (
    <Section id="power-up" title={u.titulo} intro={u.intro}>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <figure className="self-start overflow-hidden rounded-2xl border border-line">
          <Image src={u.fotos[0].src} alt={u.fotos[0].alt} width={1280} height={721} sizes="(max-width: 1024px) 100vw, 640px" className="h-auto w-full" />
        </figure>
        <div className="flex flex-col gap-4">
          {u.texto.map((t) => <p key={t} className="text-muted leading-relaxed">{t}</p>)}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="font-display text-lg font-semibold">Resultados do projeto</h3>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {u.numeros.map((n) => (
              <div key={n.valor} className="flex flex-col-reverse justify-end rounded-xl border border-line bg-surface p-4">
                <dt className="mt-1 text-sm text-muted leading-snug">{n.label}</dt>
                <dd className="font-display text-3xl font-semibold text-accent">{n.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Evolução do ROI por ação de cobrança</h3>
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 font-normal">Ação</th>
                <th className="py-2 text-right font-normal">Ganho de ROI</th>
              </tr>
            </thead>
            <tbody>
              {u.porAcao.map((a) => (
                <tr key={a.acao} className="border-b border-line/60">
                  <td className="py-2">
                    <div>{a.acao}</div>
                    <div className="mt-1 h-1.5 rounded-full bg-surface-2" aria-hidden>
                      <div className="h-1.5 rounded-full bg-accent" style={{ width: `${(parseFloat(a.pp.replace(",", ".")) / 12.02) * 100}%` }} />
                    </div>
                  </td>
                  <td className="py-2 pl-4 text-right align-top tabular-nums">{a.pp} p.p.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {u.fotos.slice(1).map((f) => (
          <figure key={f.src} className="overflow-hidden rounded-2xl border border-line">
            <Image src={f.src} alt={f.alt} width={800} height={600} sizes="(max-width: 640px) 100vw, 560px" className="h-auto w-full" />
          </figure>
        ))}
      </div>
      <p className="mt-3 text-sm italic text-muted">{u.legendaFotos}</p>
    </Section>
  );
}

export function CaseBI() {
  const c = p.caseBI;
  return (
    <Section id="bi" title={c.titulo} intro={c.intro}>
      <div className="max-w-3xl space-y-4 text-muted leading-relaxed">
        {c.contexto.map((t) => <p key={t}>{t}</p>)}
      </div>
      <div className="mt-10 grid items-start gap-10 md:grid-cols-2">
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">O problema</h3>
          {c.problema.map((t) => <p key={t} className="mt-2 text-muted leading-relaxed">{t}</p>)}
        </div>
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">A solução</h3>
          <p className="mt-2 text-muted leading-relaxed">{c.solucao}</p>
          <ul className="mt-3 space-y-2 leading-relaxed">
            {c.recursos.map(([t, d]) => (
              <li key={t} className="text-muted"><span className="font-medium text-ink">{t}:</span> {d}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-10"><CorteDashboard /></div>
      <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h3 className="font-display text-lg font-semibold">Impacto na gestão</h3>
        <p className="mt-2 max-w-3xl text-muted leading-relaxed">{c.impacto}</p>
        <p className="mt-4 text-sm"><span className="text-muted">Tecnologias:</span> {c.stack.join(" · ")}</p>
      </div>
    </Section>
  );
}

function Lista({ titulo, itens, cols }: { titulo: string; itens: string[]; cols?: boolean }) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold">{titulo}</h3>
      <ul className={`mt-3 gap-x-10 gap-y-2 text-muted leading-relaxed ${cols ? "grid md:grid-cols-2" : "grid"}`}>
        {itens.map((d) => <li key={d} className="flex gap-2"><span className="text-accent" aria-hidden>✓</span><span>{d}</span></li>)}
      </ul>
    </div>
  );
}

export function CaseTCD() {
  const c = p.caseTCD;
  const [pagina, ...detalhes] = c.imagens;
  return (
    <Section id="automacao" title={c.titulo} intro={c.intro}>
      <p className="max-w-3xl text-muted leading-relaxed">{c.contexto}</p>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {c.numeros.map((n) => (
          <div key={n.valor} className="flex flex-col-reverse justify-end rounded-xl border border-line bg-surface p-4">
            <dt className="mt-1 text-sm text-muted leading-snug">{n.label}</dt>
            <dd className="font-display text-3xl font-semibold text-accent">{n.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid items-start gap-10 md:grid-cols-2">
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">O problema</h3>
          {c.problema.map((t) => <p key={t} className="mt-2 text-muted leading-relaxed">{t}</p>)}
        </div>
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">A solução</h3>
          <p className="mt-2 text-muted leading-relaxed">{c.solucao}</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed marker:text-accent">
            {c.etapas.map(([t, d]) => (
              <li key={t} className="text-muted"><span className="font-medium text-ink">{t}:</span> {d}</li>
            ))}
          </ol>
        </div>
      </div>

      <h3 className="mt-12 font-display text-lg font-semibold">Como a leitura funciona</h3>
      <div className="mt-4 grid items-start gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
          <Image src={pagina.src} alt={pagina.alt} width={pagina.w} height={pagina.h} sizes="(max-width: 768px) 100vw, 440px" className="h-auto w-full" />
          <figcaption className="p-3 text-sm text-muted">{pagina.legenda}</figcaption>
        </figure>
        <div className="grid gap-4">
          {detalhes.map((i) => (
            <figure key={i.src} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <Image src={i.src} alt={i.alt} width={i.w} height={i.h} sizes="(max-width: 768px) 100vw, 660px" className="h-auto w-full" />
              <figcaption className="p-3 text-sm text-muted">{i.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm italic text-muted">{c.legendaImagens}</p>

      <div className="mt-12">
        <Lista titulo="Validação e confiabilidade" itens={c.validacao} cols />
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-surface p-6">
        <h3 className="font-display text-lg font-semibold">Resultado para o negócio</h3>
        <p className="mt-2 max-w-3xl text-muted leading-relaxed">{c.economia}</p>
        <p className="mt-1 text-sm italic text-muted">{c.economiaNota}</p>
        <p className="mt-4 text-sm"><span className="text-muted">Tecnologias:</span> {c.stack.join(" · ")}</p>
      </div>
    </Section>
  );
}

export function CaseERP() {
  const c = p.caseERP;
  return (
    <Section id="software" title={c.titulo} intro={c.subtitulo}>
      <div className="inline-flex items-center gap-4 rounded-2xl border border-line bg-surface px-6 py-5">
        <span className="font-display text-5xl font-semibold text-accent">{c.numeros[0].valor}</span>
        <span className="max-w-xs text-muted">{c.numeros[0].label}</span>
      </div>

      <div className="mt-12 grid items-start gap-10 md:grid-cols-2">
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">O problema</h3>
          <p className="mt-2 text-muted leading-relaxed">{c.problema}</p>
        </div>
        <div className="border-l-2 border-accent pl-4">
          <h3 className="font-display text-lg font-semibold">A solução</h3>
          <p className="mt-2 text-muted leading-relaxed">{c.solucao}</p>
          <ul className="mt-3 space-y-2 leading-relaxed">
            {c.solucaoItens.map(([t, d]) => (
              <li key={t} className="text-muted"><span className="font-medium text-ink">{t}:</span> {d}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {c.imagens.map((i) => (
          <figure key={i.src} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Image src={i.src} alt={i.alt} width={1440} height={900} sizes="(max-width: 768px) 100vw, 380px" className="h-auto w-full" />
          </figure>
        ))}
      </div>

      <div className="mt-12">
        <Lista titulo="Arquitetura e segurança" itens={c.seguranca} cols />
      </div>

      <blockquote className="mt-12 rounded-2xl border border-line bg-surface p-6">
        <p className="text-sm text-accent">O diferencial do projeto</p>
        <p className="mt-2 font-display text-xl leading-snug sm:text-2xl">{c.diferencial}</p>
      </blockquote>

      <div className="mt-6"><Tags items={c.stack} /></div>
    </Section>
  );
}

export function Trajetoria() {
  return (
    <Section id="trajetoria" title="Sobre mim">
      <div className="mb-16 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
        {p.resumo.slice(1).map((t) => <p key={t}>{t}</p>)}
      </div>
      <h3 className="mb-8 font-display text-2xl font-semibold">Trajetória</h3>
      <ol className="relative space-y-10 border-l border-line pl-6">
        {p.trajetoria.map((t) => (
          <li key={t.periodo} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" aria-hidden />
            <p className="text-sm text-accent">{t.periodo}</p>
            <h3 className="font-display text-xl font-semibold">{t.cargo}</h3>
            <p className="text-sm text-muted">{t.empresa}</p>
            <ul className="mt-2 max-w-3xl list-disc space-y-1 pl-5 text-muted">
              {t.descricao.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-semibold">Formação</h3>
          <ul className="mt-4 space-y-3">
            {p.formacao.map((f) => (
              <li key={f.curso}>
                <div className="font-medium">{f.curso}</div>
                <div className="text-sm text-muted">{[f.instituicao, f.periodo].filter(Boolean).join(", ")}</div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{p.idiomas}</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold">Competências</h3>
          <div className="mt-4 space-y-5">
            {p.competencias.map((c) => (
              <div key={c.grupo}>
                <p className="mb-2 text-sm text-muted">{c.grupo}</p>
                <Tags items={c.itens} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Contato() {
  const c = p.contato;
  const itens = [
    ["E-mail", c.email, `mailto:${c.email}`],
    ["WhatsApp", c.telefone, c.whatsapp],
    ["LinkedIn", "in/waldirfigueiredo", c.linkedin],
    ["GitHub", "waldirreis", c.github],
  ];
  return (
    <section id="contato" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Vamos conversar?</h2>
        <p className="mt-3 max-w-xl text-muted">Estou aberto a oportunidades em BI, Analytics e Engenharia de Dados, onde posso unir visão de negócio, dados e tecnologia para gerar resultados. Escolha o canal que preferir.</p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {itens.map(([l, v, h]) => (
            <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="rounded-2xl border border-line bg-bg p-5 hover:border-accent">
              <div className="text-sm text-muted">{l}</div>
              <div className="mt-1 break-all font-medium">{v}</div>
            </a>
          ))}
        </div>
        <a href={c.curriculo} className="mt-8 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-bg hover:brightness-110">Baixar currículo (PDF)</a>
        <p className="mt-16 text-xs text-muted">© 2026 {p.nome}. Site feito por mim em Next.js; código no GitHub.</p>
      </div>
    </section>
  );
}
