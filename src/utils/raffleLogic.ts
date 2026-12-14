export interface ParticipantRecord {
  phone: string;
  fullName: string;
}

export interface ParticipantJsonRecord {
  nombre: string;
  tickets: number;
  ultima_fecha: string;
  primera_fecha: string;
}

export type DecemberDynamicId = '7-carros' | 'flash-frontier';

export interface DecemberParticipantJsonRecord {
  nombre: string;
  tickets: number;
  primera_fecha: string;
  ultima_fecha: string;
  tickets_cuenta1: number;
  tickets_cuenta2: number;
}

export interface DecemberDetailRawEntry {
  c1?: number[];
  c2?: number[];
}

export interface TicketDetailEntry {
  numero: number;
  secondsFromBase: number;
  fecha: string;
  hora: string;
}

export interface DecemberTicketDetailEntry extends TicketDetailEntry {
  cuenta: 'Karolina Karley SAC' | 'Group Karolina Karley SAC';
}

export interface DayTicketSummary {
  fecha: string;
  count: number;
  firstTime: string;
  lastTime: string;
}

export interface ParticipantLookupResult {
  status: 'participating' | 'not_found' | 'invalid_query' | 'disabled';
  message: string;
  maskedName?: string;
}

export const PARTICIPANT_SEARCH_COPY = {
  helpText:
    'Escríbelo tal como te sale en tu comprobante de Yape: tu primer nombre y las 3 primeras letras de tu apellido. Ejemplo: Maria Per',
  minLettersError:
    'Escribe al menos 3 letras para buscar tu nombre (por ejemplo: Maria Per).',
  loadError: 'No pudimos cargar la lista, intenta de nuevo',
  noMatches:
    'No encontramos ese nombre. Revisa cómo te aparece en tu comprobante de Yape o conserva tu captura de pago.',
  fixedFooterDisclaimer:
    'Los nombres aparecen recortados, por lo que puede haber más de una persona con coincidencia. Esta lista no es oficial: proviene del archivo publicado por la organizadora y está actualizada al 23/11/2026. Tu captura de pago es tu comprobante.',
  upcomingCardBadge: 'Próximamente',
  upcomingCardText:
    'Buscador de la lista: próximamente. Mientras tanto, revisa las listas en el canal de difusión de la organizadora.',
} as const;

export const DECEMBER_SEARCH_COPY = {
  helpText:
    'Escribe tu nombre como sale en tu comprobante de Yape: primer nombre y 3 letras del apellido (ejemplo: MARIA PER). Si pagaste desde otro banco, prueba también con tus apellidos primero (ejemplo: VERGARAY MAM).',
  minLettersError:
    'Escribe al menos 3 letras para buscar tu nombre (por ejemplo: MARIA PER).',
  loadError: 'No pudimos cargar la lista, intenta de nuevo',
  detailLoadError: 'No pudimos cargar el detalle, intenta de nuevo',
  noMatches:
    'No encontramos ese nombre. Revisa cómo te aparece en tu comprobante o conserva tu captura de pago.',
  fixedNoticeByDynamic: {
    '7-carros': 'Pagos del 1 al 7 de diciembre de 2026. Lista actualizada al 07/12/2026 23:59.',
    'flash-frontier': 'Pagos del 8 de diciembre de 2026. Lista actualizada al 08/12/2026 23:59.',
  },
  fixedFooterDisclaimer:
    'Los nombres aparecen recortados, por lo que puede haber más de una persona con coincidencia. Esta lista no es oficial: proviene de los archivos publicados por la organizadora. Tu captura de pago y la fecha y hora exacta de tu pago son tu comprobante.',
  account1Label: 'Karolina Karley SAC',
  account2Label: 'Group Karolina Karley SAC',
} as const;

export const PARTICIPANT_DETAIL_COPY = {
  fixedNotice:
    'Este nombre aparece recortado, por lo que estos tickets pueden pertenecer a más de una persona. Compara la fecha y la hora con tu comprobante de Yape.',
  loadError: 'No pudimos cargar el detalle, intenta de nuevo',
  buttonViewTickets: 'Ver todos los tickets',
  buttonHideTickets: 'Ocultar tickets',
  pageSize: 50,
} as const;

export type PrizeCategory =
  | 'car'
  | 'pickup'
  | 'phone'
  | 'console'
  | 'laptop'
  | 'scooter'
  | 'cash'
  | 'basket';

export interface PrizeItem {
  id: string;
  title: string;
  category: PrizeCategory;
  colorTag?: string;
  quantity: number;
  imageUrl?: string;
  altText: string;
  isReferential?: boolean;
}

