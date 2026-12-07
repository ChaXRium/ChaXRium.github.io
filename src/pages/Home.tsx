import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroSlides from '../components/HeroSlides'
import { Button, CountUp, Eyebrow, Marquee, Parallax, Reveal, SplitHeading } from '../components/ui'
import { applications, clients, company, features, img, materials, projects, stats } from '../content'

export default function Home() {
  useEffect(() => { document.title = 'Nova Surfaces | Stonext Solid Surfaces, Sri Lanka' }, [])
  return <>
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-bone">
      <HeroSlides />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
        <Eyebrow>{company.brand}</Eyebrow>
        <SplitHeading as="h1" delay={.3} text="Solid surfaces, made to be lived with." className="max-w-6xl text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[.95]" />
        <p className="mt-8 max-w-xl text-lg text-bone/80">Seamless, hygienic, fully customisable surfaces for kitchens, bathrooms, hospitality, healthcare and retail interiors across Sri Lanka and the Middle East.</p>
        <div className="mt-10 flex flex-wrap gap-4"><Button to="/contact" variant="light">Request a quote</Button><Button to="/products" variant="ghost">Explore products</Button></div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[1fr_1.2fr] md:px-10">
      <Reveal><Eyebrow>Who we are</Eyebrow><SplitHeading text={`${company.years} years of working with solid surface.`} className="text-5xl leading-[1.02] md:text-7xl" /></Reveal>
      <Reveal delay={.15}><p className="text-lg leading-relaxed text-mute">{company.name} manufactures and distributes {company.brand} products, supplying {company.markets}. We manufacture and fabricate in-house, from kitchen worktops and vanities to reception counters, bath tubs and airport gondolas, for residential and commercial clients.</p>
        <Link to="/about" className="mt-6 inline-block border-b border-brass pb-1 text-sm font-medium hover:text-brass">About the company</Link></Reveal>
    </section>

    <section className="border-y border-ink/10"><dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-10">{stats.map(([n, l]) => <div key={l}><dt className="text-4xl md:text-5xl" style={{ fontFamily: 'var(--font-serif)' }}><CountUp value={n} /></dt><dd className="mt-1 text-sm text-mute">{l}</dd></div>)}</dl></section>

    <section aria-label="Our clients" className="py-14"><p className="mb-8 text-center text-xs font-medium uppercase tracking-[.28em] text-brass">Trusted by</p>
      <Marquee seconds={35}>{clients.map(c => <span key={c.name} className="flex items-center gap-16 whitespace-nowrap text-3xl text-ink/70 md:text-5xl" style={{ fontFamily: 'var(--font-serif)' }}>{c.logo ? <img src={img(c.logo)} alt={c.name} className="h-12 w-auto" /> : c.name}<span aria-hidden="true" className="text-brass">&bull;</span></span>)}</Marquee></section>

    <section className="bg-stone py-28"><div className="mx-auto max-w-7xl px-6 md:px-10">
      <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6"><div><Eyebrow>Surface collection</Eyebrow><SplitHeading text="Colours & finishes" className="text-5xl md:text-7xl" /></div><Link to="/products" className="border-b border-brass pb-1 text-sm hover:text-brass">View all</Link></Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{materials.slice(0, 4).map((m, i) => <Reveal key={m.code} delay={i * .08}><figure className="group"><div className="aspect-[3/4] overflow-hidden"><img src={img(m.image)} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div><figcaption className="mt-3 text-sm"><span className="text-brass">{m.code}</span> · {m.name}</figcaption></figure></Reveal>)}</div>
    </div></section>

    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10"><Reveal><Eyebrow>Applications</Eyebrow><SplitHeading text="One material, every environment." className="mb-14 max-w-3xl text-5xl md:text-7xl" /></Reveal>
      <div className="grid gap-6 md:grid-cols-12">{applications.slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * .1} className={i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5 md:mt-24' : 'md:col-span-7 md:col-start-4'}>
        <Link to="/applications" className="group block"><Parallax src={img(a.image)} alt={a.title} className={i === 1 ? 'aspect-[4/5]' : 'aspect-[16/10]'} /><h3 className="mt-5 text-2xl">{a.title}</h3><p className="text-mute">{a.text}</p></Link></Reveal>)}</div></section>

    <section aria-hidden="true" className="overflow-hidden py-10"><Marquee reverse seconds={55}>{['Kitchens', 'Bathrooms', 'Hospitality', 'Healthcare', 'Retail', 'Airports'].map(t => <span key={t} className="stroke whitespace-nowrap text-[clamp(3.5rem,11vw,10rem)] leading-none text-ink/80" style={{ fontFamily: 'var(--font-serif)' }}>{t} <span className="text-brass">/</span></span>)}</Marquee></section>

    <section className="bg-ink py-28 text-bone"><div className="mx-auto max-w-7xl px-6 md:px-10"><Reveal><Eyebrow>Why Nova Surfaces</Eyebrow><SplitHeading text="Built for commercial use." className="mb-14 max-w-3xl text-5xl md:text-7xl" /></Reveal>
      <dl className="grid gap-x-12 gap-y-10 md:grid-cols-3">{features.map(([t, d], i) => <Reveal key={t} delay={i * .06}><div className="border-t border-bone/20 pt-5"><dt className="text-xl" style={{ fontFamily: 'var(--font-serif)' }}>{t}</dt><dd className="mt-2 text-sm leading-relaxed text-bone/65">{d}</dd></div></Reveal>)}</dl></div></section>

    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10"><Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6"><div><Eyebrow>Selected work</Eyebrow><SplitHeading text="Installations" className="text-5xl md:text-7xl" /></div><Link to="/projects" className="border-b border-brass pb-1 text-sm hover:text-brass">All projects</Link></Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[projects[0], projects[1], projects[7], projects[11]].map((p, i) => <Reveal key={p.id} delay={i * .08}><Link to="/projects" className="group block"><div className="aspect-[3/4] overflow-hidden"><img src={img(p.image)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div><p className="mt-3 text-sm">{p.title}</p></Link></Reveal>)}</div></section>

    <section className="bg-brass py-24 text-bone"><Reveal className="mx-auto max-w-4xl px-6 text-center"><SplitHeading text="Planning a project?" className="text-5xl md:text-8xl" /><p className="mx-auto mt-6 max-w-xl text-bone/90">Tell us about the space, the material and the timeline. We&apos;ll come back to you with a quotation.</p><div className="mt-10 flex justify-center"><Button to="/contact" variant="dark">Request a quote</Button></div></Reveal></section>
  </>
}
