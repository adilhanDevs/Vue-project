export const topbarActions = ['Вход', 'Регистрация']

export const navGroups = [
  {
    label: 'Для охотников',
    items: ['Home Page', 'Home Page v2', 'Home Hotel', 'Home Tour Agency'],
  },
  {
    label: 'Для охотхозяйств',
    items: ['Hotel List', 'Hotel Map', 'Hotel Detail'],
  },
]

export const heroTabs = [
  {
    id: 'bases',
    label: 'Базы',
    fields: [
      { label: 'Локация', value: 'Куда вы собираетесь?', icon: 'map' },
      { label: 'Животные', value: 'На кого будет охота?', icon: 'paw' },
      { label: 'Заезд - Выезд', value: '14.04.2026 - 15.04.2026', icon: 'calendar' },
      { label: 'Гости', value: '1 Взрослый', icon: 'users' },
    ],
  },
  {
    id: 'hunt',
    label: 'Охота',
    fields: [
      { label: 'Локация', value: 'Куда вы собираетесь?', icon: 'map' },
      { label: 'От - До', value: '14.04.2026 - 15.04.2026', icon: 'calendar' },
    ],
  },
]

export const offers = [
  {
    region: 'Tverskaya Oblast',
    rating: '4.8',
    title: 'Test Hotel 2',
    price: '$150',
    image: 'https://www.figma.com/api/mcp/asset/fe94282f-36c0-4cb5-8b6e-3d67bf235531',
  },
  {
    region: 'Yaroslavskaya',
    rating: '4.9',
    title: 'Northern Peak Base',
    price: '$210',
    image: 'https://www.figma.com/api/mcp/asset/bbefa2a1-ab87-487d-986c-bdcb5047e291',
  },
  {
    region: 'Tverskaya Oblast',
    rating: '4.7',
    title: 'The Quiet Shore',
    price: '$180',
    image: 'https://www.figma.com/api/mcp/asset/5cfdc8fa-ea54-4e96-a287-d79ff30684d0',
  },
  {
    region: 'Moskovskaya',
    rating: '5.0',
    title: 'Wild Stream Lodge',
    price: '$280',
    image: 'https://www.figma.com/api/mcp/asset/90877c21-8dbc-47b7-8240-cde153d2a45e',
  },
]

export const locations = [
  {
    title: 'Tverskaya Oblast',
    subtitle: 'Marshlands & Deep Forests',
    image: 'https://www.figma.com/api/mcp/asset/afa43b22-239a-4100-91ae-73969a9574cc',
  },
  {
    title: 'Yaroslavskaya',
    subtitle: 'Rivers & Ancient Valleys',
    image: 'https://www.figma.com/api/mcp/asset/462450ed-c9a6-48b4-a9dd-b321b345e1bd',
  },
  {
    title: 'Moskovskaya',
    subtitle: 'The Elite Wild',
    image: 'https://www.figma.com/api/mcp/asset/4bd5facc-ec94-4562-99df-9dd06ae8122f',
  },
]

export const footerGroups = [
  {
    heading: 'Explore',
    links: ['About Us', 'Sustainability'],
  },
  {
    heading: 'Expeditions',
    links: ['Expeditions', 'Our Community'],
  },
  {
    heading: 'Legal',
    links: ['Terms of Service', 'Privacy'],
  },
]
