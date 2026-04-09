import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

const footerLinks = {
  institucional: [
    { href: '/admin/login', label: 'Área da loja' },
    { href: '/sobre', label: 'Sobre Nós' },
    { href: '/como-funciona', label: 'Como Funciona' },
    { href: '/parceiros', label: 'Seja Parceiro' },
    { href: '/blog', label: 'Blog' },
    { href: '/trabalhe-conosco', label: 'Trabalhe Conosco' },
  ],
  produtos: [
    { href: '/produtos?categoria=residencial', label: 'Kit Residencial' },
    { href: '/produtos?categoria=comercial', label: 'Kit Comercial' },
    { href: '/produtos?categoria=off-grid', label: 'Kit Off-Grid' },
    { href: '/produtos?categoria=acessorio', label: 'Acessórios' },
  ],
  atendimento: [
    { href: '/conta/pedidos', label: 'Meus pedidos' },
    { href: '/faq', label: 'Perguntas Frequentes' },
    { href: '/garantia', label: 'Garantia' },
    { href: '/instalacao', label: 'Instalação' },
    { href: '/financiamento', label: 'Financiamento' },
    { href: '/contato', label: 'Fale Conosco' },
  ],
}

const socialLinks = [
  { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
  { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
  { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="bg-[var(--color-brand-blue-darker)] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-start gap-3 mb-4">
              <BrandLogo />
              <span className="flex flex-col" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="font-bold text-lg text-white leading-tight">InforSolar</span>
                <span className="text-xs font-medium text-[var(--color-brand-tagline)] leading-tight mt-0.5">
                  Energia Solar Off-Grid e On-Grid
                </span>
              </span>
            </Link>
            <ul className="text-gray-200 mb-4 max-w-sm space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="text-[var(--color-brand-tagline)] shrink-0" aria-hidden>•</span>
                <span>Há 9 anos produzindo energia limpa.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-brand-tagline)] shrink-0" aria-hidden>•</span>
                <span>Atuação vital na preservação do meio ambiente.</span>
              </li>
            </ul>
            <p className="text-gray-300 mb-6 max-w-sm">
              Transformando a luz do sol em economia real para sua casa ou empresa. 
              Soluções completas em energia solar com tecnologia de ponta e suporte especializado.
            </p>
            
            {/* Contato */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-[var(--color-brand-tagline)] shrink-0" />
                <span>Av. Paulista, 1000 - São Paulo, SP</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-[var(--color-brand-tagline)] shrink-0" />
                <span>(11) 9 9999-9999</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-[var(--color-brand-tagline)] shrink-0" />
                <span>contato@solarsolutions.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-5 h-5 text-[var(--color-brand-tagline)] shrink-0" />
                <span>Seg-Sex: 8h às 18h | Sáb: 9h às 13h</span>
              </div>
            </div>
          </div>

          {/* Links Institucionais */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-display)' }}>
              Institucional
            </h4>
            <ul className="space-y-2">
              {footerLinks.institucional.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-[var(--color-brand-tagline)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Produtos */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-display)' }}>
              Produtos
            </h4>
            <ul className="space-y-2">
              {footerLinks.produtos.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-[var(--color-brand-tagline)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Atendimento */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-display)' }}>
              Atendimento
            </h4>
            <ul className="space-y-2">
              {footerLinks.atendimento.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-[var(--color-brand-tagline)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} InforSolar. Todos os direitos reservados. 
            CNPJ: 00.000.000/0001-00
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-[var(--color-brand-blue)] rounded-full flex items-center justify-center transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
