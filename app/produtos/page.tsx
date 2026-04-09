'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Filter, X, ChevronDown } from 'lucide-react'
import { products, formatPrice, type Product } from '@/lib/products'
import { useCart } from '@/contexts/cart-context'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

type Category = 'all' | 'residencial' | 'comercial' | 'off-grid' | 'acessorio'
type PowerRange = 'all' | '3' | '5' | '7' | '10+'
type PriceRange = 'all' | '0-5000' | '5000-10000' | '10000-20000' | '20000+'

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'residencial', label: 'Residencial' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'off-grid', label: 'Off-Grid' },
  { value: 'acessorio', label: 'Acessórios' },
]

const powerRanges: { value: PowerRange; label: string }[] = [
  { value: 'all', label: 'Todas as potências' },
  { value: '3', label: '3 kWh' },
  { value: '5', label: '5 kWh' },
  { value: '7', label: '7 kWh' },
  { value: '10+', label: '10 kWh+' },
]

const priceRanges: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'Todos os preços' },
  { value: '0-5000', label: 'Até R$ 5.000' },
  { value: '5000-10000', label: 'R$ 5.000 - R$ 10.000' },
  { value: '10000-20000', label: 'R$ 10.000 - R$ 20.000' },
  { value: '20000+', label: 'Acima de R$ 20.000' },
]

const brands = ['all', 'LONGi', 'Canadian Solar', 'Jinko Solar', 'Growatt', 'Enphase', 'InforSolar']

