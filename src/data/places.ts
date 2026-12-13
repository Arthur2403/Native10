export interface Place {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  rating: number;
}

export const PLACES: Place[] = [
  {
    id: 'synevyr',
    title: 'Озеро Синевир',
    category: 'Озера',
    location: 'Закарпаття, Міжгірський район',
    description:
      'Найбільше гірське озеро України з кришталево чистою водою, оточене смерековими лісами та легендарним островом посеред води.',
    imageUrl:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
  },
  {
    id: 'hoverla',
    title: 'Гора Говерла',
    category: 'Гори',
    location: 'Карпати, Івано-Франківська область',
    description:
      'Найвища вершина України (2061 м) з панорамними краєвидами на Чорногірський хребет і маркованими стежками для новачків.',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
  },
  {
    id: 'kamianets',
    title: "Кам'янець-Подільська фортеця",
    category: 'Замки',
    location: "Кам'янець-Подільський, Хмельницька область",
    description:
      "Середньовічна фортеця XIV століття на скелястому острові, що охороняє в'їзд до старого міста.",
    imageUrl:
      'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
  },
  {
    id: 'oleshkiv',
    title: 'Олешківські піски',
    category: 'Природа',
    location: 'Херсонська область',
    description:
      'Найбільша піщана пустеля Європи з унікальними барханами, сосновими насадженнями та маршрутами для квадроциклів.',
    imageUrl:
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
  },
  {
    id: 'dnister',
    title: 'Дністровський каньйон',
    category: 'Природа',
    location: 'Тернопільська область',
    description:
      'Одна з найглибших каньйонських долин Європи з бірюзовою водою, скелями та оглядовими майданчиками.',
    imageUrl:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
  },
  {
    id: 'palanok',
    title: 'Замок Паланок',
    category: 'Замки',
    location: 'Мукачево, Закарпатська область',
    description:
      'Замок-фортеця на вулканічному пагорбі з музеєм історії та краєвидом на Мукачево.',
    imageUrl:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
  },
];

export function getPlaceById(id: string): Place | undefined {
  return PLACES.find((place) => place.id === id);
}
