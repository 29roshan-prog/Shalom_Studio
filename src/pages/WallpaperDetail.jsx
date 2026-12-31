import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import Page from '../components/Page.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Img from '../components/Img.jsx'
import { Unveil } from '../components/Reveal.jsx'
import Lightbox from '../components/Lightbox.jsx'
import FinalCta from '../components/FinalCta.jsx'
import { wallpapers, getWallpaper, photoNote } from '../data/wallpapers.js'
import NotFound from './NotFound.jsx'

export default function WallpaperDetail() {
  const { slug } = useParams()
  const w = getWallpaper(slug)
  if (!w) return <NotFound />
  // The key resets the open photo when moving from one room page to the next
  return <Gallery key={slug} w={w} />
}

function Gallery({ w }) {
  const [lb, setLb] = useState(null)
  const idx = wallpapers.indexOf(w)
  const next = wallpapers[(idx + 1) % wallpapers.length]
  const prev = wallpapers[(idx - 1 + wallpapers.length) % wallpapers.length]
  // Three or six photos sit evenly in three columns; other small sets look better in two
  const three = w.photos.length === 3 || w.photos.length > 4
  return (
    <Page>
      <Seo title={`${w.title} — Wallpapers & Wall Murals`} description={`${w.text} Wallpaper and mural ideas in Bangalore.`} />
      <PageHero eyebrow="Wallpapers" title={w.title} text={w.text}>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/wallpapers" className="link-line"><ArrowLeft size={14} /> All wallpapers</Link>
          <p className="text-sm text-stone-400">{photoNote}</p>
        </div>
      </PageHero>

      <section className={`container-site gap-x-5 pb-20 sm:columns-2 sm:pb-28 lg:gap-x-8 ${three ? 'lg:columns-3' : ''}`} aria-label={`${w.title} photos`}>
        {w.photos.map((p, i) => (
          <figure key={p.name} className="mb-10 break-inside-avoid">
            <Unveil>
              <button type="button" onClick={() => setLb(i)} className="group relative block w-full" style={{ aspectRatio: `${p.w} / ${p.h}` }} aria-label={`Open full screen: ${p.caption}`}>
                <Img name={p.name} alt={p.caption} className="h-full w-full" sizes={three ? '(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw' : '(min-width: 640px) 48vw, 100vw'} zoom />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"><Expand size={15} /></span>
              </button>
            </Unveil>
            <figcaption className="mt-3 text-sm text-stone-500">{p.caption}</figcaption>
          </figure>
        ))}
      </section>

      <Lightbox images={w.photos.map((p) => p.name)} captions={w.photos.map((p) => p.caption)} index={lb} onIndex={setLb} onClose={() => setLb(null)} title={w.title} />

      <nav className="container-site grid grid-cols-2 border-t border-charcoal/10" aria-label="Other wallpaper pages">
        <Link to={`/wallpapers/${prev.slug}`} className="group flex flex-col gap-2 py-10 pr-4">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-400"><ArrowLeft size={14} /> Previous</span>
          <span className="font-serif text-xl transition-colors group-hover:text-gold-dark sm:text-3xl">{prev.title}</span>
        </Link>
        <Link to={`/wallpapers/${next.slug}`} className="group flex flex-col items-end gap-2 border-l border-charcoal/10 py-10 pl-4 text-right">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-400">Next <ArrowRight size={14} /></span>
          <span className="font-serif text-xl transition-colors group-hover:text-gold-dark sm:text-3xl">{next.title}</span>
        </Link>
      </nav>
      <FinalCta id="wallpaper-consultation" image="d-bed-10" />
    </Page>
  )
}