export default function ProdutosPage() {
  const [category, setCategory] = useState<Category>('all')
  const [power, setPower] = useState<PowerRange>('all')
  const [priceRange, setPriceRange] = useState<PriceRange>('all')
  const [brand, setBrand] = useState('all')
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const { addItem } = useCart()
  const sectionRef = useRef<HTMLDivElement>(null)

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (category !== 'all' && product.category !== category) return false

      // Power filter
      if (power !== 'all') {
        if (power === '10+' && product.powerValue < 10) return false
        if (power !== '10+' && product.powerValue !== parseInt(power)) return false
      }

      // Price filter
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number)
        if (priceRange === '20000+') {
          if (product.price < 20000) return false
        } else {
          if (product.price < min || product.price > max) return false
        }
      }

      // Brand filter
      if (brand !== 'all' && product.brand !== brand) return false

      return true
    })
  }, [category, power, priceRange, brand])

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
  }, [filteredProducts])

  const handleAddToCart = (product: Product) => {
    addItem(product)
    toast.success('Produto adicionado ao carrinho!', {
      description: product.name,
      action: {
        label: 'Ver carrinho',
        onClick: () => window.location.href = '/carrinho'
      }
    })
  }

  const clearFilters = () => {
    setCategory('all')
    setPower('all')
    setPriceRange('all')
    setBrand('all')
  }

  const hasActiveFilters = category !== 'all' || power !== 'all' || priceRange !== 'all' || brand !== 'all'

  return (
    <div className="min-h-screen pt-20 bg-[var(--color-bg)]">
      {/* Header */}
      <div className="bg-[var(--color-secondary)] py-12 mb-8">
        <div className="container mx-auto px-4">
          <h1 
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Nossos Produtos
          </h1>
          <p className="text-gray-300">
            Encontre a solução ideal de energia solar para sua necessidade
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFiltersOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-3 rounded-xl font-medium"
          >
            <Filter className="w-5 h-5" />
            Filtros
            {hasActiveFilters && (
              <span className="w-5 h-5 bg-[var(--color-primary)] text-white text-xs rounded-full flex items-center justify-center">
                !
              </span>
            )}
          </button>

          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 
                  className="text-lg font-bold text-[var(--color-secondary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Filtros
                </h2>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[var(--color-primary)] hover:underline"
                  >
                    Limpar filtros
                  </button>
                )}
              </div>

              {/* Category */}
              <div className="mb-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-3">Tipo</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={category === cat.value}
                        onChange={() => setCategory(cat.value)}
                        className="w-4 h-4 text-[var(--color-primary)] border-gray-300 focus:ring-[var(--color-primary)]"
                      />
                      <span className="text-[var(--color-text)]">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Power */}
              <div className="mb-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-3">Potência</h3>
                <div className="space-y-2">
                  {powerRanges.map((p) => (
                    <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="power"
                        checked={power === p.value}
                        onChange={() => setPower(p.value)}
                        className="w-4 h-4 text-[var(--color-primary)] border-gray-300 focus:ring-[var(--color-primary)]"
                      />
                      <span className="text-[var(--color-text)]">{p.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-3">Marca</h3>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b === 'all' ? 'Todas as marcas' : b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="mb-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-3">Faixa de Preço</h3>
                <div className="space-y-2">
                  {priceRanges.map((p) => (
                    <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={priceRange === p.value}
                        onChange={() => setPriceRange(p.value)}
                        className="w-4 h-4 text-[var(--color-primary)] border-gray-300 focus:ring-[var(--color-primary)]"
                      />
                      <span className="text-[var(--color-text)]">{p.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filters Drawer */}
          {isMobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFiltersOpen(false)} />
              <div className="absolute right-0 top-0 h-full w-80 bg-white p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 
                    className="text-lg font-bold text-[var(--color-secondary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Filtros
                  </h2>
                  <button onClick={() => setIsMobileFiltersOpen(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[var(--color-primary)] hover:underline mb-6 block"
                  >
                    Limpar filtros
                  </button>
                )}

                {/* Category */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[var(--color-text)] mb-3">Tipo</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category-mobile"
                          checked={category === cat.value}
                          onChange={() => setCategory(cat.value)}
                          className="w-4 h-4 text-[var(--color-primary)]"
                        />
                        <span className="text-[var(--color-text)]">{cat.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Power */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[var(--color-text)] mb-3">Potência</h3>
                  <div className="space-y-2">
                    {powerRanges.map((p) => (
                      <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="power-mobile"
                          checked={power === p.value}
                          onChange={() => setPower(p.value)}
                          className="w-4 h-4 text-[var(--color-primary)]"
                        />
                        <span className="text-[var(--color-text)]">{p.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[var(--color-text)] mb-3">Marca</h3>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                  >
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b === 'all' ? 'Todas as marcas' : b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[var(--color-text)] mb-3">Faixa de Preço</h3>
                  <div className="space-y-2">
                    {priceRanges.map((p) => (
                      <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="price-mobile"
                          checked={priceRange === p.value}
                          onChange={() => setPriceRange(p.value)}
                          className="w-4 h-4 text-[var(--color-primary)]"
                        />
                        <span className="text-[var(--color-text)]">{p.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full bg-[var(--color-primary)] text-white py-3 rounded-xl font-semibold"
                >
                  Ver {filteredProducts.length} produtos
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div ref={sectionRef} className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[var(--color-muted)]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <p className="text-[var(--color-muted)] mb-4">
                  Nenhum produto encontrado com os filtros selecionados.
                </p>
                <button
                  onClick={clearFilters}
                  className="text-[var(--color-primary)] font-medium hover:underline"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-on-scroll opacity-0 bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] card-hover group"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {/* Image */}
                    <Link href={`/produto/${product.id}`} className="block relative aspect-[4/3] bg-gray-100 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.badge && (
                        <span className="absolute top-4 left-4 bg-[var(--color-primary)] text-white px-3 py-1 rounded-full text-sm font-medium">
                          {product.badge}
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="absolute top-4 right-4 bg-[var(--color-accent)] text-[var(--color-on-accent)] px-3 py-1 rounded-full text-sm font-medium">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      )}
                    </Link>

                    {/* Content */}
                    <div className="p-5">
                      <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">
                        {product.brand}
                      </span>
                      <Link href={`/produto/${product.id}`}>
                        <h3 
                          className="text-lg font-bold text-[var(--color-secondary)] mt-1 mb-2 hover:text-[var(--color-primary)] transition-colors line-clamp-1"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-[var(--color-muted)] mb-4 line-clamp-2">
                        {product.shortDescription}
                      </p>

                      {/* Price */}
                      <div className="mb-4">
                        {product.originalPrice && (
                          <span className="text-sm text-[var(--color-muted)] line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                        <p className="text-2xl font-bold text-[var(--color-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                          {formatPrice(product.price)}
                        </p>
                        <span className="text-xs text-[var(--color-muted)]">
                          ou 12x de {formatPrice(product.price / 12)} sem juros
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white py-3 rounded-lg font-medium transition-colors"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Adicionar
                        </button>
                        <a
                          href={`https://wa.me/5511999999999?text=Olá! Tenho dúvidas sobre o ${encodeURIComponent(product.name)}. Pode me ajudar?`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 flex items-center justify-center bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] rounded-lg transition-colors"
                          title="Dúvidas? WhatsApp"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
