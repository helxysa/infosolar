'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, ArrowRight } from 'lucide-react'
import { getFeaturedProducts, formatPrice } from '@/lib/products'
import { useCart } from '@/contexts/cart-context'
import { toast } from 'sonner'

export function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null)
  const { addItem } = useCart()
  const featuredProducts = getFeaturedProducts()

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

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
    addItem(product)
    toast.success('Produto adicionado ao carrinho!', {
      description: product.name,
      action: {
        label: 'Ver carrinho',
        onClick: () => window.location.href = '/carrinho'
      }
    })
  }

  return (
    <section 
      ref={sectionRef}
      className="py-16 lg:py-24 bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 animate-on-scroll opacity-0">
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold text-[var(--color-secondary)] mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Produtos em Destaque
            </h2>
            <p className="text-[var(--color-muted)] max-w-xl">
              Conheça nossos kits mais vendidos com a melhor relação custo-benefício do mercado
            </p>
          </div>
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-medium transition-colors"
          >
            Ver todos os produtos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-on-scroll opacity-0 bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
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
                    className="text-lg font-bold text-[var(--color-secondary)] mt-1 mb-2 hover:text-[var(--color-primary)] transition-colors"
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
                    href={`https://wa.me/5511999999999?text=Olá! Tenho interesse no ${encodeURIComponent(product.name)}. Pode me dar mais informações?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 flex items-center justify-center bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] rounded-lg transition-colors"
                    title="Tirar dúvidas no WhatsApp"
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
      </div>
    </section>
  )
}
