import profileImg from '../assets/profile.png'

// Listado centralizado de URLs de imágenes de internet
export const IMAGE_URLS = [
  'https://picsum.photos/id/1018/800/600',
  'https://picsum.photos/id/1015/800/600',
  'https://picsum.photos/id/1025/800/600',
  'https://picsum.photos/id/1039/800/600',
  'https://picsum.photos/id/1043/800/600',
  'https://picsum.photos/id/1060/800/600',
]

export const AVATAR_URL = profileImg

export const USER_PROFILE = {
  username: 'alexis.dev',
  name: 'Alexis González',
  avatar: AVATAR_URL,
  bio: 'Quien lee las descripciones de aqui blah blah vlah',
  followers: 1280,
  following: 245,
}

export const POSTS = [
  {
    id: 1,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[0],
    location: 'Sierra Norte',
    caption: 'Post 1 las montañotas.',
    likes: 124,
    date: 'Hace 2 horas',
    comments: [
      { user: 'sofia.ui', text: 'Ta perron' },
      { user: 'carlos.js', text: 'Ta perron x2' },
    ],
  },
  {
    id: 2,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[1],
    location: 'Valle del Río',
    caption: 'Ta helao aqui',
    likes: 89,
    date: 'Hace 5 horas',
    comments: [
      { user: 'maria.dev', text: 'gpi' },
    ],
  },
  {
    id: 3,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[2],
    location: 'En casa',
    caption: 'ese we!',
    likes: 231,
    date: 'Ayer',
    comments: [
      { user: 'diego.ux', text: 'ta feo' },
      { user: 'ana.vue', text: 'de donde lo sacaste alb' },
    ],
  },
  {
    id: 4,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[3],
    location: 'Cascada Verde',
    caption: 'Aqui se agarro a chingadazo mi abuelo',
    likes: 156,
    date: 'Hace 2 días',
    comments: [
      { user: 'luis.css', text: 'un grande el abue' },
    ],
  },
  {
    id: 5,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[4],
    location: 'Mirador Alto',
    caption: 'ptm mañana es lunes',
    likes: 97,
    date: 'Hace 4 días',
    comments: [
      { user: 'sofia.ui', text: 'donde es?' },
    ],
  },
  {
    id: 6,
    author: USER_PROFILE.username,
    avatar: AVATAR_URL,
    imageUrl: IMAGE_URLS[5],
    location: 'Café Central',
    caption: '10 de estos y un pericazo',
    likes: 178,
    date: 'Hace 1 semana',
    comments: [
      { user: 'carlos.js', text: 'mi tio se murio de eso' },
    ],
  },
]
