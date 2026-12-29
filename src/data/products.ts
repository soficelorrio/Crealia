import { Product } from '../types';

// CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES
// Reemplazá estos valores con tus datos reales para activar los enlaces directos.
export const BRAND_CONFIG = {
  name: 'CREALIA',
  instagram: 'crealia___', // Tu usuario de Instagram (ej. @crealia___)
  whatsappNumber: '5491124962721', // Tu número de WhatsApp con código de país sin el "+" para el link de wa.me
  whatsappDisplay: '+54 9 11 2496-2721', // Formato estético para mostrar al usuario
  email: 'crealia25@gmail.com', // Tu correo electrónico de contacto
  defaultMessage: '¡Hola! Estoy visitando la web y me gustaría hacer una consulta.',
  productInquiryMessage: (productName: string) => 
    `¡Hola! Estoy interesada en la joya "${productName}" y me gustaría consultar su disponibilidad y precio.`
};

export const PRODUCTS: Product[] = [
  {
    id: 'choker-cosmo',
    name: 'Choker Cosmo Gold',
    category: 'necklace',
    description: 'Gargantilla tipo choker en versión dorada cálida, delicada y moderna, con un brillo sutil que enmarca el cuello con distinción.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_cosmo_dorado.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Tono dorado cálido', 'Diseño estilo choker', 'Largo adaptable de 130 cm', 'Brillo inalterable y cómodo para uso diario'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-cosmo-silver',
    name: 'Choker Cosmo Silver',
    category: 'necklace',
    description: 'Gargantilla tipo choker en versión plateada, delicada y moderna, con brillo sutil que enmarca el cuello.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_cosmo_silver.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Diseño estilo choker plateado', 'Largo adaptable de 130 cm', 'Brillo inalterable para uso diario'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-desire',
    name: 'Choker Desire',
    category: 'necklace',
    description: 'Choker sofisticado y femenino, diseñado para aportar un toque de elegancia y presencia a cualquier escote.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_desire.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Diseño delicado', 'Terminación pulida brillante', 'Ideal para usar solo o en capas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-sunshine',
    name: 'Choker Sunshine Gold',
    category: 'necklace',
    description: 'Choker radiante en versión dorada cálida con detalles luminosos que capturan la luz con calidez y energía.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_sunshine_dorado.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Tono dorado cálido y luminoso', 'Diseño sutil y versátil', 'Largo adaptable de 130 cm'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-sunshine-silver',
    name: 'Choker Sunshine Silver',
    category: 'necklace',
    description: 'Choker plateado minimalista y luminoso, inspirado en los destellos del sol con acabado brillante.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_sunshine_plateado.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Acabado plateado brillante', 'Estilo minimalista atemporal', 'Largo adaptable de 130 cm'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-night',
    name: 'Choker Night',
    category: 'necklace',
    description: 'Choker magnético y nocturno, diseñado para aportar sofisticación y misterio a tu escote.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_night.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Inspiración nocturna y moderna', 'Largo de 130 cm para múltiples amarres', 'Brillo sutil'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-night-gold',
    name: 'Choker Night Gold',
    category: 'necklace',
    description: 'Choker de cordón negro con dije geométrico de rombos concéntricos texturados en tono dorado cálido y terminaciones a juego.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_night_gold.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable dorado', 'Dije geométrico de rombos concéntricos martillados', 'Cordón negro de 130 cm para múltiples amarres', 'Terminación con cuentas doradas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-muse',
    name: 'Choker Muse',
    category: 'necklace',
    description: 'Choker de cordón negro con dije de doble corazón martillado en tono dorado cálido y terminaciones metálicas a juego.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_muse.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable dorado', 'Dije de doble corazón con textura martillada', 'Cordón negro de 130 cm para múltiples amarres', 'Terminación con cuentas doradas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-aloha-gold',
    name: 'Choker Aloha Gold',
    category: 'necklace',
    description: 'Choker de cordón negro con dije de estrella de mar en relieve dorado, con inspiración costera y un brillo cálido.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_aloha_platado.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable dorado', 'Dije de estrella de mar con detalle espiral en relieve', 'Cordón negro de 130 cm adaptable', 'Terminación con cuentas doradas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-aloha-silver',
    name: 'Choker Aloha Silver',
    category: 'necklace',
    description: 'Choker de cordón negro con dije de estrella de mar plateada en relieve, fresco y luminoso para cualquier temporada.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_aloha_plateada.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable plateado', 'Dije de estrella de mar con detalle espiral en relieve', 'Cordón negro de 130 cm adaptable', 'Terminación con cuentas plateadas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-kira',
    name: 'Choker Kira',
    category: 'necklace',
    description: 'Choker de cordón negro con dije geométrico triangular calado en tono plateado, minimalista y con impronta moderna.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_kira.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable plateado', 'Dije geométrico de líneas caladas', 'Cordón negro de 130 cm para múltiples amarres', 'Terminación con cuentas plateadas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-elite',
    name: 'Choker Elite',
    category: 'necklace',
    description: 'Choker de cordón negro con dije plateado de forma orgánica irregular y textura martillada, minimalista y sofisticado.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_elite.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable plateado', 'Dije orgánico irregular con textura martillada', 'Cordón negro de 130 cm para múltiples amarres', 'Terminación con cuentas plateadas'],
    dimensions: '130 cm'
  },
  {
    id: 'choker-solea',
    name: 'Choker Solea',
    category: 'necklace',
    description: 'Choker de cordón negro con dije de sol orgánico dorado con centro calado, luminoso y lleno de presencia.',
    pricePlaceholder: '$15.000',
    image: '/images/choker_solea.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable dorado', 'Dije de sol orgánico con centro calado', 'Cordón negro de 130 cm para múltiples amarres', 'Terminación con cuentas doradas'],
    dimensions: '130 cm'
  },
  {
    id: 'pulsera-ocean',
    name: 'Pulsera Ocean',
    category: 'bracelet',
    description: 'Pulsera plateada con dijes marinos (caracol, caballito de mar y concha marina), fresca y delicada para todos los días.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_ocean.jpg',
    details: ['Acero inoxidable', 'Dijes marinos con relieve detallado', 'Cierre seguro con extensor regulable', 'Ideal para usar todos los días'],
    dimensions: '18 cm'
  },
  {
    id: 'collar-demi',
    name: 'Collar Demi',
    category: 'necklace',
    description: 'Collar delicado con dije de estrella texturada y cadena eslabonada plateada, perfecto para complementar tu escote con armonía y brillo.',
    pricePlaceholder: '$15.000',
    image: '/images/collar_demi.jpg',
    details: ['Acero inoxidable', 'Dije de estrella con textura martillada', 'Cadena eslabonada con cierre seguro', 'Ideal para uso diario y layering'],
    dimensions: '38 cm + 5 cm de extensor'
  },
  {
    id: 'collar-flash',
    name: 'Collar Flash',
    category: 'necklace',
    description: 'Collar moderno y llamativo con un brillo único, pensado para darle un toque de energía a cualquier estilo.',
    pricePlaceholder: '$20.000',
    image: '/images/collar_flash.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Diseño exclusivo y enérgico', 'Terminación pulida brillante', 'Ideal para destacar tu look'],
    dimensions: '42 cm'
  },
  {
    id: 'collar-venom',
    name: 'Collar Venom',
    category: 'necklace',
    description: 'Collar con impronta de carácter y presencia distinguida, sofisticado y audaz.',
    pricePlaceholder: '$20.000',
    image: '/images/collar_venom.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Estilo con carácter y presencia', 'Acabado pulido de alta calidad', 'Combina fuerza y elegancia'],
    dimensions: '45 cm'
  },
  {
    id: 'collar-soul',
    name: 'Collar Soul',
    category: 'necklace',
    description: 'Collar delicado y sofisticado con un dije sutil lleno de significado, ideal para complementar tu esencia con elegancia atemporal.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_soul.jpg',
    imagePosition: 'object-bottom',
    details: ['Acero inoxidable', 'Dije delicado y significativo', 'Diseño fino y armonioso', 'Brillo inalterable para todos los días', 'Perfecto para layering'],
    dimensions: '40 cm'
  },
  {
    id: 'collar-summer',
    name: 'Collar Summer',
    category: 'necklace',
    description: 'Collar dorado delicado con dije solar brillante, fresco y luminoso, inspirado en la calidez y liviandad del verano.',
    pricePlaceholder: '$15.000',
    image: '/images/collar_summer.png',
    details: ['Acero inoxidable', 'Dije solar con punto de luz brillante', 'Tono dorado cálido', 'Diseño fresco y liviano', 'Confortable para uso diario'],
    dimensions: '40 cm'
  },
  {
    id: 'collar-nara',
    name: 'Collar Nara',
    category: 'necklace',
    description: 'Collar delicado con un toque moderno y elegante, perfecto para destacar en cualquier ocasión.',
    pricePlaceholder: '$18.000',
    image: '/images/collar_nara.jpg',
    imagePosition: 'object-[center_90%]',
    details: ['Acero inoxidable', 'Diseño exclusivo y fino', 'Brillo sutil e inalterable', 'Combinación ideal para el uso diario'],
    dimensions: '40 cm + 5 cm de extensor'
  },
  {
    id: 'collar-heart',
    name: 'Collar Heart',
    category: 'necklace',
    description: 'Collar delicado con dije de corazón, un clásico atemporal y romántico.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_heart.jpg',
    details: ['Dije de corazón romántico', 'Terminación pulida de alto brillo', 'Diseño delicado e ideal para regalar'],
    dimensions: '38 cm'
  },
  {
    id: 'collar-volt',
    name: 'Collar Volt',
    category: 'necklace',
    description: 'Collar con un toque de actitud y brillo distintivo, moderno e imponente.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_volt.jpg',
    details: ['Diseño contemporáneo', 'Aporta luz y textura', 'Ideal para usar solo o en capas'],
    dimensions: '42 cm'
  },
  {
    id: 'pulsera-stars',
    name: 'Pulsera Stars',
    category: 'bracelet',
    description: 'Pulsera dorada adornada con delicados destellos de estrellas.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_stars_web.jpg',
    details: ['Detalles de estrellas brillantes', 'Tono dorado cálido', 'Combinación perfecta para cualquier look'],
    dimensions: '18 cm'
  },
  {
    id: 'pulsera-travel',
    name: 'Pulsera Travel',
    category: 'bracelet',
    description: 'Pulsera delicada y ligera, con un diseño ideal para acompañarte a todos lados.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_travel.jpg',
    details: ['Cierre seguro y regulable', 'Diseño sutil y versátil', 'Ideal para layering'],
    dimensions: '18 cm'
  },
  {
    id: 'collar-love',
    name: 'Collar Love',
    category: 'necklace',
    description: 'Collar plateado con un delicado dije de corazón, un clásico con impronta minimalista.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_love.jpg',
    details: ['Dije de corazón sutil', 'Largo clásico regulable', 'Perfecto para llevar siempre con vos'],
    dimensions: '42,5 cm'
  },
  {
    id: 'collar-noctis',
    name: 'Collar Noctis',
    category: 'necklace',
    description: 'Collar plateado inspirado en el cielo nocturno, misterioso y elegante.',
    pricePlaceholder: '$20.000',
    image: '/images/collar_noctis.jpg',
    details: ['Diseño inspirado en la noche', 'Terminación pulida espejo', 'Cadena de alta calidad'],
    dimensions: '67,5 cm'
  },
  {
    id: 'pulsera-nova',
    name: 'Pulsera Nova',
    category: 'bracelet',
    description: 'Pulsera plateada con esferas sutiles que atrapan la luz con delicadeza.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_nova.jpg',
    details: ['Esferas minimalistas', 'Diseño moderno y ligero', 'Cierre de mosquetón seguro'],
    dimensions: '19 cm',
    outOfStock: true
  },
  {
    id: 'collar-alaska',
    name: 'Collar Alaska',
    category: 'necklace',
    description: 'Collar plateado con dije facetado de diseño geométrico, elegante e imponente.',
    pricePlaceholder: '$20.000',
    image: '/images/collar_alaska.jpg',
    details: ['Dije geométrico exclusivo', 'Cadena reinforced sutil', 'Gran brillo y textura'],
    dimensions: '47 cm'
  },
  {
    id: 'pulsera-astra',
    name: 'Pulsera Astra',
    category: 'bracelet',
    description: 'Pulsera plateada adornada con sutiles destellos de estrellas.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_astra.jpg',
    details: ['Estrellitas colgantes', 'Movimiento delicado', 'Ideal para combinar con el Collar Halo'],
    dimensions: '19 cm'
  },
  {
    id: 'collar-lunna',
    name: 'Collar Lunna',
    category: 'necklace',
    description: 'Collar plateado con dije de media luna, un amuleto delicado para tu día a día.',
    pricePlaceholder: '$20.000',
    image: '/images/collar_lunna.jpg',
    details: ['Dije de luna pulido', 'Estilo celestial y moderno', 'Ajustable a tu medida'],
    dimensions: '41 cm'
  },
  {
    id: 'collar-volans',
    name: 'Collar Volans',
    category: 'necklace',
    description: 'Collar plateado con dije de ala, liviano y simbólico.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_volans.jpg',
    details: ['Dije de ala calada', 'Brillo sutil', 'Ideal para usar todos los días'],
    dimensions: '48 cm'
  },
  {
    id: 'pulsera-syra',
    name: 'Pulsera Syra',
    category: 'bracelet',
    description: 'Pulsera plateada con dije central, simple y delicada.',
    pricePlaceholder: '$10.000',
    image: '/images/pulsera_syra.jpg',
    details: ['Cadena ultrafina', 'Dije geométrico pulido', 'Cierre seguro y regulable'],
    dimensions: '19 cm'
  },
  {
    id: 'collar-electra',
    name: 'Collar Electra',
    category: 'necklace',
    description: 'Collar largo plateado con dije de rayo, con una estética más intensa.',
    pricePlaceholder: '$18.000',
    image: '/images/collar_electra.jpg',
    details: ['Cadena más larga', 'Dije de rayo moderno', 'Aporta un toque de actitud y brillo'],
    dimensions: '46 cm'
  },
  {
    id: 'collar-calypso',
    name: 'Collar Calypso',
    category: 'necklace',
    description: 'Collar plateado con dije de sol, inspirado en una estética celestial.',
    pricePlaceholder: '$16.000',
    image: '/images/collar_calypso.jpg',
    details: ['Dije de sol grabado', 'Estética minimalista', 'Largo intermedio ideal para layering'],
    dimensions: '48 cm'
  },
  {
    id: 'collar-halo',
    name: 'Collar Halo',
    category: 'necklace',
    description: 'Collar plateado con dijes de estrellas, delicado y luminoso.',
    pricePlaceholder: '$18.000',
    image: '/images/collar_halo.jpg',
    details: ['Largo regulable', 'Sutil y confortable', 'Diseño exclusivo con dijes colgantes'],
    dimensions: '38,5 cm'
  },
  {
    id: 'collar-eclipse',
    name: 'Collar Eclipse',
    category: 'necklace',
    description: 'Collar nuevo inspirado en el misterio del eclipse, con un diseño geométrico sutil, luminoso y contemporáneo.',
    pricePlaceholder: '$16.000',
    image: '/images/eclipse.jpg',
    details: ['Acero inoxidable', 'Diseño celestial y contemporáneo', 'Brillo pulido inalterable', 'Cómodo para uso diario'],
    dimensions: '42 cm'
  },
  {
    id: 'collar-eclipse-estrellas',
    name: 'Collar Eclipse con Estrellas',
    category: 'necklace',
    description: 'Collar nuevo que combina la esencia del eclipse con delicados destellos de estrellas suspendidas.',
    pricePlaceholder: '$18.000',
    image: '',
    details: ['Acero inoxidable', 'Detalles celestiales y estrellas colgantes', 'Acabado pulido brillante', 'Ideal para layering'],
    dimensions: '42 cm + 5 cm de extensor'
  }
];

