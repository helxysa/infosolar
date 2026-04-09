'use client'

import { useEffect, useRef, useState } from 'react'
import { Calculator, Zap, Clock, Leaf } from 'lucide-react'

export function Simulator() {
  const sectionRef = useRef<HTMLElement>(null)
  const [consumption, setConsumption] = useState('')
  const [result, setResult] = useState<{
    monthlySaving: number
    paybackYears: number
    co2Avoided: number
    systemPower: number
  } | null>(null)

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

  const calculateSavings = () => {
    const kWh = parseFloat(consumption)
    if (isNaN(kWh) || kWh <= 0) return

    // Valores aproximados para cálculo
    const pricePerKWh = 0.85 // R$ por kWh (média Brasil)
    const monthlyBill = kWh * pricePerKWh
    const savingsRate = 0.90 // 90% de economia
    const monthlySaving = monthlyBill * savingsRate

    // Potência necessária do sistema (kWp)
    // Considerando 4 horas de sol pico por dia e 30 dias
    const systemPower = kWh / (4 * 30)

    // Custo aproximado do sistema (R$ 4.000 por kWp)
    const systemCost = systemPower * 4000

    // Payback em anos
    const annualSaving = monthlySaving * 12
    const paybackYears = systemCost / annualSaving

    // CO2 evitado (0.0817 kg CO2 por kWh no Brasil)
    const co2Avoided = (kWh * 12 * 0.0817) / 1000 // toneladas por ano

    setResult({
      monthlySaving,
      paybackYears: Math.round(paybackYears * 10) / 10,
      co2Avoided: Math.round(co2Avoided * 10) / 10,
      systemPower: Math.round(systemPower * 10) / 10
    })
  }

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  return (
    <section 
      ref={sectionRef}
      id="simulador"
      className="py-16 lg:py-24 bg-[var(--color-secondary)]"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll opacity-0">
            <h2 
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Simule sua Economia
            </h2>
            <p className="text-gray-300 max-w-xl mx-auto">
              Descubra quanto você pode economizar com energia solar. 
              Insira seu consumo mensal e veja o resultado em segundos.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-2xl animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            {/* Input */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  Consumo mensal de energia (kWh)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={consumption}
                    onChange={(e) => setConsumption(e.target.value)}
                    placeholder="Ex: 300"
                    className="w-full px-4 py-4 pr-16 border border-gray-200 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                    kWh/mês
                  </span>
                </div>
                <p className="text-sm text-[var(--color-muted)] mt-2">
                  Você encontra essa informação na sua conta de luz
                </p>
              </div>
              <button
                onClick={calculateSavings}
                className="md:self-end flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-4 rounded-xl font-semibold transition-colors"
              >
                <Calculator className="w-5 h-5" />
                Calcular
              </button>
            </div>

            {/* Results */}
            {result && (
              <div className="border-t border-gray-100 pt-8 animate-fade-in-up">
                <h3 
                  className="text-xl font-bold text-[var(--color-secondary)] mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Resultado da Simulação
                </h3>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[var(--color-primary)]/5 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[var(--color-primary)]/10 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-[var(--color-primary)]" />
                      </div>
                      <span className="text-sm text-[var(--color-muted)]">Economia mensal</span>
                    </div>
                    <p 
                      className="text-2xl font-bold text-[var(--color-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {formatCurrency(result.monthlySaving)}
                    </p>
                  </div>

                  <div className="bg-[var(--color-accent)]/5 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-[var(--color-accent)]" />
                      </div>
                      <span className="text-sm text-[var(--color-muted)]">Retorno do investimento</span>
                    </div>
                    <p 
                      className="text-2xl font-bold text-[var(--color-accent)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {result.paybackYears} anos
                    </p>
                  </div>

                  <div className="bg-green-50 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-sm text-[var(--color-muted)]">CO2 evitado/ano</span>
                    </div>
                    <p 
                      className="text-2xl font-bold text-green-600"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {result.co2Avoided} ton
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="text-sm text-[var(--color-muted)]">Sistema recomendado</span>
                    </div>
                    <p 
                      className="text-2xl font-bold text-blue-600"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {result.systemPower} kWp
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`https://wa.me/5511999999999?text=Olá! Fiz uma simulação no site e meu consumo é de ${consumption} kWh/mês. Gostaria de um orçamento personalizado.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] px-8 py-4 rounded-xl font-semibold transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Solicitar Orçamento
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
