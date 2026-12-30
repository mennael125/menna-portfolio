// Keep platform filters tied to documented projects and identifiable stores.
export const filters = {
  'All': [],
  'Salla & Zid': ['Salla', 'Zid'],
  'WordPress & WooCommerce': ['WordPress', 'WooCommerce'],
  'Shopify': ['Shopify'],
}

export const projects = [
  {
    id: 'yag-and-more', name: 'Y&G', platform: 'Salla',
    url: 'https://yagandmore.com/ar',
    category: 'Custom store pages',
    description: 'I coded two pages for YAG & MORE on Salla. One introduces the brand to shoppers. The other explains wholesale ordering for cafés and retailers.',
    pages: [
      ['About the brand', 'https://yagandmore.com/من-نحن/page-168851512'],
      ['Wholesale & cafés', 'https://yagandmore.com/مبيعات-الجملة-والمقاهي/page-628093482'],
    ],
  },
  {
    id: 'al-bashawry', name: 'Al-Bashawry', platform: 'Laravel',
    url: 'https://albashawri.com.sa/',
    category: 'Eyewear store updates',
    description: 'At Insight, I worked within Al-Bashawry’s existing Laravel codebase to make front-end changes to the eyewear store.',
  },
  {
    id: 'grinners', name: 'Grinners', platform: 'WordPress',
    url: 'https://grinners.ai/',
    category: 'Interactive agency site',
    description: 'I built the WordPress website for Grinners, a digital marketing agency, and developed interactive sections for its homepage.',
  },
  {
    id: 'sia-and-co', name: 'Sial & Co.', platform: 'WordPress',
    url: 'https://sialandco.sa/',
    category: 'Bespoke interiors',
    description: 'Sial & Co. presents its made-to-order furniture, woodwork and interior finishes alongside examples of completed projects.',
  },
  {
    id: 'laperle-luxe', name: 'Laperle Luxe', platform: 'Shopify',
    url: 'https://laperleluxe.com/ar',
    category: 'Abaya collections',
    description: 'This Arabic storefront groups abayas by style and collection so shoppers can browse new arrivals or explore a particular look.',
  },
  {
    id: 'shader', name: 'Shader', platform: 'Salla',
    url: 'https://shader.sa/',
    category: 'Sizing & store locations',
    description: 'Shoppers can compare abaya measurements by size, find answers to common questions and locate a nearby branch.',
    pages: [
      ['Size guide', 'https://shader.sa/جدول-القياسات/page-316968460'],
      ['FAQs', 'https://shader.sa/الأسئلة-الشائعة/page-273870754'],
      ['Branches', 'https://shader.sa/فروعنا/page-1576576261'],
    ],
  },
  {
    id: 'insight', name: 'Insightegy', platform: 'WordPress',
    url: 'https://insightegy.com/',
    category: 'Agency portfolio',
    description: 'I worked on the Insightegy website, where the agency showcases its marketing services and client projects.',
  },
  {
    id: 'alghafa', name: 'Alghafatr', platform: 'Shopify',
    url: 'https://alghafatr.com/',
    category: 'Food & drink store',
    description: 'The store brings coffee, tea, chocolates and sweets together in one catalog. Shoppers can also browse by brand.',
  },
  {
    id: 'diyar', name: 'Diyar', platform: 'Odoo',
    url: 'https://www.diyar-sa.com/',
    category: 'Product catalog',
    description: 'I customized the Odoo interface for Diyar, a supplier of doors for residential and commercial projects.',
  },
  {
    id: 'asayel-horses', name: 'Asayel Horses', platform: 'Salla',
    url: 'https://asayelhorses.com/',
    category: 'About & contact pages',
    description: 'The store introduces the equestrian brand and gives customers a way to ask about products and orders.',
    pages: [
      ['About the store', 'https://asayelhorses.com/من-نحن/page-523088304'],
      ['Contact page', 'https://asayelhorses.com/تواصل-معنا/page-987234226'],
    ],
  },
  {
    id: 'mig-law-firm', name: 'MIG Law Firm', platform: 'WordPress',
    url: 'https://miglawfirm.com/',
    category: 'Legal services',
    description: 'Visitors can explore the Riyadh law firm’s practice areas and request a legal consultation.',
  },
  {
    id: 'sarm', name: 'Sarmdia', platform: 'WordPress',
    url: 'https://sarmdia.sa/',
    category: 'Marketing services',
    description: 'Sarmdia introduces its digital marketing and e-commerce services and gives prospective clients a way to get in touch.',
  },
]

// The portfolio owner provided these names. Only matching gallery entries open previews.
export const credits = [
  'Al-Arrab', 'Al-Qadiya Al-Ghamida', 'Aseel Al-Khail', 'Beit Al-Jawzaa',
  'BGM Auto Parts', 'Caffini', 'City Sent', 'Coffee Curve', 'Dahra',
  'Ebtikar Al-Rawaeh', 'For You', 'Ghazi Perfumes', 'Hamtaro',
  'Malath Medical Care', 'Mashaleh', 'Nectar', 'Ordered', 'Provera',
  'Q Oud', 'Rahwa', 'Snoopy', 'Todo', 'Y&G',
]

export function projectsByFilter(filter) {
  return projects.filter(({ platform }) => !filters[filter].length || filters[filter].includes(platform))
}
