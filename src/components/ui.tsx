import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const r = useReducedMotion()
  return <motion.div className={className} initial={r ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }} transition={{ duration: .8, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}
export function Parallax({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), r = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], r ? ['0%', '0%'] : ['-8%', '8%'])
  return <div ref={ref} className={`overflow-hidden ${className}`}>
    <motion.img src={src} alt={alt} loading="lazy" style={{ y, scale: 1.18 }} className="h-full w-full object-cover" /></div>
}
export const Eyebrow = ({ children }: { children: ReactNode }) =>
  <p className="mb-5 text-xs font-medium uppercase tracking-[.28em] text-brass">{children}</p>
export function Button({ to, children, variant = 'dark' }: { to: string; children: ReactNode; variant?: 'dark' | 'light' | 'ghost' }) {
  const v = { dark: 'bg-ink text-bone hover:bg-brass', light: 'bg-bone text-ink hover:bg-brass hover:text-bone', ghost: 'border border-bone/50 text-bone hover:bg-bone hover:text-ink' }[variant]
  return <Link to={to} className={`group inline-flex items-center gap-3 px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-300 ${v}`}>
    {children}<ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>
}
export function PageTitle({ title, lead, kicker }: { title: string; lead: string; kicker: string }) {
  useEffect(() => { document.title = `${title} | Nova Surfaces, Stonext Solid Surfaces` }, [title])
  return <header className="mx-auto max-w-7xl px-6 pb-16 pt-40 md:px-10"><Eyebrow>{kicker}</Eyebrow>
    <SplitHeading as="h1" text={title} className="max-w-5xl text-6xl leading-[1] md:text-8xl" />
    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">{lead}</p></header>
}
export const Placeholder = ({ children }: { children: ReactNode }) =>
  <p className="mt-6 border-l-2 border-brass bg-stone px-4 py-3 text-sm text-mute"><b className="text-ink">To be completed: </b>{children}</p>

export function SplitHeading({ text, as: Tag = 'h2', className = '', delay = 0 }: { text: string; as?: 'h1' | 'h2'; className?: string; delay?: number }) {
  const r = useReducedMotion(), ref = useRef<HTMLHeadingElement>(null), inView = useInView(ref, { once: true, margin: '-60px' })
  if (r) return <Tag className={className}>{text}</Tag>
  return <Tag ref={ref} className={className} aria-label={text}>{text.split(' ').map((w, i) =>
    <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[.14em] align-bottom"><motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: inView ? 0 : '115%' }}
      transition={{ duration: .9, delay: delay + i * .07, ease: [.22, 1, .36, 1] }}>{w}&nbsp;</motion.span></span>)}</Tag>
}
export function Marquee({ children, reverse = false, seconds = 40, className = '' }: { children: ReactNode; reverse?: boolean; seconds?: number; className?: string }) {
  const st = { ['--s' as string]: `${seconds}s` } as React.CSSProperties
  return <div className={`marquee ${reverse ? 'rev' : ''} ${className}`} style={st}><div className="marquee-track">{children}</div><div className="marquee-track" aria-hidden="true">{children}</div></div>
}
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null), inView = useInView(ref, { once: true }), r = useReducedMotion()
  const m = value.match(/^(\d+)(.*)$/); const [n, setN] = useState(m && !r ? 0 : Number(m?.[1] ?? 0))
  useEffect(() => { if (m && inView && !r) { const c = animate(0, Number(m[1]), { duration: 1.6, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) }); return () => c.stop() } }, [inView])
  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>
}
export function ScrollProgress() {
  const { scrollYProgress } = useScroll(); const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-brass" />
}
export function Cursor() {
  const r = useReducedMotion(); const [on, setOn] = useState(false); const [big, setBig] = useState(false)
  const x = useMotionValue(-100), y = useMotionValue(-100), sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 })
  useEffect(() => {
    if (r || !matchMedia('(pointer:fine)').matches) return; setOn(true)
    const mv = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setBig(!!(e.target as HTMLElement).closest('a,button,[role=button],input,select,textarea')) }
    addEventListener('mousemove', mv); return () => removeEventListener('mousemove', mv)
  }, [r])
  if (!on) return null
  return <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[80] -ml-2 -mt-2 h-4 w-4 rounded-full bg-white mix-blend-difference"><motion.div animate={{ scale: big ? 3 : 1 }} className="h-full w-full rounded-full bg-white" /></motion.div>
}
