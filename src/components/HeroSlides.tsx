import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { img } from '../content'

// TODO: swap in real Nova installation photos here (put files in public/img/ and add the names).
const slides: [string, string][] = [
  ['hero', 'Dark stone-textured solid surface panels'], ['hero-d', 'Warm travertine-toned solid surface'], ['hero-b', 'Black faceted solid surface panels'],
  ['hero-f', 'White veined marble-look surface'], ['hero-c', 'Marble and charcoal surface panels'], ['hero-e', 'Grey concrete-look surface panels'],
]
const INTERVAL = 6500

export default function HeroSlides() {
  const reduce = useReducedMotion(); const [i, setI] = useState(0)
  useEffect(() => { slides.slice(1).forEach(([n]) => { const im = new Image(); im.src = img(n) }) }, [])
  useEffect(() => { if (reduce) return; const t = setTimeout(() => setI(v => (v + 1) % slides.length), INTERVAL); return () => clearTimeout(t) }, [i, reduce])
  return <>
    <div className="absolute inset-0 bg-ink">
      <AnimatePresence>
        <motion.img key={slides[i][0]} src={img(slides[i][0])} alt={slides[i][1]} className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.14 }} animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 1.6 }, scale: { duration: 10, ease: 'linear' } } }}
          exit={{ opacity: 0, transition: { duration: 1.6 } }} />
      </AnimatePresence>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
    <div className="absolute bottom-8 right-6 z-10 flex gap-2 md:bottom-12 md:right-10" role="group" aria-label="Hero image">
      {slides.map(([n], k) => <button key={n} onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i} className="group py-3">
        <span className="relative block h-[2px] w-8 overflow-hidden bg-bone/30 md:w-10">{k === i && <motion.span key={`p${i}`} className="absolute inset-0 origin-left bg-brass" initial={{ scaleX: reduce ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0 : INTERVAL / 1000, ease: 'linear' }} />}</span></button>)}
    </div></>
}
