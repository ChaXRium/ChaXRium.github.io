import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X, Phone, MapPin, Mail, Loader2 } from 'lucide-react'
import { Button, Eyebrow, PageTitle, Parallax, Placeholder, Reveal } from '../components/ui'
import { applications, capabilities, company, features, img, materials, productRange, projects, sectors, specs } from '../content'

export function Products() {
  return <><PageTitle kicker="Stonext Solid Surfaces" title="Products" lead="Solid surface sheet in a range of colours and finishes, fabricated to your drawings: worktops, basins, counters, tables and display units." />
    <section className="mx-auto max-w-7xl px-6 pb-8 md:px-10"><div className="grid gap-10 md:grid-cols-2"><div><h2 className="mb-4 text-2xl">Product range</h2><ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-mute">{productRange.map(p => <li key={p}>{p}</li>)}</ul></div>
      <div><h2 className="mb-4 text-2xl">Stonext sheet</h2><dl className="text-sm">{specs.map(([k, v]) => <div key={k} className="flex justify-between border-b border-ink/10 py-2"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
      <Placeholder>Colour names and codes below are placeholders and the textures are illustrative. Replace them in <code>src/content.ts</code> with the real Stonext colour palette (photos are on the old site's Features &amp; Colours page).</Placeholder></section>
    <section className="mx-auto grid max-w-7xl gap-x-5 gap-y-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-3 md:px-10 lg:grid-cols-4">
      {materials.map((m, i) => <Reveal key={m.code} delay={(i % 4) * .06}><figure className="group"><div className="aspect-[4/5] overflow-hidden"><img src={img(m.image)} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
        <figcaption className="mt-3 flex justify-between text-sm"><span>{m.name}</span><span className="text-brass">{m.code}</span></figcaption></figure></Reveal>)}</section>
    <section className="bg-stone py-24"><div className="mx-auto max-w-7xl px-6 md:px-10"><h2 className="mb-12 text-4xl">Material properties</h2><dl className="grid gap-8 md:grid-cols-3">{features.map(([t, d]) => <div key={t} className="border-t border-ink/20 pt-4"><dt className="text-xl" style={{ fontFamily: 'var(--font-serif)' }}>{t}</dt><dd className="mt-2 text-sm text-mute">{d}</dd></div>)}</dl>
      <div className="mt-16"><Button to="/contact">Enquire about a material</Button></div></div></section></>
}

export function Applications() {
  return <><PageTitle kicker="Where it works" title="Applications" lead="From a family kitchen to a hospital corridor, solid surface adapts to the space it's built for." />
    <div className="mx-auto max-w-7xl space-y-28 px-6 pb-28 md:px-10">{applications.map((a, i) => <Reveal key={a.slug}><article id={a.slug} className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? '' : ''}`}>
      <Parallax src={img(a.image)} alt={`${a.title} application`} className={`aspect-[4/3] md:col-span-7 ${i % 2 ? 'md:order-2' : ''}`} />
      <div className={`md:col-span-4 ${i % 2 ? 'md:col-start-2' : 'md:col-start-9'}`}><Eyebrow>0{i + 1}</Eyebrow><h2 className="text-4xl">{a.title}</h2><p className="mt-4 text-mute">{a.text}</p><Link to="/contact" className="mt-6 inline-block border-b border-brass pb-1 text-sm hover:text-brass">Enquire about {a.title.toLowerCase()}</Link></div></article></Reveal>)}
      <section><h2 className="mb-8 text-3xl">Where Stonext is used</h2><dl className="grid gap-8 md:grid-cols-3">{sectors.map(([t, d]) => <div key={t} className="border-t border-ink/20 pt-4"><dt className="text-xl" style={{ fontFamily: 'var(--font-serif)' }}>{t}</dt><dd className="mt-2 text-sm text-mute">{d}</dd></div>)}</dl></section>
      <Placeholder>Application images are illustrative visuals. Replace them with photographs of real Nova installations where available.</Placeholder></div></>
}

export function Projects() {
  const cats = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  const [cat, setCat] = useState('All'); const [open, setOpen] = useState<number | null>(null)
  const list = projects.filter(p => cat === 'All' || p.category === cat)
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') setOpen(o => o === null ? o : (o + 1) % list.length); if (e.key === 'ArrowLeft') setOpen(o => o === null ? o : (o - 1 + list.length) % list.length) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [open, list.length])
  const cur = open !== null ? list[open] : null
  return <><PageTitle kicker="Portfolio" title="Projects" lead="A selection of installations in solid surface." />
    <div className="mx-auto max-w-7xl px-6 md:px-10"><div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">{cats.map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`px-5 py-2 text-sm transition-colors ${cat === c ? 'bg-ink text-bone' : 'bg-stone hover:bg-brass hover:text-bone'}`}>{c}</button>)}</div>
      <div className="columns-2 gap-4 md:columns-3">{list.map((p, i) => <button key={p.id} onClick={() => setOpen(i)} className="group relative mb-4 block w-full overflow-hidden text-left" aria-label={`Open ${p.title}`}>
        <img src={img(p.image)} alt={p.title} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm text-bone opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{p.title} · {p.category}</span></button>)}</div>
      <div className="pb-24"><Placeholder>Captions describe only what is visible in each photo. Add project names, clients, locations and years in <code>src/content.ts</code>.</Placeholder></div></div>
    {cur && <div data-lenis-prevent role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
      <button className="absolute right-5 top-5 text-bone" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
      <button className="absolute left-3 text-bone md:left-8" aria-label="Previous" onClick={e => { e.stopPropagation(); setOpen((open! - 1 + list.length) % list.length) }}><ChevronLeft size={36} /></button>
      <figure onClick={e => e.stopPropagation()} className="max-h-full"><img src={img(cur.image)} alt={cur.title} className="max-h-[80vh] max-w-full object-contain" /><figcaption className="mt-3 text-center text-sm text-bone/80">{cur.title} · {cur.category}</figcaption></figure>
      <button className="absolute right-3 text-bone md:right-8" aria-label="Next" onClick={e => { e.stopPropagation(); setOpen((open! + 1) % list.length) }}><ChevronRight size={36} /></button></div>}</>
}

export function About() {
  return <><PageTitle kicker="Our philosophy" title="About Nova Surfaces" lead="A manufacturing and fabricating company specialising in Stonext solid surface, with more than 15 years of experience in the Middle East and Sri Lanka." />
    <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 md:grid-cols-2 md:px-10"><Parallax src={img('app-kitchen')} alt="Solid surface kitchen" className="aspect-[4/5]" />
      <div className="space-y-6 self-center text-lg leading-relaxed text-mute"><p>We offer custom-made solid surface products made with our own equipment and designed by our in-house team, for residential and commercial projects including hospitals, schools, banks, airports, restaurants and hotels.</p>
        <p>Stonext solid surface is a man-made, non-porous material of natural minerals and resins. It can be moulded into seamless forms, repaired when damaged, and made in many colours, textures and patterns.</p>
        <p>Every counter top comes with professional installation and a warranty of up to 10 years.</p></div></div>
    <section className="bg-stone py-24"><div className="mx-auto max-w-7xl px-6 md:px-10"><h2 className="mb-12 text-4xl">Capabilities</h2><dl className="grid gap-10 md:grid-cols-2">{capabilities.map(([t, d]) => <div key={t} className="border-t border-ink/20 pt-4"><dt className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>{t}</dt><dd className="mt-2 text-mute">{d}</dd></div>)}</dl>
      <Placeholder>Still needed: founding year and founder, and certifications. The 10-year warranty terms and the sheet sizes should be confirmed. The old site also mentions "USA made" products; confirm the wording before using it.</Placeholder></div></section></>
}

type Status = 'idle' | 'sending' | 'ok' | 'error'
const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
export function Contact() {
  const [status, setStatus] = useState<Status>('idle'); const [errs, setErrs] = useState<Record<string, string>>({})
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; const d = Object.fromEntries(new FormData(f)) as Record<string, string>
    const er: Record<string, string> = {}
    if (!d.name.trim()) er.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(d.email)) er.email = 'Please enter a valid email.'
    if (d.phone && !/^[+\d\s()-]{7,}$/.test(d.phone)) er.phone = 'Please enter a valid phone number.'
    if (d.message.trim().length < 10) er.message = 'Please describe your project (at least 10 characters).'
    setErrs(er); if (Object.keys(er).length) return
    if (!KEY) { setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: `Nova Surfaces enquiry: ${d.type}`, from_name: 'Nova Surfaces website', ...d }) })
      const j = await res.json(); if (j.success) { setStatus('ok'); f.reset() } else setStatus('error')
    } catch { setStatus('error') }
  }
  const waText = encodeURIComponent('Hello Nova Surfaces, I would like a quotation.')
  const cls = 'w-full border-b border-ink/30 bg-transparent py-3 outline-none transition-colors focus:border-brass'
  const F = ({ n, l, children, req }: { n: string; l: string; children: React.ReactNode; req?: boolean }) => <div><label htmlFor={n} className="text-xs uppercase tracking-widest text-mute">{l}{req && ' *'}</label>{children}{errs[n] && <p role="alert" className="mt-1 text-sm text-red-700">{errs[n]}</p>}</div>
  return <><PageTitle kicker="Get in touch" title="Request a quotation" lead="Tell us about your project and we'll respond as soon as we can." />
    <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 md:grid-cols-[1.3fr_1fr] md:px-10">
      <form onSubmit={submit} noValidate className="grid gap-7 sm:grid-cols-2">
        <F n="name" l="Name" req><input id="name" name="name" autoComplete="name" className={cls} /></F>
        <F n="company" l="Company"><input id="company" name="company" autoComplete="organization" className={cls} /></F>
        <F n="email" l="Email" req><input id="email" name="email" type="email" autoComplete="email" className={cls} /></F>
        <F n="phone" l="Phone"><input id="phone" name="phone" type="tel" autoComplete="tel" className={cls} /></F>
        <F n="country" l="Country"><input id="country" name="country" autoComplete="country-name" className={cls} /></F>
        <F n="type" l="Enquiry type"><select id="type" name="type" className={cls}>{['Quotation', 'Wholesale / bulk supply', 'Architect / designer enquiry', 'Samples', 'Other'].map(o => <option key={o}>{o}</option>)}</select></F>
        <div className="sm:col-span-2"><F n="product" l="Product or material of interest"><select id="product" name="product" className={cls}><option>Not sure yet</option>{materials.map(m => <option key={m.code}>{m.code}</option>)}</select></F></div>
        <div className="sm:col-span-2"><F n="message" l="Project description" req><textarea id="message" name="message" rows={5} className={cls} /></F></div>
        <div className="sm:col-span-2"><button disabled={status === 'sending'} className="inline-flex items-center gap-2 bg-ink px-8 py-4 text-sm font-medium text-bone transition-colors hover:bg-brass disabled:opacity-60">{status === 'sending' && <Loader2 size={16} className="animate-spin" />}Send enquiry</button>
          <div aria-live="polite" className="mt-5 text-sm">
            {status === 'ok' && <p className="border-l-2 border-green-700 bg-green-50 p-3 text-green-900">Thank you. Your enquiry has been sent and we will be in touch.</p>}
            {status === 'error' && <p className="border-l-2 border-red-700 bg-red-50 p-3 text-red-900">{KEY ? 'Sorry, your message could not be sent.' : 'The online form is not connected yet.'} Please <a className="underline" href={`https://wa.me/${company.whatsapp}?text=${waText}`}>message us on WhatsApp</a> or call {company.phone}.</p>}</div></div>
      </form>
      <aside className="space-y-6 text-sm"><ul className="space-y-4"><li className="flex gap-3"><Phone size={18} className="text-brass" /><a href={company.phoneHref}>{company.phone}</a></li>
        <li className="flex gap-3"><Mail size={18} className="text-brass" /><span>{company.email}{company.emailIsPlaceholder && <em className="text-mute"> (placeholder)</em>}</span></li>
        <li className="flex gap-3"><MapPin size={18} className="text-brass" />{company.address}</li></ul>
        <p className="text-mute">Also on <a className="underline" href={company.viber}>Viber</a> and <a className="underline" href={company.facebook} target="_blank" rel="noreferrer">Facebook</a>.</p>
        <a href={`https://wa.me/${company.whatsapp}?text=${waText}`} className="inline-block bg-[#25D366] px-6 py-3 font-medium text-white">Chat on WhatsApp</a>
        <iframe title="Nova Surfaces location" src={company.mapSrc} loading="lazy" className="h-72 w-full border-0" referrerPolicy="no-referrer-when-downgrade" /></aside></div></>
}

export function NotFound() {
  return <div className="mx-auto max-w-3xl px-6 py-48 text-center"><h1 className="text-6xl">Page not found</h1><p className="mt-4 text-mute">That page doesn&apos;t exist.</p><div className="mt-8 flex justify-center"><Button to="/">Back to home</Button></div></div>
}
