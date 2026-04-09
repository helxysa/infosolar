import { Hero } from '@/components/home/hero'
import { BrandsBar } from '@/components/home/brands-bar'
import { Pillars } from '@/components/home/pillars'
import { FeaturedProducts } from '@/components/home/featured-products'
import { Simulator } from '@/components/home/simulator'
import { Testimonials } from '@/components/home/testimonials'
import { FAQ } from '@/components/home/faq'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandsBar />
      <Pillars />
      <FeaturedProducts />
      <Simulator />
      <Testimonials />
      <FAQ />
    </>
  )
}
