import portrait from '../Assets/Images/photo.jpeg';
import learningPlatformImage from '../Assets/Images/Screenshot 2026-12-09 140020.png';
import illuminateImage from '../Assets/Images/Screenshot 2026-12-09 140054.png';
import animeGalleryImage from '../Assets/Images/Screenshot 2026-12-09 140127.png';
import qrCodeMasterImage from '../Assets/Images/Screenshot 2026-12-09 140146.png';

export const profile = {
  name: 'Aashish',
  initials: 'AS',
  role: 'Independent designer & developer',
  location: 'Birgunj',
  email: 'aashish143744@gmail.com',
  whatsapp: '+9779765889126',
  portrait,
  availability: 'Available for select projects',
  social: {
    facebook: 'https://www.facebook.com/aashish.chaudhary.876116',
    instagram: 'https://www.instagram.com',
    linkedin: 'https://www.linkedin.com/in/aashish-chaudhary-45a7a63ab/',
    github: 'https://github.com/Aashish-Chaudhary-1437',
  },
};

export const projects = [
  {
    id: '01',
    title: 'Digital Learning Platform',
    type: 'Education · Web app',
    year: '',
    url: 'https://digital-learning-platform-2bls.vercel.app/',
    tone: 'peach',
    mark: '☺',
    image: learningPlatformImage,
    imageAlt: 'BIM digital learning platform with course resources and syllabus navigation',
    note: 'A learning hub for BIM notes, syllabi, and question banks.',
  },
  {
    id: '02',
    title: 'Illuminate',
    type: 'Portfolio · Web design',
    year: '',
    url: 'https://first-animated-website-eight.vercel.app/',
    tone: 'blue',
    mark: '✳',
    image: illuminateImage,
    imageAlt: 'Illuminate portfolio page with creative technology messaging and navigation',
    note: 'A portfolio experience bringing creative and technical work together.',
  },
  {
    id: '03',
    title: 'Anime Gallery',
    type: 'Interactive gallery · Web',
    year: '',
    url: 'https://carousel-animation-drab.vercel.app/',
    tone: 'green',
    mark: 'field notes',
    image: animeGalleryImage,
    imageAlt: 'Anime artwork displayed in a dark image carousel',
    note: 'An immersive carousel showcasing favorite anime moments.',
  },
  {
    id: '04',
    title: 'QR Code Master',
    type: 'Utility app · Web development',
    year: '',
    url: 'https://qr-generator-one-rose.vercel.app/',
    tone: 'lilac',
    mark: '◒',
    image: qrCodeMasterImage,
    imageAlt: 'QR Code Master app with QR code generator and decoder panels',
    note: 'Create QR codes from text and decode them from image uploads.',
  },
];

export const services = [
  'Brand identity',
  'Digital design',
  'Art direction',
  'Creative development',
  'Good conversation',
];
