'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Leaf, Sparkles } from 'lucide-react'

export function Hero() {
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

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background — gradiente azul royal (identidade) */}
      <div className="absolute inset-0 bg-brand-gradient" aria-hidden />
      <div className="absolute top-0 right-0 w-[45%] h-full bg-[var(--color-primary)]/12 rounded-bl-[120px] pointer-events-none" aria-hidden />

      <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              <span className="inline-flex items-center gap-2 bg-white/10 text-[var(--color-brand-tagline)] px-4 py-2 rounded-full text-sm font-medium border border-white/20">
                <span className="w-2 h-2 bg-[var(--color-accent)] rounded-full animate-pulse" />
                Economize até 95% na conta de luz
              </span>
            </div>

            <h1 
              className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
              style={{ fontFamily: 'var(--font-display)', animationDelay: '0.2s' }}
            >
              <span className="text-[var(--color-brand-tagline)]">Energia do Sol,</span>
              <span className="text-white"> Economia </span>
              <span className="text-[var(--color-primary)]">Real</span>
            </h1>

            <div
              className="animate-on-scroll opacity-0 flex flex-col gap-3 max-w-xl"
              style={{ animationDelay: '0.25s' }}
            >
              <p className="flex items-start gap-3 text-white/95 text-sm md:text-base">
                <Sparkles className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden />
                <span>Há 9 anos produzindo energia limpa.</span>
              </p>
              <p className="flex items-start gap-3 text-white/95 text-sm md:text-base">
                <Leaf className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden />
                <span>Atuação vital na preservação do meio ambiente.</span>
              </p>
            </div>

            <p 
              className="animate-on-scroll opacity-0 text-lg md:text-xl text-white/90 max-w-xl leading-relaxed"
              style={{ animationDelay: '0.3s' }}
            >
              Transforme a luz solar em economia para sua casa ou empresa. 
              Kits completos com instalação profissional, garantia estendida 
              e o melhor custo-benefício do mercado.
            </p>

            <div 
              className="animate-on-scroll opacity-0 flex flex-wrap gap-4"
              style={{ animationDelay: '0.4s' }}
            >
              <Link
                href="/produtos"
                className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-4 rounded-lg font-semibold transition-colors shadow-lg shadow-[var(--color-primary)]/25"
              >
                Ver Produtos
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de falar com um especialista sobre energia solar."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] px-8 py-4 rounded-lg font-semibold transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Falar com Especialista
              </a>
            </div>

            {/* Stats */}
            <div 
              className="animate-on-scroll opacity-0 flex flex-wrap gap-8 pt-8 border-t border-white/20"
              style={{ animationDelay: '0.5s' }}
            >
              <div>
                <p className="text-3xl font-bold text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                  +5.000
                </p>
                <p className="text-white/75 text-sm">Clientes satisfeitos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                  25 anos
                </p>
                <p className="text-white/75 text-sm">Garantia nos painéis</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                  95%
                </p>
                <p className="text-white/75 text-sm">Economia na conta</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="animate-on-scroll opacity-0 relative" style={{ animationDelay: '0.3s' }}>
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-solar.jpg"
                alt="Painéis solares instalados em telhado residencial"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl max-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-[var(--color-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-text)]">Instalação</p>
                  <p className="text-sm text-[var(--color-muted)]">Em até 15 dias</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
