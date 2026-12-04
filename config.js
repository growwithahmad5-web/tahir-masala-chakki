// Edit contact details here. Leave a value empty ('') to hide it on the site.
export const CONFIG = {
  brand: 'Tahir Masala',
  whatsappNumber: '923002612778', // international format, digits only
  whatsappDisplay: '0300-2612778',
  phone: '021-32620195',
  phoneHref: '+922132620195',
  email: '', // not provided yet
  instagram: 'https://www.instagram.com/tahirmasala.pk/',
  facebook: 'https://www.facebook.com/p/Tahir-masala-100063813023828/',
  branches: [
    { name: 'Branch 1', address: 'Tahir Masala & Chaki, V248+W7H, Amil Rd, Aram Bagh, Karachi, Pakistan', plus: 'V248+W7H Amil Rd, Aram Bagh, Karachi' },
    { name: 'Branch 2', address: 'Tahir Masala, V3C5+G6Q, Noor Masjid Rd, Block 2, P.E.C.H.S., Karachi, Pakistan', plus: 'V3C5+G6Q Noor Masjid Rd, Block 2, P.E.C.H.S., Karachi' },
  ],
}
export const waLink = (text = '') =>
  `https://wa.me/${CONFIG.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
