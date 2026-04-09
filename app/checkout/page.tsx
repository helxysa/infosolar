'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, ChevronDown, ChevronUp, CreditCard, QrCode, FileText, Building2, Lock, ArrowLeft, ArrowRight } from 'lucide-react'
import { useCart } from '@/contexts/cart-context'
import { formatPrice } from '@/lib/products'
import { addOrder, createOrder } from '@/lib/orders'
import { syncOrderToServer, CUSTOMER_EMAIL_KEY } from '@/lib/orders-api'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

type Step = 1 | 2 | 3
type PaymentMethod = 'credit' | 'pix' | 'boleto' | 'financing'

interface AddressData {
  cep: string
  street: string
  neighborhood: string
  city: string
  state: string
  number: string
  complement: string
}

interface PersonalData {
  name: string
  cpf: string
  email: string
  phone: string
  isPJ: boolean
  cnpj: string
  razaoSocial: string
}

interface PaymentData {
  method: PaymentMethod
  cardNumber: string
  cardExpiry: string
  cardCvv: string
  cardName: string
  installments: number
}

const installmentOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getTotal, discount, clearCart, couponCode } = useCart()
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [isSummaryOpen, setIsSummaryOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  
  const [personalData, setPersonalData] = useState<PersonalData>({
    name: '',
    cpf: '',
    email: '',
    phone: '',
    isPJ: false,
    cnpj: '',
    razaoSocial: '',
  })
  
  const [addressData, setAddressData] = useState<AddressData>({
    cep: '',
    street: '',
    neighborhood: '',
    city: '',
    state: '',
    number: '',
    complement: '',
  })
  
  const [paymentData, setPaymentData] = useState<PaymentData>({
    method: 'credit',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    installments: 12,
  })

  const [selectedShipping, setSelectedShipping] = useState<{type: string, price: number, days: string} | null>(null)
  const [isLoadingCep, setIsLoadingCep] = useState(false)

  const subtotal = getSubtotal()
  const total = getTotal() + (selectedShipping?.price || 0) - (paymentData.method === 'pix' ? subtotal * 0.05 : 0)

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      router.push('/carrinho')
    }
  }, [items, router])

  // CEP lookup via ViaCEP
  const lookupCep = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, '')
    if (cleanCep.length !== 8) return

    setIsLoadingCep(true)
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
      const data = await response.json()
      
      if (!data.erro) {
        setAddressData(prev => ({
          ...prev,
          street: data.logradouro || '',
          neighborhood: data.bairro || '',
          city: data.localidade || '',
          state: data.uf || '',
        }))
        
        // Set shipping options
        setSelectedShipping({ 
          type: subtotal >= 10000 ? 'Frete Grátis' : 'Transportadora Padrão', 
          price: subtotal >= 10000 ? 0 : 149.90, 
          days: '10 a 15 dias úteis' 
        })
      } else {
        toast.error('CEP não encontrado')
      }
    } catch {
      toast.error('Erro ao buscar CEP')
    }
    setIsLoadingCep(false)
  }

  // Format functions
  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .slice(0, 14)
  }

  const formatCNPJ = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d{1,2})/, '$1-$2')
      .slice(0, 18)
  }

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15)
  }

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim()
      .slice(0, 19)
  }

  const formatExpiry = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '$1/$2')
      .slice(0, 5)
  }

  const formatCEP = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 9)
  }

  // Validation
  const isStep1Valid = () => {
    const { name, cpf, email, phone, isPJ, cnpj, razaoSocial } = personalData
    const basicValid = name.length >= 3 && cpf.length === 14 && email.includes('@') && phone.length >= 14
    if (isPJ) {
      return basicValid && cnpj.length === 18 && razaoSocial.length >= 3
    }
    return basicValid
  }

  const isStep2Valid = () => {
    const { cep, street, city, state, number } = addressData
    return cep.length === 9 && street.length >= 3 && city.length >= 2 && state.length === 2 && number.length >= 1
  }

  const isStep3Valid = () => {
    const { method, cardNumber, cardExpiry, cardCvv, cardName } = paymentData
    if (method === 'credit') {
      return cardNumber.length === 19 && cardExpiry.length === 5 && cardCvv.length >= 3 && cardName.length >= 3
    }
    return true
  }

  const handleNextStep = () => {
    if (currentStep === 1 && !isStep1Valid()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }
    if (currentStep === 2 && !isStep2Valid()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }
    if (currentStep < 3) {
      setCurrentStep((currentStep + 1) as Step)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step)
    }
  }

  const handleSubmit = async () => {
    if (!isStep3Valid()) {
      toast.error('Preencha os dados de pagamento corretamente')
      return
    }

    setIsProcessing(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))

    const subtotal = getSubtotal()
    const shippingPrice = selectedShipping?.price ?? 0
    const pixDiscount = paymentData.method === 'pix' ? subtotal * 0.05 : 0
    const finalTotal =
      getTotal() + shippingPrice - (paymentData.method === 'pix' ? subtotal * 0.05 : 0)

    const order = createOrder({
      items,
      personal: personalData,
      address: addressData,
      payment: {
        method: paymentData.method,
        installments: paymentData.installments,
        cardNumber: paymentData.cardNumber,
      },
      shipping: selectedShipping,
      couponCode,
      discount,
      subtotal,
      pixDiscount,
      total: finalTotal,
    })

    addOrder(order)
    await syncOrderToServer(order)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(CUSTOMER_EMAIL_KEY, order.customer.email)
    }

    clearCart()
    router.push(
      `/confirmado?numero=${encodeURIComponent(order.orderNumber)}&id=${encodeURIComponent(order.id)}`
    )
  }

  if (items.length === 0) {
    return null
  }

  return (
    <div className="min-h-screen pt-20 bg-[var(--color-bg)]">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href="/carrinho" className="inline-flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-primary)] mb-4">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao carrinho
          </Link>
          
          <h1 
            className="text-2xl md:text-3xl font-bold text-[var(--color-secondary)] mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Finalizar Compra
          </h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-between max-w-lg">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div 
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors',
                      currentStep >= step 
                        ? 'bg-[var(--color-primary)] text-white' 
                        : 'bg-gray-200 text-[var(--color-muted)]'
                    )}
                  >
                    {currentStep > step ? <Check className="w-5 h-5" /> : step}
                  </div>
                  <span className={cn(
                    'text-xs mt-2 font-medium',
                    currentStep >= step ? 'text-[var(--color-primary)]' : 'text-[var(--color-muted)]'
                  )}>
                    {step === 1 ? 'Identificação' : step === 2 ? 'Endereço' : 'Pagamento'}
                  </span>
                </div>
                {step < 3 && (
                  <div className={cn(
                    'w-16 md:w-24 h-1 mx-2 rounded',
                    currentStep > step ? 'bg-[var(--color-primary)]' : 'bg-gray-200'
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Identification */}
            {currentStep === 1 && (
              <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
                <h2 
                  className="text-xl font-bold text-[var(--color-secondary)] mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Dados Pessoais
                </h2>

                <div className="space-y-4">
                  {/* PJ Toggle */}
                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={personalData.isPJ}
                      onChange={(e) => setPersonalData(prev => ({ ...prev, isPJ: e.target.checked }))}
                      className="w-5 h-5 text-[var(--color-primary)] rounded"
                    />
                    <span className="font-medium">Comprar como Pessoa Jurídica</span>
                  </label>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        value={personalData.name}
                        onChange={(e) => setPersonalData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="Seu nome completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        CPF *
                      </label>
                      <input
                        type="text"
                        value={personalData.cpf}
                        onChange={(e) => setPersonalData(prev => ({ ...prev, cpf: formatCPF(e.target.value) }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="000.000.000-00"
                      />
                    </div>
                  </div>

                  {personalData.isPJ && (
                    <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                          CNPJ *
                        </label>
                        <input
                          type="text"
                          value={personalData.cnpj}
                          onChange={(e) => setPersonalData(prev => ({ ...prev, cnpj: formatCNPJ(e.target.value) }))}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                          placeholder="00.000.000/0001-00"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                          Razão Social *
                        </label>
                        <input
                          type="text"
                          value={personalData.razaoSocial}
                          onChange={(e) => setPersonalData(prev => ({ ...prev, razaoSocial: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                          placeholder="Nome da empresa"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        value={personalData.email}
                        onChange={(e) => setPersonalData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Telefone/WhatsApp *
                      </label>
                      <input
                        type="text"
                        value={personalData.phone}
                        onChange={(e) => setPersonalData(prev => ({ ...prev, phone: formatPhone(e.target.value) }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Continuar
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Address */}
            {currentStep === 2 && (
              <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
                <h2 
                  className="text-xl font-bold text-[var(--color-secondary)] mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Endereço de Entrega
                </h2>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        CEP *
                      </label>
                      <input
                        type="text"
                        value={addressData.cep}
                        onChange={(e) => {
                          const formatted = formatCEP(e.target.value)
                          setAddressData(prev => ({ ...prev, cep: formatted }))
                          if (formatted.length === 9) {
                            lookupCep(formatted)
                          }
                        }}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="00000-000"
                      />
                      {isLoadingCep && <span className="text-xs text-[var(--color-muted)]">Buscando...</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                      Rua *
                    </label>
                    <input
                      type="text"
                      value={addressData.street}
                      onChange={(e) => setAddressData(prev => ({ ...prev, street: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                      placeholder="Nome da rua"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Número *
                      </label>
                      <input
                        type="text"
                        value={addressData.number}
                        onChange={(e) => setAddressData(prev => ({ ...prev, number: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="123"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Complemento
                      </label>
                      <input
                        type="text"
                        value={addressData.complement}
                        onChange={(e) => setAddressData(prev => ({ ...prev, complement: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="Apto, Bloco, etc."
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Bairro *
                      </label>
                      <input
                        type="text"
                        value={addressData.neighborhood}
                        onChange={(e) => setAddressData(prev => ({ ...prev, neighborhood: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="Bairro"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Cidade *
                      </label>
                      <input
                        type="text"
                        value={addressData.city}
                        onChange={(e) => setAddressData(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="Cidade"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        UF *
                      </label>
                      <input
                        type="text"
                        value={addressData.state}
                        onChange={(e) => setAddressData(prev => ({ ...prev, state: e.target.value.toUpperCase().slice(0, 2) }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="SP"
                        maxLength={2}
                      />
                    </div>
                  </div>

                  {/* Shipping Options */}
                  {selectedShipping && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-semibold text-[var(--color-secondary)] mb-3">Opção de Frete</h3>
                      <div className="space-y-2">
                        <label className={cn(
                          'flex items-center justify-between p-3 border rounded-lg cursor-pointer',
                          'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
                        )}>
                          <div className="flex items-center gap-3">
                            <input type="radio" checked readOnly className="text-[var(--color-primary)]" />
                            <div>
                              <p className="font-medium">{selectedShipping.type}</p>
                              <p className="text-xs text-[var(--color-muted)]">{selectedShipping.days}</p>
                            </div>
                          </div>
                          <span className={cn('font-semibold', selectedShipping.price === 0 && 'text-[var(--color-accent)]')}>
                            {selectedShipping.price === 0 ? 'Grátis' : formatPrice(selectedShipping.price)}
                          </span>
                        </label>
                        <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                          onClick={() => setSelectedShipping({ type: 'Transportadora Expressa', price: 299.90, days: '5 a 7 dias úteis' })}
                        >
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              checked={selectedShipping.type === 'Transportadora Expressa'} 
                              onChange={() => {}}
                              className="text-[var(--color-primary)]" 
                            />
                            <div>
                              <p className="font-medium">Transportadora Expressa</p>
                              <p className="text-xs text-[var(--color-muted)]">5 a 7 dias úteis</p>
                            </div>
                          </div>
                          <span className="font-semibold">{formatPrice(299.90)}</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-text)] px-4 py-3 font-medium transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Continuar
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
                <h2 
                  className="text-xl font-bold text-[var(--color-secondary)] mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Forma de Pagamento
                </h2>

                {/* Payment Method Tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    { id: 'credit', label: 'Cartão de Crédito', icon: CreditCard },
                    { id: 'pix', label: 'PIX', icon: QrCode },
                    { id: 'boleto', label: 'Boleto', icon: FileText },
                    { id: 'financing', label: 'Financiamento', icon: Building2 },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentData(prev => ({ ...prev, method: method.id as PaymentMethod }))}
                      className={cn(
                        'flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors border',
                        paymentData.method === method.id
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]'
                          : 'border-gray-200 hover:bg-gray-50'
                      )}
                    >
                      <method.icon className="w-5 h-5" />
                      {method.label}
                    </button>
                  ))}
                </div>

                {/* Credit Card Form */}
                {paymentData.method === 'credit' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Número do Cartão *
                      </label>
                      <input
                        type="text"
                        value={paymentData.cardNumber}
                        onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: formatCardNumber(e.target.value) }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                          Validade *
                        </label>
                        <input
                          type="text"
                          value={paymentData.cardExpiry}
                          onChange={(e) => setPaymentData(prev => ({ ...prev, cardExpiry: formatExpiry(e.target.value) }))}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                          CVV *
                        </label>
                        <input
                          type="text"
                          value={paymentData.cardCvv}
                          onChange={(e) => setPaymentData(prev => ({ ...prev, cardCvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                          placeholder="000"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Nome no Cartão *
                      </label>
                      <input
                        type="text"
                        value={paymentData.cardName}
                        onChange={(e) => setPaymentData(prev => ({ ...prev, cardName: e.target.value.toUpperCase() }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="NOME COMO ESTÁ NO CARTÃO"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                        Parcelamento
                      </label>
                      <select
                        value={paymentData.installments}
                        onChange={(e) => setPaymentData(prev => ({ ...prev, installments: parseInt(e.target.value) }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                      >
                        {installmentOptions.map((n) => (
                          <option key={n} value={n}>
                            {n}x de {formatPrice(total / n)} sem juros
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* PIX Info */}
                {paymentData.method === 'pix' && (
                  <div className="p-6 bg-[var(--color-accent)]/10 rounded-lg text-center">
                    <QrCode className="w-16 h-16 mx-auto text-[var(--color-accent)] mb-4" />
                    <h3 className="font-bold text-lg text-[var(--color-secondary)] mb-2">
                      5% de desconto no PIX!
                    </h3>
                    <p className="text-[var(--color-muted)] mb-4">
                      O QR Code será gerado após a confirmação do pedido.
                      Você terá 30 minutos para realizar o pagamento.
                    </p>
                    <p className="text-2xl font-bold text-[var(--color-accent)]">
                      Total: {formatPrice(total)}
                    </p>
                  </div>
                )}

                {/* Boleto Info */}
                {paymentData.method === 'boleto' && (
                  <div className="p-6 bg-gray-50 rounded-lg text-center">
                    <FileText className="w-16 h-16 mx-auto text-[var(--color-muted)] mb-4" />
                    <h3 className="font-bold text-lg text-[var(--color-secondary)] mb-2">
                      Pagamento via Boleto
                    </h3>
                    <p className="text-[var(--color-muted)]">
                      O boleto será gerado após a confirmação e tem prazo de compensação de até 3 dias úteis.
                      Seu pedido será processado após a confirmação do pagamento.
                    </p>
                  </div>
                )}

                {/* Financing Info */}
                {paymentData.method === 'financing' && (
                  <div className="p-6 bg-blue-50 rounded-lg text-center">
                    <Building2 className="w-16 h-16 mx-auto text-blue-600 mb-4" />
                    <h3 className="font-bold text-lg text-[var(--color-secondary)] mb-2">
                      Financiamento Solar
                    </h3>
                    <p className="text-[var(--color-muted)] mb-4">
                      Parceria com BNDES e principais bancos do mercado.
                      Taxas a partir de 0,99% a.m. em até 60x.
                      Um de nossos consultores entrará em contato para simular as melhores condições.
                    </p>
                    <a
                      href="https://wa.me/5511999999999?text=Olá! Gostaria de simular um financiamento para energia solar."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Simular Financiamento
                    </a>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-text)] px-4 py-3 font-medium transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isProcessing || paymentData.method === 'financing'}
                    className="flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Confirmar Pedido
                      </>
                    )}
                  </button>
                </div>

                {/* Security Footer */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--color-muted)]">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    <span>Compra 100% segura com SSL</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-gray-100 rounded font-semibold">VISA</span>
                    <span className="px-2 py-1 bg-gray-100 rounded font-semibold">MASTERCARD</span>
                    <span className="px-2 py-1 bg-gray-100 rounded font-semibold">ELO</span>
                    <span className="px-2 py-1 bg-gray-100 rounded font-semibold">AMEX</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] sticky top-24 overflow-hidden">
              {/* Mobile Toggle */}
              <button
                onClick={() => setIsSummaryOpen(!isSummaryOpen)}
                className="w-full flex items-center justify-between p-4 lg:hidden"
              >
                <span className="font-semibold">Resumo do Pedido</span>
                {isSummaryOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>

              <div className={cn('p-6 lg:block', isSummaryOpen ? 'block' : 'hidden')}>
                <h2 
                  className="text-xl font-bold text-[var(--color-secondary)] mb-6 hidden lg:block"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Resumo do Pedido
                </h2>

                {/* Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-[var(--color-secondary)] line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-[var(--color-muted)]">
                          Qtd: {item.quantity}
                        </p>
                        <p className="font-semibold text-[var(--color-primary)]">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2 py-4 border-t border-gray-100 text-sm">
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {selectedShipping && (
                    <div className="flex justify-between text-[var(--color-muted)]">
                      <span>Frete</span>
                      <span className={selectedShipping.price === 0 ? 'text-[var(--color-accent)]' : ''}>
                        {selectedShipping.price === 0 ? 'Grátis' : formatPrice(selectedShipping.price)}
                      </span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--color-accent)]">
                      <span>Desconto</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  {paymentData.method === 'pix' && (
                    <div className="flex justify-between text-[var(--color-accent)]">
                      <span>Desconto PIX (5%)</span>
                      <span>-{formatPrice(subtotal * 0.05)}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between py-4 border-t border-gray-100">
                  <span className="font-bold text-[var(--color-secondary)]">Total</span>
                  <span 
                    className="text-xl font-bold text-[var(--color-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {formatPrice(total + (selectedShipping?.price || 0))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
