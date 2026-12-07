import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { Cursor, ScrollProgress } from './ui'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { company, img, nav } from '../content'

export default function Layout() {
  const { pathname } = useLocation(); const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => { window.scrollTo(0, 0); setOpen(false) }, [pathname])
  useEffect(() => { if (reduce) return; const l = new Lenis(); let id = requestAnimationFrame(function raf(t) { l.raf(t); id = requestAnimationFrame(raf) }); return () => { cancelAnimationFrame(id); l.destroy() } }, [reduce])
  useEffect(() => { const f = () => setSolid(scrollY > 60); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const dark = pathname === '/' && !solid && !open
  return <>
    <ScrollProgress /><Cursor />
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bone focus:p-3">Skip to content</a>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? 'bg-bone/95 text-ink shadow-sm backdrop-blur' : pathname === '/' ? 'text-bone' : 'text-ink'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link to="/" aria-label="Nova Surfaces home"><img src={img('logo').replace('.webp', '.png')} alt="Nova Surfaces" className={`h-10 w-auto ${dark ? 'brightness-0 invert' : ''}`} /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-sm md:flex">
          {nav.map(n => <NavLink key={n.to} to={n.to} className={({ isActive }) => `relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-brass after:transition-transform ${isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}>{n.label}</NavLink>)}
          <Link to="/contact" className="bg-brass px-5 py-2.5 text-bone transition-colors hover:bg-ink">Request a quote</Link>
        </nav>
        <button className="md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-ink/10 px-6 pb-8 pt-4 text-3xl font-light" style={{ fontFamily: 'var(--font-serif)' }}>
        {nav.map(n => <Link key={n.to} to={n.to} className="py-3">{n.label}</Link>)}
        <Link to="/contact" className="mt-4 bg-brass px-6 py-4 text-center font-sans text-base text-bone">Request a quote</Link></nav>}
    </header>
    <AnimatePresence mode="wait"><motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}><Outlet /></motion.main></AnimatePresence>
    <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle /></a>
    <footer className="bg-ink text-bone/80"><div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
      <div><img src={img('logo').replace('.webp', '.png')} alt="" className="h-12 brightness-0 invert" /><p className="mt-6 max-w-sm text-sm leading-relaxed">{company.name}. {company.brand}, serving {company.markets}.</p></div>
      <div><h2 className="mb-4 font-sans text-xs uppercase tracking-[.25em] text-brass">Explore</h2><ul className="space-y-2 text-sm">{nav.map(n => <li key={n.to}><Link className="hover:text-brass" to={n.to}>{n.label}</Link></li>)}</ul></div>
      <div><h2 className="mb-4 font-sans text-xs uppercase tracking-[.25em] text-brass">Contact</h2><ul className="space-y-2 text-sm"><li><a className="inline-flex items-center gap-2 hover:text-brass" href={company.phoneHref}><Phone size={14} />{company.phone}</a></li><li>{company.address}</li><li><a className="hover:text-brass" href={company.facebook} target="_blank" rel="noreferrer">Facebook</a></li></ul></div>
    </div><div className="border-t border-bone/10 py-6 text-center text-xs">&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</div></footer>
  </>
}
