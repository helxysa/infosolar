'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Roberto Almeida',
    city: 'São Paulo, SP',
    avatar: '/avatars/avatar-1.jpg',
    rating: 5,
    text: 'Instalei o kit de 5kWh há 8 meses e minha conta de luz caiu de R$ 450 para R$ 50. O investimento já está se pagando muito mais rápido do que eu esperava. Equipe muito profissional!',
    savings: 'R$ 400/mês'
  },
  {
    id: 2,
    name: 'Fernanda Costa',
    city: 'Campinas, SP',
    avatar: '/avatars/avatar-2.jpg',
    rating: 5,
    text: 'Estava receosa com o investimento, mas a equipe da InforSolar me ajudou em todo o processo. Do financiamento à instalação, tudo foi impecável. Super recomendo!',
    savings: 'R$ 280/mês'
  },
  {
    id: 3,
    name: 'Carlos Eduardo',
    city: 'Ribeirão Preto, SP',
    avatar: '/avatars/avatar-3.jpg',
    rating: 5,
    text: 'Sou empresário e instalei na minha empresa. A economia está permitindo reinvestir no negócio. Melhor decisão que tomei esse ano. Profissionalismo nota 10!',
    savings: 'R$ 1.200/mês'
  }
]

export function Testimonials() {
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
      { threshold: 0.1, rootMargin: '50px' }
    )

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="py-16 lg:py-24 bg-[var(--color-bg-alt)]"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-on-scroll opacity-0">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[var(--color-secondary)] mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            O que nossos clientes dizem
          </h2>
          <p className="text-[var(--color-muted)] max-w-2xl mx-auto">
            Mais de 5.000 clientes satisfeitos em todo o Brasil. Confira alguns depoimentos.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-on-scroll opacity-0 bg-white rounded-xl p-6 lg:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)] card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[var(--color-text)] mb-6 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Savings Badge */}
              <div className="inline-block bg-[var(--color-accent)]/10 text-[var(--color-accent)] px-3 py-1 rounded-full text-sm font-medium mb-6">
                Economia: {testimonial.savings}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-secondary)]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    {testimonial.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
