'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag, Truck } from 'lucide-react'
import { useCart } from '@/contexts/cart-context'
import { formatPrice } from '@/lib/products'
import { toast } from 'sonner'

const validCoupons: { [key: string]: number } = {
  'SOLAR10': 0.10,
  'ECONOMIA20': 0.20,
  'PRIMEIRACOMPRA': 0.15,
}

export default function CarrinhoPage() {
  const router = useRouter()
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    getSubtotal, 
    getTotal,
    discount,
    setDiscount,
    couponCode,
    setCouponCode,
    shipping,
    setShipping
  } = useCart()
  
  const [cepInput, setCepInput] = useState('')
  const [couponInput, setCouponInput] = useState('')
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false)
  const [shippingOptions, setShippingOptions] = useState<{type: string, price: number, days: string}[] | null>(null)

  const subtotal = getSubtotal()
  const total = getTotal()

  const handleRemoveItem = (productId: string, productName: string) => {
    removeItem(productId)
    toast.info('Produto removido do carrinho', { description: productName })
  }

  const calculateShipping = async () => {
    if (cepInput.length !== 8 && cepInput.length !== 9) {
      toast.error('CEP inválido', { description: 'Digite um CEP válido com 8 dígitos' })
      return
    }

    setIsCalculatingShipping(true)
    
    // Simulando consulta de frete
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Valores mockados de frete
    const options = [
      { type: 'Transportadora Padrão', price: 149.90, days: '10 a 15 dias úteis' },
      { type: 'Transportadora Expressa', price: 299.90, days: '5 a 7 dias úteis' },
    ]
    
    // Frete grátis para compras acima de R$ 10.000
    if (subtotal >= 10000) {
      options.unshift({ type: 'Frete Grátis', price: 0, days: '10 a 15 dias úteis' })
    }
    
    setShippingOptions(options)
    setIsCalculatingShipping(false)
  }

  const selectShipping = (price: number) => {
    setShipping(price)
  }

  const applyCoupon = () => {
    const code = couponInput.toUpperCase().trim()
    
    if (couponCode) {
      toast.error('Cupom já aplicado', { description: 'Você já tem um cupom ativo' })
      return
    }

    if (validCoupons[code]) {
      const discountPercent = validCoupons[code]
      const discountValue = subtotal * discountPercent
      setDiscount(discountValue)
      setCouponCode(code)
      toast.success('Cupom aplicado!', { 
        description: `Desconto de ${discountPercent * 100}% aplicado` 
      })
    } else {
      toast.error('Cupom inválido', { description: 'Verifique o código e tente novamente' })
    }
  }

  const removeCoupon = () => {
    setDiscount(0)
    setCouponCode(null)
    setCouponInput('')
    toast.info('Cupom removido')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-[var(--color-bg)]">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-[var(--color-muted)]" />
            </div>
            <h1 
              className="text-2xl font-bold text-[var(--color-secondary)] mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Seu carrinho está vazio
            </h1>
            <p className="text-[var(--color-muted)] mb-8">
              Adicione produtos incríveis de energia solar e comece a economizar!
            </p>
            <Link
              href="/produtos"
              className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 py-4 rounded-xl font-semibold transition-colors"
            >
              Ver Produtos
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-[var(--color-bg)]">
      {/* Header */}
      <div className="bg-[var(--color-secondary)] py-12 mb-8">
        <div className="container mx-auto px-4">
          <h1 
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Carrinho de Compras
          </h1>
          <p className="text-gray-300">
            {items.length} {items.length === 1 ? 'item' : 'itens'} no seu carrinho
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div 
                key={item.product.id}
                className="bg-white rounded-xl p-4 md:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] flex flex-col md:flex-row gap-4"
              >
                {/* Image */}
                <Link href={`/produto/${item.product.id}`} className="relative w-full md:w-32 h-32 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <span className="text-xs text-[var(--color-muted)] uppercase">
                        {item.product.brand}
                      </span>
                      <Link href={`/produto/${item.product.id}`}>
                        <h3 className="font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.product.id, item.product.name)}
                      className="text-[var(--color-muted)] hover:text-red-500 transition-colors p-1"
                      aria-label="Remover item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-auto pt-4">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity >= 10}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-sm text-[var(--color-muted)]">
                        {formatPrice(item.product.price)} cada
                      </p>
                      <p 
                        className="text-xl font-bold text-[var(--color-primary)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link
              href="/produtos"
              className="flex items-center justify-center gap-2 text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-medium py-4 transition-colors"
            >
              Continuar Comprando
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] sticky top-24">
              <h2 
                className="text-xl font-bold text-[var(--color-secondary)] mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Resumo do Pedido
              </h2>

              {/* CEP */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  <Truck className="w-4 h-4 inline mr-2" />
                  Calcular Frete
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={cepInput}
                    onChange={(e) => setCepInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
                    placeholder="00000-000"
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                  />
                  <button
                    onClick={calculateShipping}
                    disabled={isCalculatingShipping}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {isCalculatingShipping ? '...' : 'Calcular'}
                  </button>
                </div>
                
                {/* Shipping Options */}
                {shippingOptions && (
                  <div className="mt-3 space-y-2">
                    {shippingOptions.map((option) => (
                      <label
                        key={option.type}
                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                          shipping === option.price 
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            checked={shipping === option.price}
                            onChange={() => selectShipping(option.price)}
                            className="text-[var(--color-primary)]"
                          />
                          <div>
                            <p className="font-medium text-sm">{option.type}</p>
                            <p className="text-xs text-[var(--color-muted)]">{option.days}</p>
                          </div>
                        </div>
                        <span className={`font-semibold ${option.price === 0 ? 'text-[var(--color-accent)]' : ''}`}>
                          {option.price === 0 ? 'Grátis' : formatPrice(option.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  <Tag className="w-4 h-4 inline mr-2" />
                  Cupom de Desconto
                </label>
                {couponCode ? (
                  <div className="flex items-center justify-between p-3 bg-[var(--color-accent)]/10 border border-[var(--color-accent)] rounded-lg">
                    <div>
                      <p className="font-semibold text-[var(--color-accent)]">{couponCode}</p>
                      <p className="text-xs text-[var(--color-muted)]">Cupom aplicado</p>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-500 hover:text-red-600 text-sm font-medium"
                    >
                      Remover
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Digite o cupom"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] uppercase"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                    >
                      Aplicar
                    </button>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 py-4 border-t border-gray-100">
                <div className="flex justify-between text-[var(--color-muted)]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {shipping > 0 && (
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Frete</span>
                    <span>{formatPrice(shipping)}</span>
                  </div>
                )}
                {shippingOptions && shipping === 0 && (
                  <div className="flex justify-between text-[var(--color-accent)]">
                    <span>Frete</span>
                    <span>Grátis</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-[var(--color-accent)]">
                    <span>Desconto</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between py-4 border-t border-gray-100">
                <span className="text-lg font-bold text-[var(--color-secondary)]">Total</span>
                <span 
                  className="text-2xl font-bold text-[var(--color-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {formatPrice(total)}
                </span>
              </div>

              <p className="text-xs text-[var(--color-muted)] text-center mb-4">
                ou 12x de {formatPrice(total / 12)} sem juros
              </p>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white py-4 rounded-xl font-semibold transition-colors shadow-lg shadow-[var(--color-primary)]/25"
              >
                Finalizar Compra
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-4 text-[var(--color-muted)]">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                  </svg>
                  <div className="flex gap-2">
                    <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded">VISA</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded">MASTERCARD</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded">ELO</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded">PIX</span>
                  </div>
                </div>
                <p className="text-xs text-center text-[var(--color-muted)] mt-2">
                  Compra 100% segura
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