export const OFFICIAL_IMAGES = {
  favicon: '/assets/aistudio/657246ce-5a7c-4e3c-9816-e2541542ca4d_67416a0f.png',
  snowman: '/assets/aistudio/Mu_eco_de_nieve_con_gorro_88da30cc_eb463a60.jpg',
  elf: '/assets/aistudio/Smiling_Christmas_elf_illustration_f15f8eeb_a51a964b.jpg',
  ticket: '/assets/aistudio/Boleto_dorado_flotando_con_estrella_935e390c_6a5cf73c.jpg',
  legalDocument: '/assets/aistudio/Document_with_pen_flat_icon_3fe0156a_c4b0bbb2.jpg',
  legalShield: '/assets/aistudio/Escudo_con_check_morado_dorado_1ec66196_dd0d1576.jpg',
  legalCalendar: '/assets/aistudio/Purple_calendar_flat_icon_aeb0db5d_16ca1728.jpg',
  jeepCompass: '/assets/aistudio/Silver_SUV_with_red_bow_267770f3_14cb4e20.jpg',
  playstation: '/assets/aistudio/Cinco_consolas_de_videojuegos_bl__72a08674_380b4af1.jpg',
  cash: '/assets/aistudio/Pilares_de_billetes_con_lazo_32f73f7f_ee04f00b.jpg',
  basket: '/assets/aistudio/Christmas_wicker_basket_with_pro__8a078851_b718271d.jpg',
} as const;

export const UNOFFICIAL_PAGE_COPY = {
  pageTitle: 'Sorteo Navidad: información y búsqueda',
  topFixedBanner:
    'Página NO oficial, creada por un clipero para facilitar la información del sorteo. No vendemos tickets ni recibimos pagos. Los datos provienen de los comunicados de la organizadora. Verifica siempre en los canales oficiales.',
  heroSubtitle: 'Sorteo anunciado por Karolina Karley (según los comunicados de la organizadora)',
  heroBannerStrip: '7 CARROS 0 KM AÑO 2027 · DINÁMICA FLASH: NISSAN FRONTIER',
  drawDateBannerMain:
    'Sorteo de ambas dinámicas: lunes 14 de diciembre, 3:00 p.m. Con presencia de notario. Se transmite en vivo por YouTube (@karolinakarley12).',
  drawDateYoutubeButton: 'Ver el canal en YouTube',
  drawDateSubnote:
    'Los premios principales se respetan aunque el ganador o la ganadora no esté presente en la transmisión. La organizadora anunció también premios sorpresa para ese día.',
  yapeCardLabel: 'Yape indicado en el anuncio oficial',
  yapeCardFullLine:
    'Yape indicado en el anuncio oficial: 927 836 047 · Group Karolina Karley S.A.C.',
  yapeVerificationNote: 'Verifícalo en el canal oficial antes de depositar',
  checkListHeading: 'Revisa la lista antes de reclamar',
  checkListBody:
    'Las listas de participantes están en el canal de difusión de la organizadora y se elaboran con el reporte de movimientos del banco. Busca el nombre del titular de la cuenta desde la que hiciste el Yape y verifica la fecha y la hora exactas de tu pago, incluidos los segundos. El banco registra la hora en formato de 24 horas. Si reclamas por Telegram diciendo que no apareces y se comprueba que sí estás en la lista, quedas fuera de los premios sorpresa del lunes. Si tienes un inconveniente con tu registro, escribe al Telegram oficial 914 587 153 (solo mensajes directos) con tu comprobante de pago, tus nombres completos y tu número de celular. Responden por orden de llegada.',
  scamAlertHeading: 'Alerta de estafas',
  verificationAlertBox:
    'Según la organizadora, solo tiene este Yape oficial (927 836 047) y este Telegram oficial (914 587 153, solo mensajes directos). No tiene QR, Plin, grupos de Telegram, página ni grupos de Facebook, ni WhatsApp personal. No vende iPhone, televisores, tablets ni laptops: solo realiza dinámicas. Hay estafadores que ofrecen falsos trabajos a cambio de fotos: esa oferta es falsa. Si ganas un premio físico, su equipo te escribe desde un WhatsApp verificado que termina en 663, solo para coordinar la entrega; ese WhatsApp no se usa para premios en efectivo. Verifica siempre el número y el nombre antes de enviar dinero.',
  legalPaymentDisclaimer:
    'Esta página no recibe ni gestiona pagos. Verifica siempre los datos en los canales oficiales antes de depositar.',
  footerCreatorDisclaimer: 'Página creada por un clipero. No es la página oficial del sorteo.',
  officialTiktokUrl: 'https://www.tiktok.com/@karolinakarley2',
  officialTiktokButtonText: 'TikTok oficial de Karolina Karley',
  officialYoutubeUrl: 'https://www.youtube.com/@karolinakarley12',
  officialYoutubeButtonText: 'YouTube oficial (@karolinakarley12)',
  creatorCardText: 'Página creada por un clipero. No es la página oficial del sorteo',
  creatorTiktokUrl: 'https://www.tiktok.com/@clipzasos18',
  creatorTiktokButtonText: 'Sígueme en TikTok: @clipzasos18',
  accordingToAnnouncementCards: [
    'Anunciado por Karolina Karley, según los comunicados de la organizadora.',
    'Sorteo de ambas dinámicas: lunes 14 de diciembre, 3:00 p.m., según los comunicados de la organizadora.',
    'Con presencia de notario, según los comunicados de la organizadora.',
    'Participa todo el Perú, según los comunicados de la organizadora.',
    'Participan únicamente mayores de 18 años, según los comunicados de la organizadora.',
    'Premios principales se respetan aunque no estés en la transmisión en vivo, según los comunicados de la organizadora.',
  ],
  howToVerifySteps: [
    'Entra al TikTok oficial de Karolina Karley y compara el Yape y el Telegram con los de esta página.',
    'Si algún dato no coincide, no deposites.',
    'Verifica en tu comprobante el nombre del titular de la cuenta desde la que hiciste el Yape, así como la fecha y hora exactas con segundos.',
    'Revisa las listas publicadas en el canal de difusión de la organizadora antes de enviar un reclamo por Telegram.',
    'Mira el sorteo en vivo por YouTube (@karolinakarley12) el lunes 14 de diciembre a las 3:00 p.m.',
  ],
} as const;

