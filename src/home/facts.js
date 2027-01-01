// What search engines read about Bonia beside the page itself (schema.org). Only what the page says too, so the prices
// come from copy.js. No rating and no FAQ markup: Google shows neither for a page like this.
import { LINKS, PRICING } from './copy.js'

const ORG = 'https://bonia.vn/#org'
const number = (price) => price.replace(/[^\d]/g, '')

export const facts = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': ORG, name: 'Bonia', legalName: 'Công ty TNHH Duy Nhiên Investment', url: 'https://bonia.vn/', logo: 'https://bonia.vn/logo-mark.png', taxID: '0319376631',
      address: { '@type': 'PostalAddress', streetAddress: '120 N2 Mega Village, Đường Võ Chí Công, phường Long Trường', addressLocality: 'Thành phố Hồ Chí Minh', addressCountry: 'VN' },
      founder: [{ '@type': 'Person', name: 'Nguyễn Duy' }, { '@type': 'Person', name: 'Bùi Hoàng Ngọc Dũng' }],
      sameAs: [LINKS.appStore, LINKS.playStore, 'https://www.tiktok.com/@boniaai'],
    },
    { '@type': 'WebSite', '@id': 'https://bonia.vn/#site', url: 'https://bonia.vn/', name: 'Bonia', inLanguage: 'vi', publisher: { '@id': ORG } },
    {
      '@type': 'SoftwareApplication', name: 'Bonia', url: 'https://bonia.vn/', inLanguage: 'vi', applicationCategory: 'BusinessApplication', operatingSystem: 'iOS, Android',
      description: 'Trợ lý AI nghe điện thoại và trả lời tin nhắn khách hàng bằng tiếng Việt, 24/7, trên chính số điện thoại, Zalo OA và WhatsApp đang dùng.',
      publisher: { '@id': ORG }, installUrl: [LINKS.appStore, LINKS.playStore],
      offers: PRICING.plans.map((p) => ({ '@type': 'Offer', name: p.id === 'free' ? 'Bonia Miễn phí' : p.name, price: number(p.price), priceCurrency: 'VND', description: [p.who, p.minutes].filter(Boolean).join(', ') })),
    },
  ],
}
