import type { DestinationItem } from '@/types/destination';

export const CATEGORIES = ['Усі', 'Гори', 'Озера', 'Замки', 'Природа'] as const;

export type Category = (typeof CATEGORIES)[number];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'lake-synevir',
    title: 'Озеро Синевир',
    category: 'Озера',
    location: 'Закарпаття, Міжгірський район',
    rating: 4.9,
    description:
      'Найбільше гірське озеро України з кришталево чистою водою, оточене смерековими лісами та легендарним островом посеред води.',
    imageUrl:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'hoverla',
    title: 'Говерла',
    category: 'Гори',
    location: 'Карпати, Івано-Франківська область',
    rating: 4.8,
    description:
      'Найвища вершина України (2061 м) з панорамними краєвидами на Чорногірський хребет і маркованими стежками для новачків.',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'kamianets-fortress',
    title: "Кам'янець-Подільська фортеця",
    category: 'Замки',
    location: "Кам'янець-Подільський, Хмельницька область",
    rating: 4.7,
    description:
      "Середньовічна фортеця XIV століття на скелястому острові, що охороняє в'їзд до старого міста.",
    imageUrl:
      'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'oleshky-sands',
    title: 'Олешківські піски',
    category: 'Природа',
    location: 'Херсонська область',
    rating: 4.5,
    description:
      'Найбільша піщана пустеля Європи з унікальними барханами, сосновими насадженнями та маршрутами для квадроциклів.',
    imageUrl:
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 'dnister-canyon',
    title: 'Дністровський каньйон',
    category: 'Природа',
    location: 'Тернопільська область',
    rating: 4.8,
    description:
      'Одна з найглибших каньйонських долин Європи з бірюзовою водою, скелями та оглядовими майданчиками.',
    imageUrl:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 'palanok-castle',
    title: 'Замок Паланок',
    category: 'Замки',
    location: 'Мукачево, Закарпатська область',
    rating: 4.6,
    description:
      'Замок-фортеця на вулканічному пагорбі з музеєм історії та краєвидом на Мукачево.',
    imageUrl:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 'shatsk-lakes',
    title: 'Шацькі озера',
    category: 'Озера',
    location: 'Волинська область',
    rating: 4.8,
    description:
      'Національний парк із понад 20 озер, піщаними пляжами та сосновими борами — ідеальний для відпочинку влітку.',
    imageUrl:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 'bukovel',
    title: 'Буковель',
    category: 'Гори',
    location: 'Поляниця, Івано-Франківська область',
    rating: 4.7,
    description:
      'Найбільший гірськолижний курорт України: понад 60 трас, сучасні підйомники та літні активності.',
    imageUrl:
      'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
];