export interface OfficialSocialLink {
  id: string;
  platform: 'youtube' | 'tiktok';
  label: string;
  sublabel: string;
  url: string;
}

export const OFFICIAL_SOCIAL_LINKS: OfficialSocialLink[] = [
  {
    id: 'tiktok-official',
    platform: 'tiktok',
    label: 'TikTok',
    sublabel: '@karolinakarley2 · Canal según comunicados de la organizadora',
    url: 'https://www.tiktok.com/@karolinakarley2',
  },
  {
    id: 'youtube-official',
    platform: 'youtube',
    label: 'YouTube',
    sublabel: '@karolinakarley12 · Transmisión en vivo',
    url: 'https://www.youtube.com/@karolinakarley12',
  },
];

/**
 * Exact data from the organizer's December communications.
 * Do not modify digits or company name.
 */
export const OFFICIAL_RAFFLE_DATA = {
  yapeNumberRaw: '927836047',
  yapeNumberFormatted: '927 836 047',
  companyName: 'Group Karolina Karley S.A.C.',
  telegramNumberRaw: '914587153',
  telegramNumberFormatted: '914 587 153',
  totalCarsSevenDynamic: 7,
  carYear: 2027,
  novemberTotalCars: 10,
} as const;

/**
 * Pestaña 1: "7 carros 0 km" (pagos del 1 al 7 de diciembre de 2026)
 */
export const DECEMBER_SEVEN_CARS_DYNAMIC = {
  tabLabel: '7 carros 0 km',
  paymentsWindow:
    'Pagos que entran (según los comunicados de la organizadora): los realizados del 1 al 7 de diciembre de 2026.',
  totalCars: 7,
  prizes: [
    {
      id: 'dec-jeep-compass',
      title: '2 Jeep Compass 0 km año 2027 (una blanca y una negra)',
      category: 'car',
      colorTag: 'Blanca · Negra',
      quantity: 2,
      imageUrl: OFFICIAL_IMAGES.jeepCompass,
      altText: 'Camioneta SUV con lazo rojo navideño - 2 Jeep Compass blanca y negra (Imagen referencial)',
      isReferential: true,
    },
    {
      id: 'dec-vw-tcross',
      title: '1 Volkswagen T-Cross gris 0 km año 2027',
      category: 'car',
      colorTag: 'Gris',
      quantity: 1,
      altText: 'Ícono ilustrativo de 1 Volkswagen T-Cross gris 0 km año 2027',
      isReferential: false,
    },
    {
      id: 'dec-vw-tera',
      title: '4 Volkswagen Tera 0 km año 2027 (gris platino, rojo, blanco y negro)',
      category: 'car',
      colorTag: 'Gris platino · Rojo · Blanco · Negro',
      quantity: 4,
      altText: 'Ícono ilustrativo de 4 Volkswagen Tera en gris platino, rojo, blanco y negro',
      isReferential: false,
    },
    {
      id: 'dec-iphone-18',
      title: '3 iPhone 18 Pro Max de 256 GB',
      category: 'phone',
      quantity: 3,
      altText: 'Ícono ilustrativo de 3 iPhone 18 Pro Max de 256 GB',
      isReferential: false,
    },
    {
      id: 'dec-ps5-pro',
      title: '5 PlayStation 5 Pro con GTA 6',
      category: 'console',
      quantity: 5,
      imageUrl: OFFICIAL_IMAGES.playstation,
      altText: 'Consolas de videojuegos blancas con mando y juego - 5 PlayStation 5 Pro con GTA 6',
      isReferential: false,
    },
    {
      id: 'dec-efectivo-1000',
      title: '10 premios de S/ 1,000',
      category: 'cash',
      quantity: 10,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 10 premios de S/ 1,000',
      isReferential: false,
    },
    {
      id: 'dec-efectivo-800',
      title: '10 premios de S/ 800',
      category: 'cash',
      quantity: 10,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 10 premios de S/ 800',
      isReferential: false,
    },
    {
      id: 'dec-efectivo-500',
      title: '30 premios de S/ 500',
      category: 'cash',
      quantity: 30,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 30 premios de S/ 500',
      isReferential: false,
    },
    {
      id: 'dec-efectivo-400',
      title: '20 premios de S/ 400',
      category: 'cash',
      quantity: 20,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 20 premios de S/ 400',
      isReferential: false,
    },
  ] as PrizeItem[],
} as const;

/**
 * Pestaña 2: "Dinámica flash: Nissan Frontier" (pagos del martes 8 de diciembre de 2026 hasta las 23:59)
 */
