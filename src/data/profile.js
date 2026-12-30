import { media } from '../data/media'
export const profile = {
  name: 'Menna El-Sobky',
  websiteCount: '1,500',
  email: 'mennaprog2@gmail.com',
  whatsapp: 'https://wa.me/201006959300',
  cv: media('/documents/menna-el-sobky-cv.pdf'),
  certificate: media('/documents/acpc-icpc.pdf'),
}

// Main navigation and page order. The contact footer has a dedicated CTA.
export const sections = ['Home', 'About', 'Experience', 'Skills', 'Projects']
