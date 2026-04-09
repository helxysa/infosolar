// Dados mockados dos produtos InforSolar
export interface Product {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  category: 'residencial' | 'comercial' | 'off-grid' | 'acessorio'
  power: string // ex: "3kWh", "5kWh", etc.
  powerValue: number // valor numérico para filtros
  description: string
  shortDescription: string
  specs: {
    potencia: string
    eficiencia: string
    dimensoes: string
    garantia: string
    tensao: string
    peso?: string
    certificacoes?: string
  }
  featured?: boolean
  badge?: string
}

export const products: Product[] = [
  {
    id: 'kit-solar-3kwh-residencial',
    name: 'Kit Solar 3kWh Residencial',
    brand: 'LONGi',
    price: 5990,
    originalPrice: 6990,
    image: '/products/kit-3kwh.jpg',
    category: 'residencial',
    power: '3kWh',
    powerValue: 3,
    description: 'Kit completo de energia solar para residências de pequeno porte. Ideal para casas com consumo médio de até 300 kWh/mês. Inclui painéis LONGi de alta eficiência, inversor, estrutura de fixação e todos os cabos necessários.',
    shortDescription: 'Kit ideal para casas pequenas com consumo até 300 kWh/mês',
    specs: {
      potencia: '3.000 Wp',
      eficiencia: '21.3%',
      dimensoes: '6 painéis de 1722 x 1134 mm',
      garantia: '25 anos nos painéis, 10 anos no inversor',
      tensao: '220V Monofásico',
      peso: '120 kg (total)',
      certificacoes: 'INMETRO, IEC 61215, IEC 61730'
    },
    featured: true,
    badge: 'Mais Vendido'
  },
  {
    id: 'kit-solar-5kwh-residencial',
    name: 'Kit Solar 5kWh Residencial',
    brand: 'Canadian Solar',
    price: 8490,
    originalPrice: 9490,
    image: '/products/kit-5kwh.jpg',
    category: 'residencial',
    power: '5kWh',
    powerValue: 5,
    description: 'Kit de energia solar para residências de médio porte. Perfeito para casas com consumo entre 400 e 500 kWh/mês. Painéis Canadian Solar com tecnologia PERC de última geração.',
    shortDescription: 'Para casas médias com consumo de 400-500 kWh/mês',
    specs: {
      potencia: '5.000 Wp',
      eficiencia: '21.5%',
      dimensoes: '10 painéis de 1722 x 1134 mm',
      garantia: '25 anos nos painéis, 12 anos no inversor',
      tensao: '220V Monofásico/Bifásico',
      peso: '200 kg (total)',
      certificacoes: 'INMETRO, IEC 61215, IEC 61730, MCS'
    },
    featured: true,
    badge: 'Economia Garantida'
  },
  {
    id: 'kit-solar-7kwh-premium',
    name: 'Kit Solar 7kWh Premium',
    brand: 'Jinko Solar',
    price: 11990,
    originalPrice: 13990,
    image: '/products/kit-7kwh.jpg',
    category: 'residencial',
    power: '7kWh',
    powerValue: 7,
    description: 'Kit premium de alta performance para residências com maior consumo. Tecnologia Tiger Neo da Jinko Solar com células N-type para máxima geração de energia.',
    shortDescription: 'Alta performance para casas com consumo elevado',
    specs: {
      potencia: '7.000 Wp',
      eficiencia: '22.6%',
      dimensoes: '12 painéis de 1762 x 1134 mm',
      garantia: '30 anos nos painéis, 12 anos no inversor',
      tensao: '220V/380V Bifásico/Trifásico',
      peso: '280 kg (total)',
      certificacoes: 'INMETRO, IEC 61215, IEC 61730, TUV'
    },
    featured: true,
    badge: 'Premium'
  },
  {
    id: 'kit-solar-10kwh-comercial',
    name: 'Kit Solar 10kWh Comercial',
    brand: 'LONGi Hi-MO',
    price: 16800,
    originalPrice: 18500,
    image: '/products/kit-10kwh.jpg',
    category: 'comercial',
    power: '10kWh',
    powerValue: 10,
    description: 'Solução comercial para pequenas e médias empresas. Painéis LONGi Hi-MO 5 com tecnologia bifacial para maior aproveitamento da luz solar.',
    shortDescription: 'Ideal para pequenas e médias empresas',
    specs: {
      potencia: '10.000 Wp',
      eficiencia: '22.8%',
      dimensoes: '18 painéis de 2094 x 1038 mm',
      garantia: '25 anos nos painéis, 10 anos no inversor',
      tensao: '380V Trifásico',
      peso: '450 kg (total)',
      certificacoes: 'INMETRO, IEC 61215, IEC 61730, TUV, MCS'
    },
    featured: false,
    badge: 'Comercial'
  },
  {
    id: 'microinversor-enphase-iq8',
    name: 'Microinversor Enphase IQ8',
    brand: 'Enphase',
    price: 2100,
    image: '/products/microinversor-enphase.jpg',
    category: 'acessorio',
    power: 'N/A',
    powerValue: 0,
    description: 'Microinversor de última geração com tecnologia Burst Mode. Permite geração mesmo em dias nublados e oferece monitoramento individual por painel.',
    shortDescription: 'Microinversor com monitoramento individual',
    specs: {
      potencia: '366W por unidade',
      eficiencia: '97.5%',
      dimensoes: '212 x 175 x 30 mm',
      garantia: '25 anos',
      tensao: '220V/240V',
      peso: '1.08 kg',
      certificacoes: 'INMETRO, IEC 62109, UL 1741'
    },
    featured: false
  },
  {
    id: 'inversor-growatt-5kw',
    name: 'Inversor Growatt 5kW',
    brand: 'Growatt',
    price: 3200,
    image: '/products/inversor-growatt.jpg',
    category: 'acessorio',
    power: '5kW',
    powerValue: 5,
    description: 'Inversor string de alta confiabilidade. Monitoramento via app ShinePhone com dados em tempo real de geração e consumo.',
    shortDescription: 'Inversor com monitoramento via aplicativo',
    specs: {
      potencia: '5.000W',
      eficiencia: '98.4%',
      dimensoes: '360 x 342 x 146 mm',
      garantia: '10 anos',
      tensao: '220V Monofásico',
      peso: '14 kg',
      certificacoes: 'INMETRO, IEC 62109, VDE'
    },
    featured: false
  },
  {
    id: 'kit-off-grid-5kwh-bateria',
    name: 'Kit Off-Grid 5kWh com Bateria',
    brand: 'Canadian Solar',
    price: 22500,
    image: '/products/kit-off-grid.jpg',
    category: 'off-grid',
    power: '5kWh',
    powerValue: 5,
    description: 'Sistema completo de energia solar independente da rede elétrica. Inclui baterias de lítio para armazenamento, ideal para áreas remotas ou backup de energia.',
    shortDescription: 'Sistema independente com armazenamento em bateria',
    specs: {
      potencia: '5.000 Wp + 10kWh bateria',
      eficiencia: '21.5% (painéis)',
      dimensoes: '10 painéis + 2 baterias 48V',
      garantia: '25 anos painéis, 10 anos baterias',
      tensao: '220V (saída)',
      peso: '350 kg (total)',
      certificacoes: 'INMETRO, IEC 61215, UN38.3'
    },
    featured: false,
    badge: 'Off-Grid'
  },
  {
    id: 'placa-avulsa-550w-bifacial',
    name: 'Placa Avulsa 550W Bifacial',
    brand: 'Jinko Solar',
    price: 890,
    image: '/products/placa-550w.jpg',
    category: 'acessorio',
    power: '550W',
    powerValue: 0.55,
    description: 'Painel solar bifacial de alta potência. Gera energia por ambos os lados, aumentando a produção em até 25% em instalações com superfície refletiva.',
    shortDescription: 'Painel bifacial para expansão do sistema',
    specs: {
      potencia: '550 Wp',
      eficiencia: '21.4%',
      dimensoes: '2274 x 1134 x 35 mm',
      garantia: '25 anos',
      tensao: '41.65V (Vmp)',
      peso: '28.6 kg',
      certificacoes: 'INMETRO, IEC 61215, IEC 61730'
    },
    featured: false
  },
  {
    id: 'suporte-estrutural-aluminio',
    name: 'Suporte Estrutural em Alumínio',
    brand: 'InforSolar',
    price: 340,
    image: '/products/suporte-aluminio.jpg',
    category: 'acessorio',
    power: 'N/A',
    powerValue: 0,
    description: 'Kit de suportes em alumínio anodizado para fixação de painéis em telhados cerâmicos, metálicos ou fibrocimento. Alta durabilidade e resistência à corrosão.',
    shortDescription: 'Kit de fixação para 1 painel solar',
    specs: {
      potencia: 'N/A',
      eficiencia: 'N/A',
      dimensoes: 'Ajustável para painéis até 2.2m',
      garantia: '15 anos',
      tensao: 'N/A',
      peso: '4 kg',
      certificacoes: 'NBR 6123 (ventos)'
    },
    featured: false
  }
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured)
}

export function getRelatedProducts(currentId: string, limit = 4): Product[] {
  const current = getProductById(currentId)
  if (!current) return products.slice(0, limit)
  
  return products
    .filter(p => p.id !== currentId && (p.category === current.category || p.brand === current.brand))
    .slice(0, limit)
}

export function formatPrice(price: number): string {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}

export function formatPriceShort(price: number): string {
  return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
}