export const DECEMBER_FLASH_DYNAMIC = {
  tabLabel: 'Dinámica flash: Nissan Frontier',
  paymentsWindow:
    'Pagos que entran (según los comunicados de la organizadora): únicamente los realizados el martes 8 de diciembre de 2026, hasta las 23:59.',
  prizes: [
    {
      id: 'flash-nissan-frontier',
      title: '1 camioneta Nissan Frontier 4x2 blanca',
      category: 'pickup',
      colorTag: 'Blanca · 4x2',
      quantity: 1,
      altText: 'Ícono ilustrativo de 1 camioneta Nissan Frontier 4x2 blanca',
      isReferential: false,
    },
    {
      id: 'flash-laptops-acer',
      title: '10 laptops Acer',
      category: 'laptop',
      quantity: 10,
      altText: 'Ícono ilustrativo de 10 laptops Acer',
      isReferential: false,
    },
    {
      id: 'flash-scooters-xiaomi',
      title: '7 scooters eléctricos Xiaomi (4 Xiaomi Electric Scooter 6 Pro y 3 Xiaomi Electric Scooter 6 Max)',
      category: 'scooter',
      quantity: 7,
      altText: 'Ícono ilustrativo de 7 scooters eléctricos Xiaomi',
      isReferential: false,
    },
    {
      id: 'flash-efectivo-500',
      title: '50 premios de S/ 500',
      category: 'cash',
      quantity: 50,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 50 premios de S/ 500',
      isReferential: false,
    },
    {
      id: 'flash-efectivo-1000',
      title: '15 premios de S/ 1,000',
      category: 'cash',
      quantity: 15,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 15 premios de S/ 1,000',
      isReferential: false,
    },
    {
      id: 'flash-efectivo-600',
      title: '30 premios de S/ 600',
      category: 'cash',
      quantity: 30,
      imageUrl: OFFICIAL_IMAGES.cash,
      altText: 'Fajos de billetes con lazo morado - 30 premios de S/ 600',
      isReferential: false,
    },
  ] as PrizeItem[],
} as const;

/**
 * Pestaña pequeña "Dinámicas anteriores" (dinámica de noviembre - Finalizada)
 */
export const NOVEMBER_PRIZES: PrizeItem[] = [
  {
    id: 'jeep-compass',
    title: '1 Jeep Compass plata',
    category: 'car',
    colorTag: 'Plata',
    quantity: 1,
    imageUrl: '/assets/aistudio/Silver_SUV_with_red_bow_267770f3_14cb4e20.jpg',
    altText: 'Camioneta SUV color plata con lazo rojo navideño - 1 Jeep Compass plata (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'mazda-3',
    title: '1 Mazda 3 rojo',
    category: 'car',
    colorTag: 'Rojo',
    quantity: 1,
    imageUrl: '/assets/aistudio/Red_sports_sedan_with_bow_d183b311_9887a7a1.jpg',
    altText: 'Auto sedán deportivo color rojo con lazo navideño - 1 Mazda 3 rojo (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'nissan-versa',
    title: '3 Nissan Versa (blanco, rojo y negro)',
    category: 'car',
    colorTag: 'Blanco · Rojo · Negro',
    quantity: 3,
    imageUrl: '/assets/aistudio/Red_sedan_with_bow_fffe9ae3_265fa951.jpg',
    altText: 'Auto sedán con lazo rojo navideño - 3 Nissan Versa blanco, rojo y negro (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'hyundai-exter',
    title: '1 Hyundai Exter roja',
    category: 'car',
    colorTag: 'Roja',
    quantity: 1,
    imageUrl: '/assets/aistudio/Red_SUV_with_bow_1f91caba_0019ebbd.jpg',
    altText: 'Camioneta SUV compacta color roja con lazo navideño - 1 Hyundai Exter roja (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'suzuki-swift',
    title: '1 Suzuki Swift rojo',
    category: 'car',
    colorTag: 'Rojo',
    quantity: 1,
    imageUrl: '/assets/aistudio/Red_hatchback_with_red_bow_dc14b18a_e5b75bad.jpg',
    altText: 'Auto hatchback color rojo con lazo navideño - 1 Suzuki Swift rojo (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'suzuki-dzire',
    title: '1 Suzuki Dzire blanco',
    category: 'car',
    colorTag: 'Blanco',
    quantity: 1,
    imageUrl: '/assets/aistudio/White_sedan_with_red_bow_0148f554_0d003fe1.jpg',
    altText: 'Auto sedán color blanco con lazo rojo navideño - 1 Suzuki Dzire blanco (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'suzuki-celerio',
    title: '1 Suzuki Celerio plata',
    category: 'car',
    colorTag: 'Plata',
    quantity: 1,
    imageUrl: '/assets/aistudio/Silver_sedan_with_red_bow_bd9aea36_1e969ada.jpg',
    altText: 'Auto color plata con lazo rojo navideño - 1 Suzuki Celerio plata (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'suzuki-fronx',
    title: '1 Suzuki Fronx negro perlado',
    category: 'car',
    colorTag: 'Negro perlado',
    quantity: 1,
    imageUrl: '/assets/aistudio/Black_SUV_with_red_bow_6d95237e_466931ab.jpg',
    altText: 'Camioneta SUV color negro perlado con lazo rojo navideño - 1 Suzuki Fronx negro perlado (Imagen referencial)',
    isReferential: true,
  },
  {
    id: 'efectivo-500',
    title: '100 premios de S/ 500 cada uno',
    category: 'cash',
    quantity: 100,
    imageUrl: OFFICIAL_IMAGES.cash,
    altText: 'Fajos de billetes con lazo morado y confeti dorado - 100 premios de S/ 500 cada uno',
    isReferential: false,
  },
  {
    id: 'efectivo-1500',
    title: '10 premios de S/ 1,500 cada uno',
    category: 'cash',
    quantity: 10,
    imageUrl: OFFICIAL_IMAGES.cash,
    altText: 'Fajos de billetes con lazo morado y confeti dorado - 10 premios de S/ 1,500 cada uno',
    isReferential: false,
  },
  {
    id: 'ps5-gta6',
    title: '5 PlayStation 5, cada una con su juego GTA 6',
    category: 'console',
    quantity: 5,
    imageUrl: OFFICIAL_IMAGES.playstation,
    altText: 'Cinco consolas de videojuegos blancas con mando y juego - 5 PlayStation 5, cada una con su juego GTA 6',
    isReferential: false,
  },
  {
    id: 'canastas-400',
    title: '40 canastas navideñas valorizadas en S/ 400 cada una',
    category: 'basket',
    quantity: 40,
    imageUrl: OFFICIAL_IMAGES.basket,
    altText: 'Canasta navideña de mimbre con panetón, botellas y lazo rojo - 40 canastas navideñas valorizadas en S/ 400 cada una',
    isReferential: false,
  },
];