export const CARE_ITEMS = [
  {
    id: 'care-1',
    iconName: 'DropletOff',
    title: 'Evitá Líquidos',
    description: 'Evitá el contacto con agua de mar, pileta, perfumes, cremas y productos de limpieza.'
  },
  {
    id: 'care-2',
    iconName: 'Box',
    title: 'Guardado Seco',
    description: 'Guardá tus joyas en su bolsita o en un joyero seco, libre de humedad y luz directa.'
  },
  {
    id: 'care-3',
    iconName: 'Sparkles',
    title: 'Limpieza Delicada',
    description: 'Limpiá tus piezas suavemente usando un paño de microfibra o algodón seco.'
  },
  {
    id: 'care-4',
    iconName: 'ShieldAlert',
    title: 'Evitá Golpes',
    description: 'Manipulá con suavidad para evitar tirones fuertes, golpes o caídas que puedan marcar el metal.'
  }
];

export const STEPS = [
  {
    number: 1,
    title: 'Elegí tus favoritas',
    description: 'Explorá nuestro catálogo y seleccioná los collares o pulseras que mejor expresen tu personalidad.'
  },
  {
    number: 2,
    title: 'Consultanos directo',
    description: 'Hacé clic en "Consultar" para abrir un chat directo por WhatsApp o visitá nuestro Instagram.'
  },
  {
    number: 3,
    title: 'Coordinamos pago y envío',
    description: 'Te confirmamos stock al instante y coordinamos el método de pago (transferencia, etc.) y la entrega.'
  },
  {
    number: 4,
    title: 'Recibí tu joya',
    description: 'Preparada con mucho amor, tu joya llega lista para lucir o para sorprender con un regalo especial.'
  }
];
