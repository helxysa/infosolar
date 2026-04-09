'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'Quanto custa instalar energia solar?',
    answer: 'O custo varia de acordo com o consumo de energia e o tipo de instalação. Um sistema residencial básico de 3kWh custa a partir de R$ 5.990. Oferecemos diversas opções de financiamento com parcelas que cabem no seu bolso, muitas vezes menores que sua conta de luz atual.'
  },
  {
    question: 'Qual é o tempo de retorno do investimento?',
    answer: 'O payback médio de um sistema de energia solar é de 3 a 5 anos, dependendo da região e do consumo. Considerando que os painéis têm garantia de 25 anos, você terá mais de 20 anos de energia praticamente gratuita após o retorno do investimento.'
  },
  {
    question: 'O sistema funciona em dias nublados ou chuvosos?',
    answer: 'Sim! Os painéis solares modernos captam a luz difusa mesmo em dias nublados, produzindo energia (em menor quantidade). Além disso, o sistema é conectado à rede elétrica, garantindo abastecimento contínuo. O excedente gerado em dias ensolarados compensa os dias de menor produção.'
  },
  {
    question: 'Preciso de bateria para armazenar energia?',
    answer: 'Para sistemas conectados à rede (on-grid), não é necessário. A energia excedente é injetada na rede da distribuidora e você recebe créditos para usar quando precisar. Já os sistemas off-grid, para locais sem acesso à rede elétrica, utilizam baterias para armazenamento.'
  },
  {
    question: 'Como funciona a instalação e quanto tempo leva?',
    answer: 'Após a aprovação do projeto junto à distribuidora (que leva de 15 a 30 dias dependendo da região), a instalação física é feita em 1 a 3 dias por nossa equipe técnica especializada. Todo o processo, do orçamento à ativação, leva em média 45 a 60 dias.'
  }
]

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
      id="faq"
      className="py-16 lg:py-24 bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll opacity-0">
            <h2 
              className="text-3xl md:text-4xl font-bold text-[var(--color-secondary)] mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Perguntas Frequentes
            </h2>
            <p className="text-[var(--color-muted)]">
              Tire suas dúvidas sobre energia solar
            </p>
          </div>

          <div className="space-y-4 animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span 
                    className="font-semibold text-[var(--color-secondary)] pr-4"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={cn(
                      'w-5 h-5 text-[var(--color-muted)] transition-transform duration-300 shrink-0',
                      openIndex === index && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  )}
                >
                  <p className="px-5 pb-5 text-[var(--color-muted)] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
            <p className="text-[var(--color-muted)] mb-4">
              Ainda tem dúvidas? Fale com um de nossos especialistas.
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Tenho algumas dúvidas sobre energia solar. Podem me ajudar?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar com Especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