/**
 * Strips spaces and validates an exact 9-digit Peruvian mobile number starting with 9.
 */
export function normalizePhoneInput(input: string): string {
  return input.replace(/\s+/g, '').trim();
}

export function isValidExactPeruvianPhone(phone: string): boolean {
  const normalized = normalizePhoneInput(phone);
  return /^9\d{8}$/.test(normalized);
}

/**
 * Partially masks a participant's full name for privacy (e.g., "María Gómez" -> "Ma*** G***")
 * Never exposes full names or phone numbers.
 */
export function maskParticipantName(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return '***';

  return parts
    .map((word, index) => {
      if (index === 0) {
        const visible = word.slice(0, Math.min(2, word.length));
        return `${visible}***`;
      }
      const visible = word.slice(0, 1);
      return `${visible}***`;
    })
    .join(' ');
}

/**
 * Privacy-preserving exact match lookup structure.
 */
export function searchParticipantByExactPhone(
  query: string,
  records: ReadonlyArray<ParticipantRecord>,
  isSearchEnabled = false
): ParticipantLookupResult {
  if (!isSearchEnabled) {
    return {
      status: 'disabled',
      message:
        'Buscador de la lista: próximamente. Mientras tanto, revisa las listas en el canal de difusión de la organizadora.',
    };
  }

  const normalizedQuery = normalizePhoneInput(query);
  if (!isValidExactPeruvianPhone(normalizedQuery)) {
    return {
      status: 'invalid_query',
      message: 'Ingresa un número de celular válido de 9 dígitos para realizar la búsqueda exacta.',
    };
  }

  const exactMatch = records.find(
    (record) => normalizePhoneInput(record.phone) === normalizedQuery
  );

  if (!exactMatch) {
    return {
      status: 'not_found',
      message: 'No encontramos tu número',
    };
  }

  return {
    status: 'participating',
    message: 'Sí estás participando',
    maskedName: maskParticipantName(exactMatch.fullName),
  };
}

/**
 * Normalizes a participant search query or record name:
 * - Uppercase
 * - Without tildes/accents on vowels (preserves Ñ)
 * - Without asterisks (*)
 * - Without extra spaces (collapses multiple spaces to a single space and trims)
 */
export function normalizeParticipantSearchText(input: string): string {
  return input
    .toUpperCase()
    .replace(/Ñ/g, '\u0001')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\u0001/g, 'Ñ')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Requires at least 3 letters in the normalized query.
 */
export function hasMinimumThreeLetters(input: string): boolean {
  const normalized = normalizeParticipantSearchText(input);
  const lettersOnly = normalized.replace(/[^A-ZÑ]/g, '');
  return lettersOnly.length >= 3;
}

/**
 * Determines which JSON file key to load based on the first character of the normalized query:
 * - If A-Z, returns that single uppercase letter ('A' ... 'Z').
 * - Otherwise returns 'OTROS'.
 */
export function getParticipantFileKey(input: string): string {
  const normalized = normalizeParticipantSearchText(input);
  if (!normalized) return 'OTROS';
  const firstChar = normalized.charAt(0);
  return /^[A-Z]$/.test(firstChar) ? firstChar : 'OTROS';
}

/**
 * Filters participant JSON records whose normalized name starts with the normalized query,
 * sorts them from highest to lowest number of tickets, and returns at most 10 results.
 */
