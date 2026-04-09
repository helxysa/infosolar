'use client'

import { useEffect, useRef } from 'react'
import { Zap, Leaf, TrendingUp } from 'lucide-react'

const pillars = [
  {
    icon: Zap,
    title: 'Economia na Conta de Luz',
    description: 'Reduza em até 95% o valor da sua conta de energia. O investimento se paga em poucos anos e você economiza por mais de 25.',
    highlight: 'Até 95% de economia'
  },
  {
    icon: Leaf,
    title: 'Sustentabilidade',
    description: 'Energia limpa e renovável que não emite gases poluentes. Cada kWh gerado contribui para um planeta mais sustentável.',
    highlight: 'Zero emissão de CO2'
  },
  {
    icon: TrendingUp,
    title: 'Valorização do Imóvel',
    description: 'Imóveis com energia solar são mais valorizados no mercado. Um investimento que agrega valor ao seu patrimônio.',
    highlight: 'Até 10% de valorização'
  }
]

export function Pillars() {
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
            Por que escolher energia solar?
          </h2>
          <p className="text-[var(--color-muted)] max-w-2xl mx-auto">
            Descubra os principais benefícios de investir em energia solar para sua residência ou empresa
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="animate-on-scroll opacity-0 bg-white rounded-xl p-6 lg:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)] card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-[var(--color-primary)]/10 rounded-xl flex items-center justify-center mb-5">
                <pillar.icon className="w-7 h-7 text-[var(--color-primary)]" />
              </div>
              <h3 
                className="text-xl font-bold text-[var(--color-secondary)] mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {pillar.title}
              </h3>
              <p className="text-[var(--color-muted)] mb-4 leading-relaxed">
                {pillar.description}
              </p>
              <span className="inline-block bg-[var(--color-accent)]/10 text-[var(--color-accent)] px-3 py-1 rounded-full text-sm font-medium">
                {pillar.highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
