import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Img from '../components/Img.jsx'
import { Unveil } from '../components/Reveal.jsx'
import FinalCta from '../components/FinalCta.jsx'
import { wallpapers, photoNote } from '../data/wallpapers.js'

export default function Wallpapers() {
  return (
    <Page>
      <Seo title="Wallpapers & Wall Murals" description="Wallpaper, wall mural and printed ceiling ideas for bedrooms, living rooms, bathrooms, cafés, staircases and commercial spaces in Bangalore." />
      <PageHero
        eyebrow="Wallpapers"
        title="Walls That Set the Mood."
        text="Murals, wallpapers, printed ceilings and backlit panels, arranged by the kind of space they belong in."
      >
        <p className="mt-6 text-sm text-stone-400">{photoNote}</p>
      </PageHero>

      <section className="container-site gap-x-8 pb-24 sm:columns-2 sm:pb-32 lg:gap-x-14" aria-label="Wallpaper ideas by space">
        {wallpapers.map((w, i) => (
          <Link key={w.slug} to={`/wallpapers/${w.slug}`} className="group mb-14 block break-inside-avoid lg:mb-20">
            <Unveil>
              <div style={{ aspectRatio: `${w.cover.w} / ${w.cover.h}` }}>
                <Img name={w.cover.name} alt={w.cover.caption} className="h-full w-full" sizes="(min-width: 640px) 48vw, 100vw" zoom eager={i === 0} />
              </div>
            </Unveil>
            <span className="mt-6 flex items-start justify-between gap-6">
              <h2 className="text-3xl leading-tight transition-colors group-hover:text-gold-dark lg:text-4xl">{w.title}</h2>
              <ArrowUpRight size={22} strokeWidth={1.3} className="mt-2 shrink-0 text-gold-dark transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-stone-500">{w.text}</p>
          </Link>
        ))}
      </section>
      <FinalCta id="wallpapers-consultation" image="d-living-6" />
    </Page>
  )
}