export function filterAndSortParticipants(
  records: ReadonlyArray<ParticipantJsonRecord>,
  rawQuery: string
): ParticipantJsonRecord[] {
  const normalizedQuery = normalizeParticipantSearchText(rawQuery);
  if (!hasMinimumThreeLetters(normalizedQuery)) {
    return [];
  }
  const asciiQuery = normalizedQuery.replace(/Ñ/g, 'N');

  return records
    .filter((record) => {
      const normalizedName = normalizeParticipantSearchText(record.nombre);
      if (normalizedName.startsWith(normalizedQuery)) {
        return true;
      }
      const asciiName = normalizedName.replace(/Ñ/g, 'N');
      return asciiName.startsWith(asciiQuery);
    })
    .sort((a, b) => b.tickets - a.tickets)
    .slice(0, 10);
}

/**
 * Base timestamp: 12/11/2026 00:00:00 in timezone-independent UTC calendar math.
 * Converts elapsed seconds into literal DD/MM/YYYY and HH:MM:SS without any local timezone conversion.
 */
const BASE_EPOCH_MS = Date.UTC(2026, 10, 12, 0, 0, 0);

export function formatSecondsFromBaseDate(seconds: number): { fecha: string; hora: string } {
  const dateObj = new Date(BASE_EPOCH_MS + seconds * 1000);
  const dd = String(dateObj.getUTCDate()).padStart(2, '0');
  const mm = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getUTCFullYear();
  const hh = String(dateObj.getUTCHours()).padStart(2, '0');
  const min = String(dateObj.getUTCMinutes()).padStart(2, '0');
  const ss = String(dateObj.getUTCSeconds()).padStart(2, '0');

  return {
    fecha: `${dd}/${mm}/${yyyy}`,
    hora: `${hh}:${min}:${ss}`,
  };
}

/**
 * Converts a list of elapsed seconds into sorted TicketDetailEntry items
 * ordered from oldest to newest (1 .. N).
 */
export function buildTicketDetailEntries(
  secondsList: ReadonlyArray<number>
): TicketDetailEntry[] {
  const sortedSeconds = [...secondsList].sort((a, b) => a - b);
  return sortedSeconds.map((sec, idx) => {
    const { fecha, hora } = formatSecondsFromBaseDate(sec);
    return {
      numero: idx + 1,
      secondsFromBase: sec,
      fecha,
      hora,
    };
  });
}

/**
 * Groups sorted TicketDetailEntry items by date (DD/MM/YYYY) in chronological order,
 * returning the date, ticket count on that day, first ticket time, and last ticket time.
 */
export function buildDayTicketSummaries(
  entries: ReadonlyArray<TicketDetailEntry>
): DayTicketSummary[] {
  const map = new Map<string, DayTicketSummary>();

  for (const entry of entries) {
    const existing = map.get(entry.fecha);
    if (!existing) {
      map.set(entry.fecha, {
        fecha: entry.fecha,
        count: 1,
        firstTime: entry.hora,
        lastTime: entry.hora,
      });
    } else {
      existing.count += 1;
      existing.lastTime = entry.hora;
    }
  }

  return Array.from(map.values());
}

const SPANISH_WEEKDAYS = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const;

/**
 * Formats DD/MM/YYYY with Spanish weekday name using timezone-independent UTC calendar math.
 * Example: "08/12/2026" -> "Martes 08/12/2026"
 */
export function formatDateWithWeekdayEs(fechaDdMmYyyy: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fechaDdMmYyyy.trim());
  if (!match) return fechaDdMmYyyy;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekday = SPANISH_WEEKDAYS[utcDate.getUTCDay()];
  return `${weekday} ${fechaDdMmYyyy}`;
}

/**
 * Converts a 24-hour time string ("HH:MM:SS" or "HH:MM") into a readable 12-hour format.
 * Example: "21:17:08" -> "9:17:08 p. m.", "00:03:04" -> "12:03:04 a. m."
 */
export function formatTime12h(hora24: string): string {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(hora24.trim());
  if (!match) return hora24;
  const hour24 = Number(match[1]);
  const min = match[2];
  const sec = match[3];
  const period = hour24 >= 12 ? 'p. m.' : 'a. m.';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return sec !== undefined ? `${hour12}:${min}:${sec} ${period}` : `${hour12}:${min} ${period}`;
}

/**
 * Short 12-hour label for an hour 0..23. Example: 21 -> "9 p. m.", 0 -> "12 a. m."
 */
