// Edit contact details here. Leave a value empty ('') to hide it on the site.
export const CONFIG = {
  brand: 'Tahir Masala',
  // WhatsApp ordering numbers (international format, digits only). The first one is the default.
  whatsappNumbers: [
    { number: '923002612778', display: '0300-2612778' },
    { number: '923212335803', display: '0321-2335803' },
  ],
  whatsappNumber: '923002612778', // default number (same as the first above)
  whatsappDisplay: '0300-2612778',
  phone: '021-32620195',
  phoneHref: '+922132620195',
  email: '', // not provided yet
  instagram: 'https://www.instagram.com/tahirmasala.pk/',
  facebook: 'https://www.facebook.com/p/Tahir-masala-100063813023828/',
  branches: [
    { name: 'Branch 1', address: 'Tahir Masala & Chaki, V248+W7H, Amil Rd, Aram Bagh, Karachi, Pakistan', mapQuery: 'V248+W7H Amil Rd, Aram Bagh, Karachi' },
    { name: 'Branch 2', address: 'Liberty Chowk, Commercial Area, Near Rahat Bakery, Karachi, Pakistan', mapQuery: 'Liberty Chowk, Commercial Area, Near Rahat Bakery, Karachi, Pakistan' },
  ],
}
export const waLink = (text = '', number = CONFIG.whatsappNumber) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
