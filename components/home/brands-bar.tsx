'use client'

import { useEffect, useRef } from 'react'

const brands = [
  { name: 'Jinko Solar', logo: '/brands/jinko.svg' },
  { name: 'LONGi', logo: '/brands/longi.svg' },
  { name: 'Canadian Solar', logo: '/brands/canadian.svg' },
  { name: 'Growatt', logo: '/brands/growatt.svg' },
  { name: 'Enphase', logo: '/brands/enphase.svg' },
]

export function BrandsBar() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="py-12 bg-white opacity-0"
    >
      <div className="container mx-auto px-4">
        <p className="text-center text-[var(--color-muted)] text-sm mb-8">
          Trabalhamos com as melhores marcas do mercado
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {brands.map((brand) => (
            <div 
              key={brand.name}
              className="flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              {/* SVG placeholder - em produção seria a logo real */}
              <div className="h-8 md:h-10 flex items-center">
                <span 
                  className="text-lg md:text-xl font-bold text-[var(--color-secondary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {brand.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
