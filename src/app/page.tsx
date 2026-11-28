import { BuyBar } from "@/components/site/buy-bar"
import { FinalCta, Footer, Results } from "@/components/site/closing"
import { Compare } from "@/components/site/compare"
import { Crew } from "@/components/site/crew"
import { Examples } from "@/components/site/examples"
import { Faq } from "@/components/site/faq"
import { FullShort } from "@/components/site/full-short"
import { Hero } from "@/components/site/hero"
import { PromoFilm } from "@/components/site/promo-film"
import { Included } from "@/components/site/included"
import { Journey } from "@/components/site/journey"
import { ScrollProgress } from "@/components/site/motion-bits"
import { Nav } from "@/components/site/nav"
import { Pipeline } from "@/components/site/pipeline"
import { Pricing } from "@/components/site/pricing"
import { Studio } from "@/components/site/studio"
import { VideoWall } from "@/components/site/video-wall"

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <PromoFilm />
        <VideoWall />
        <Results />
        <Examples />
        <Journey />
        <FullShort />
        <Studio />
        <Pipeline />
        <Compare />
        <Crew />
        <Included />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BuyBar />
    </>
  )
}