export function formatHour12hShort(hour24: number): string {
  const period = hour24 >= 12 ? 'p. m.' : 'a. m.';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12} ${period}`;
}

export interface ParsedTimeQuery {
  normalized24h: string;
  hour?: number;
  minute?: number;
  second?: number;
  isStructured: boolean;
  convertedFrom12h: boolean;
}

/**
 * Parses flexible user time input into 24-hour format:
 * - Standard 24h: "21:17:08", "21:17", "9:05", "21"
 * - Compact digits (no colons): "211708" -> "21:17:08", "2117" -> "21:17"
 * - Spaces or dots as separators: "21 17 08", "21.17"
 * - 12-hour AM/PM (Yape receipt style): "9:17 pm" -> "21:17", "12:03:04 a. m." -> "00:03:04"
 */
export function parseFlexibleTimeQuery(rawQuery: string): ParsedTimeQuery {
  const cleaned = rawQuery.trim();
  if (!cleaned) {
    return { normalized24h: '', isStructured: false, convertedFrom12h: false };
  }

  let working = cleaned.toLowerCase();
  let period: 'am' | 'pm' | null = null;

  const amPmMatch = /\s*(a\.?\s*m\.?|p\.?\s*m\.?)\s*$/i.exec(working);
  if (amPmMatch) {
    period = amPmMatch[1].startsWith('p') ? 'pm' : 'am';
    working = working.slice(0, amPmMatch.index).trim();
  }

  let hour: number | undefined;
  let minute: number | undefined;
  let second: number | undefined;

  // Compact digits without separators: 4 digits (HHMM) or 6 digits (HHMMSS)
  if (/^\d{4}$/.test(working)) {
    hour = Number(working.slice(0, 2));
    minute = Number(working.slice(2, 4));
  } else if (/^\d{6}$/.test(working)) {
    hour = Number(working.slice(0, 2));
    minute = Number(working.slice(2, 4));
    second = Number(working.slice(4, 6));
  } else {
    const hourOnlyMatch = /^(\d{1,2}):?$/.exec(working);
    if (
      hourOnlyMatch &&
      (period !== null || working.endsWith(':') || hourOnlyMatch[1].length === 2)
    ) {
      hour = Number(hourOnlyMatch[1]);
    } else {
      const sepMatch = /^(\d{1,2})[:.\s]+(\d{1,2})(?:[:.\s]+(\d{1,2})?)?$/.exec(working);
      if (sepMatch) {
        hour = Number(sepMatch[1]);
        minute = Number(sepMatch[2]);
        if (sepMatch[3] !== undefined && sepMatch[3] !== '') {
          second = Number(sepMatch[3]);
        }
      }
    }
  }

  if (hour === undefined) {
    return { normalized24h: cleaned, isStructured: false, convertedFrom12h: false };
  }

  let convertedFrom12h = false;
  if (period !== null) {
    if (hour < 1 || hour > 12) {
      return { normalized24h: cleaned, isStructured: false, convertedFrom12h: false };
    }
    convertedFrom12h = true;
    if (period === 'am') {
      hour = hour === 12 ? 0 : hour;
    } else {
      hour = hour === 12 ? 12 : hour + 12;
    }
  }

  if (
    hour < 0 ||
    hour > 23 ||
    (minute !== undefined && (minute < 0 || minute > 59)) ||
    (second !== undefined && (second < 0 || second > 59))
  ) {
    return { normalized24h: cleaned, isStructured: false, convertedFrom12h: false };
  }

  const hh = String(hour).padStart(2, '0');
  if (minute === undefined) {
    return {
      normalized24h: `${hh}:`,
      hour,
      isStructured: true,
      convertedFrom12h,
    };
  }
  const mm = String(minute).padStart(2, '0');
  if (second === undefined) {
    return {
      normalized24h: `${hh}:${mm}`,
      hour,
      minute,
      isStructured: true,
      convertedFrom12h,
    };
  }
  const ss = String(second).padStart(2, '0');
  return {
    normalized24h: `${hh}:${mm}:${ss}`,
    hour,
    minute,
    second,
    isStructured: true,
    convertedFrom12h,
  };
}

/**
 * Checks whether a ticket's time (HH:MM:SS) matches the user's flexible time search query
 * (supports 24h, 12h AM/PM, compact digits without colons, or partial substrings).
 */
export function doesTicketTimeMatch(ticketHora: string, rawTimeQuery: string): boolean {
  const cleaned = rawTimeQuery.trim();
  if (!cleaned) return false;

  const parsed = parseFlexibleTimeQuery(cleaned);
  if (parsed.isStructured) {
    return ticketHora.startsWith(parsed.normalized24h);
  }
  return ticketHora.includes(cleaned);
}

function timeOfDayToSeconds(hora24: string): number | null {
  const match = /^(\d{2}):(\d{2}):(\d{2})$/.exec(hora24.trim());
  if (!match) return null;
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

function formatDiffSecondsEs(diffSeconds: number): string {
  if (diffSeconds === 0) return 'Hora exacta';
  const abs = Math.abs(diffSeconds);
  const direction = diffSeconds > 0 ? 'después' : 'antes';
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  if (mins === 0) {
    return `${secs} ${secs === 1 ? 'segundo' : 'segundos'} ${direction}`;
  }
  if (secs === 0) {
    return `${mins} ${mins === 1 ? 'minuto' : 'minutos'} ${direction}`;
  }
  return `${mins} min ${secs} s ${direction}`;
}

export interface ClosestTicketMatch<T extends TicketDetailEntry> {
  entry: T;
  diffSeconds: number;
  diffLabel: string;
}

/**
 * When no exact time match exists, finds the nearest tickets by time-of-day
 * (useful when Yape receipt timestamp differs by a few seconds/minutes from bank report).
 */
export function findClosestTicketsByTime<T extends TicketDetailEntry>(
  entries: ReadonlyArray<T>,
  rawTimeQuery: string,
  maxResults = 3,
  maxDiffSeconds = 1800
): ClosestTicketMatch<T>[] {
  const parsed = parseFlexibleTimeQuery(rawTimeQuery);
  if (!parsed.isStructured || parsed.hour === undefined || parsed.minute === undefined) {
    return [];
  }

  const targetSec =
    parsed.hour * 3600 + parsed.minute * 60 + (parsed.second !== undefined ? parsed.second : 0);

  const scored: ClosestTicketMatch<T>[] = [];
  for (const entry of entries) {
    const entrySec = timeOfDayToSeconds(entry.hora);
    if (entrySec === null) continue;
    const diffSeconds = entrySec - targetSec;
    if (Math.abs(diffSeconds) <= maxDiffSeconds) {
      scored.push({
        entry,
        diffSeconds,
        diffLabel: formatDiffSecondsEs(diffSeconds),
      });
    }
  }

  scored.sort((a, b) => Math.abs(a.diffSeconds) - Math.abs(b.diffSeconds));
  return scored.slice(0, maxResults);
}

/**
 * Base epoch timestamps for December dynamics (timezone-independent UTC calendar math):
 * - '7-carros': 01/12/2026 00:00:00
 * - 'flash-frontier': 08/12/2026 00:00:00
 */
const DECEMBER_BASE_EPOCH_MS: Record<DecemberDynamicId, number> = {
  '7-carros': Date.UTC(2026, 11, 1, 0, 0, 0),
  'flash-frontier': Date.UTC(2026, 11, 8, 0, 0, 0),
};

export function formatSecondsFromDecemberBase(
  seconds: number,
  dynamicId: DecemberDynamicId
): { fecha: string; hora: string } {
  const baseMs = DECEMBER_BASE_EPOCH_MS[dynamicId];
  const dateObj = new Date(baseMs + seconds * 1000);
  const dd = String(dateObj.getUTCDate()).padStart(2, '0');
  const mm = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getUTCFullYear();
  const hh = String(dateObj.getUTCHours()).padStart(2, '0');
  const min = String(dateObj.getUTCMinutes()).padStart(2, '0');
  const ss = String(dateObj.getUTCSeconds()).padStart(2, '0');

  return {
    fecha: `${dd}/${mm}/${yyyy}`,
    hora: `${hh}:${min}:${ss}`,
  };
}

/**
 * Filters December participant records:
 * - Saved name (without asterisk or trailing spaces) matches if:
 *   1) Saved name starts with query, OR
 *   2) Query starts with saved name, ONLY when saved name has 5 or more letters
 *      (so "MARIA PEREZ GOMEZ" finds "MARIA PEREZ*").
 * - Sorted descending by tickets, max 10 results.
 */
export function filterAndSortDecemberParticipants(
  records: ReadonlyArray<DecemberParticipantJsonRecord>,
  rawQuery: string
): DecemberParticipantJsonRecord[] {
  const normalizedQuery = normalizeParticipantSearchText(rawQuery);
  if (!hasMinimumThreeLetters(normalizedQuery)) {
    return [];
  }
  const asciiQuery = normalizedQuery.replace(/Ñ/g, 'N');

  return records
    .filter((record) => {
      const normalizedName = normalizeParticipantSearchText(record.nombre);
      const asciiName = normalizedName.replace(/Ñ/g, 'N');
      const savedLetterCount = normalizedName.replace(/[^A-ZÑ]/g, '').length;

      if (normalizedName.startsWith(normalizedQuery) || asciiName.startsWith(asciiQuery)) {
        return true;
      }

      if (
        savedLetterCount >= 5 &&
        (normalizedQuery.startsWith(normalizedName) || asciiQuery.startsWith(asciiName))
      ) {
        return true;
      }

      return false;
    })
    .sort((a, b) => b.tickets - a.tickets)
    .slice(0, 10);
}

/**
 * Combines c1 ("Karolina Karley SAC") and c2 ("Group Karolina Karley SAC") elapsed seconds
 * for a December dynamic, converts them to literal DD/MM/YYYY and HH:MM:SS without timezone conversion,
 * and sorts them from oldest to newest (1 .. N).
 */
export function buildDecemberTicketDetailEntries(
  detailEntry: DecemberDetailRawEntry,
  dynamicId: DecemberDynamicId
): DecemberTicketDetailEntry[] {
  const combined: Array<{
    secondsFromBase: number;
    cuenta: 'Karolina Karley SAC' | 'Group Karolina Karley SAC';
  }> = [];

  if (Array.isArray(detailEntry.c1)) {
    for (const sec of detailEntry.c1) {
      combined.push({ secondsFromBase: sec, cuenta: DECEMBER_SEARCH_COPY.account1Label });
    }
  }

  if (Array.isArray(detailEntry.c2)) {
    for (const sec of detailEntry.c2) {
      combined.push({ secondsFromBase: sec, cuenta: DECEMBER_SEARCH_COPY.account2Label });
    }
  }

  combined.sort((a, b) => a.secondsFromBase - b.secondsFromBase);

  return combined.map((item, idx) => {
    const { fecha, hora } = formatSecondsFromDecemberBase(item.secondsFromBase, dynamicId);
    return {
      numero: idx + 1,
      secondsFromBase: item.secondsFromBase,
      fecha,
      hora,
      cuenta: item.cuenta,
    };
  });
}

