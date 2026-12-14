import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_RAFFLE_DATA,
  DECEMBER_SEVEN_CARS_DYNAMIC,
  DECEMBER_FLASH_DYNAMIC,
  DECEMBER_SEARCH_COPY,
  DecemberParticipantJsonRecord,
  NOVEMBER_PRIZES,
  OFFICIAL_SOCIAL_LINKS,
  OFFICIAL_IMAGES,
  UNOFFICIAL_PAGE_COPY,
  PARTICIPANT_SEARCH_COPY,
  PARTICIPANT_DETAIL_COPY,
  ParticipantJsonRecord,
  maskParticipantName,
  isValidExactPeruvianPhone,
  searchParticipantByExactPhone,
  normalizeParticipantSearchText,
  hasMinimumThreeLetters,
  getParticipantFileKey,
  filterAndSortParticipants,
  filterAndSortDecemberParticipants,
  formatSecondsFromBaseDate,
  formatSecondsFromDecemberBase,
  buildTicketDetailEntries,
  buildDecemberTicketDetailEntries,
  buildDayTicketSummaries,
  doesTicketTimeMatch,
  parseFlexibleTimeQuery,
  formatTime12h,
  formatDateWithWeekdayEs,
  findClosestTicketsByTime,
} from './raffleLogic';

test('updated Yape, company name, and Telegram match December communications exactly', () => {
  assert.equal(OFFICIAL_RAFFLE_DATA.yapeNumberRaw, '927836047');
  assert.equal(OFFICIAL_RAFFLE_DATA.yapeNumberFormatted, '927 836 047');
  assert.equal(OFFICIAL_RAFFLE_DATA.companyName, 'Group Karolina Karley S.A.C.');
  assert.equal(OFFICIAL_RAFFLE_DATA.telegramNumberRaw, '914587153');
  assert.equal(OFFICIAL_RAFFLE_DATA.telegramNumberFormatted, '914 587 153');
  assert.equal(OFFICIAL_RAFFLE_DATA.totalCarsSevenDynamic, 7);
});

test('unofficial page copy contains required notices and excludes banned words and old Yape', () => {
  assert.equal(UNOFFICIAL_PAGE_COPY.pageTitle, 'Sorteo Navidad: información y búsqueda');
  assert.equal(
    UNOFFICIAL_PAGE_COPY.yapeCardFullLine,
    'Yape indicado en el anuncio oficial: 927 836 047 · Group Karolina Karley S.A.C.'
  );
  assert.equal(
    UNOFFICIAL_PAGE_COPY.yapeVerificationNote,
    'Verifícalo en el canal oficial antes de depositar'
  );
  assert.equal(
    UNOFFICIAL_PAGE_COPY.drawDateBannerMain,
    'Sorteo de ambas dinámicas: lunes 14 de diciembre, 3:00 p.m. Con presencia de notario. Se transmite en vivo por YouTube (@karolinakarley12).'
  );
  assert.equal(UNOFFICIAL_PAGE_COPY.officialTiktokUrl, 'https://www.tiktok.com/@karolinakarley2');
  assert.equal(UNOFFICIAL_PAGE_COPY.officialYoutubeUrl, 'https://www.youtube.com/@karolinakarley12');
  assert.equal(UNOFFICIAL_PAGE_COPY.creatorTiktokUrl, 'https://www.tiktok.com/@clipzasos18');

  const combinedText = JSON.stringify({
    UNOFFICIAL_PAGE_COPY,
    DECEMBER_SEVEN_CARS_DYNAMIC,
    DECEMBER_FLASH_DYNAMIC,
    PARTICIPANT_SEARCH_COPY,
    OFFICIAL_RAFFLE_DATA,
  }).toLowerCase();

  assert.equal(combinedText.includes('garantizado'), false);
  assert.equal(combinedText.includes('seguro'), false);
  assert.equal(combinedText.includes('100% confiable'), false);
  assert.equal(combinedText.includes('913 296 033'), false);
  assert.equal(combinedText.includes('913296033'), false);
  assert.equal(combinedText.includes('s/ 2.00'), false);
  assert.equal(combinedText.includes('karolinakarleysorteos@gmail.com'), false);
});

test('December dynamics contain exact prizes and counts without old dynamic cars', () => {
  const sevenCarsCount = DECEMBER_SEVEN_CARS_DYNAMIC.prizes
    .filter((p) => p.category === 'car')
    .reduce((acc, item) => acc + item.quantity, 0);
  assert.equal(sevenCarsCount, 7);
  assert.equal(DECEMBER_SEVEN_CARS_DYNAMIC.prizes.length, 9);

  // Jeep, PlayStation, and cash use existing images; other prizes use clean icons (no imageUrl)
  const jeep = DECEMBER_SEVEN_CARS_DYNAMIC.prizes.find((p) => p.id === 'dec-jeep-compass');
  assert.equal(jeep?.imageUrl, OFFICIAL_IMAGES.jeepCompass);
  const tcross = DECEMBER_SEVEN_CARS_DYNAMIC.prizes.find((p) => p.id === 'dec-vw-tcross');
  assert.equal(tcross?.imageUrl, undefined);
  const ps5 = DECEMBER_SEVEN_CARS_DYNAMIC.prizes.find((p) => p.id === 'dec-ps5-pro');
  assert.equal(ps5?.imageUrl, OFFICIAL_IMAGES.playstation);

  // Flash dynamic has 6 prize cards
  assert.equal(DECEMBER_FLASH_DYNAMIC.prizes.length, 6);
  const frontier = DECEMBER_FLASH_DYNAMIC.prizes.find((p) => p.id === 'flash-nissan-frontier');
  assert.equal(frontier?.imageUrl, undefined);
  assert.equal(frontier?.quantity, 1);

  // November archive preserves 10 zero-km cars across 12 cards
  assert.equal(NOVEMBER_PRIZES.length, 12);
  const novCars = NOVEMBER_PRIZES.filter((p) => p.category === 'car').reduce(
    (acc, item) => acc + item.quantity,
    0
  );
  assert.equal(novCars, 10);
});

test('official social links contain only TikTok and YouTube with exact URLs', () => {
  assert.equal(OFFICIAL_SOCIAL_LINKS.length, 2);
  assert.equal(OFFICIAL_SOCIAL_LINKS[0].platform, 'tiktok');
  assert.equal(OFFICIAL_SOCIAL_LINKS[0].url, 'https://www.tiktok.com/@karolinakarley2');
  assert.equal(OFFICIAL_SOCIAL_LINKS[1].platform, 'youtube');
  assert.equal(OFFICIAL_SOCIAL_LINKS[1].url, 'https://www.youtube.com/@karolinakarley12');
});

test('maskParticipantName partially hides names like Ma*** G***', () => {
  assert.equal(maskParticipantName('María Gómez'), 'Ma*** G***');
  assert.equal(maskParticipantName('Juan Carlos Pérez'), 'Ju*** C*** P***');
});

test('searchParticipantByExactPhone enforces disabled state and exact-match privacy rules', () => {
  const sampleRecords = [{ phone: '999888777', fullName: 'María Gómez' }];

  const disabledResult = searchParticipantByExactPhone('999888777', sampleRecords, false);
  assert.equal(disabledResult.status, 'disabled');
  assert.equal(disabledResult.maskedName, undefined);

  const partialResult = searchParticipantByExactPhone('99988', sampleRecords, true);
  assert.equal(partialResult.status, 'invalid_query');

  const exactResult = searchParticipantByExactPhone('999 888 777', sampleRecords, true);
  assert.equal(exactResult.status, 'participating');
  assert.equal(exactResult.message, 'Sí estás participando');
  assert.equal(exactResult.maskedName, 'Ma*** G***');

  const missingResult = searchParticipantByExactPhone('911222333', sampleRecords, true);
  assert.equal(missingResult.status, 'not_found');
  assert.equal(missingResult.message, 'No encontramos tu número');
});

test('isValidExactPeruvianPhone requires 9 digits starting with 9', () => {
  assert.equal(isValidExactPeruvianPhone('927836047'), true);
  assert.equal(isValidExactPeruvianPhone('927 836 047'), true);
  assert.equal(isValidExactPeruvianPhone('123456789'), false);
  assert.equal(isValidExactPeruvianPhone('92783604'), false);
});

test('normalizeParticipantSearchText uppercases, strips tildes and asterisks, and collapses spaces', () => {
  assert.equal(normalizeParticipantSearchText('  María   Pér*  '), 'MARIA PER');
  assert.equal(normalizeParticipantSearchText('José   Ángel*'), 'JOSE ANGEL');
  assert.equal(normalizeParticipantSearchText('Noemí   Muñ*'), 'NOEMI MUÑ');
  assert.equal(normalizeParticipantSearchText('- manuel   agustín '), '- MANUEL AGUSTIN');
});

test('hasMinimumThreeLetters enforces at least 3 alphabetical characters', () => {
  assert.equal(hasMinimumThreeLetters('Ma'), false);
  assert.equal(hasMinimumThreeLetters('A* '), false);
  assert.equal(hasMinimumThreeLetters('-- '), false);
  assert.equal(hasMinimumThreeLetters('Mar'), true);
  assert.equal(hasMinimumThreeLetters('Maria Per'), true);
  assert.equal(hasMinimumThreeLetters('- Man'), true);
});

test('getParticipantFileKey resolves A-Z to letter and non-A-Z to OTROS', () => {
  assert.equal(getParticipantFileKey('Maria Per'), 'M');
  assert.equal(getParticipantFileKey('  árbol '), 'A');
  assert.equal(getParticipantFileKey('zulema'), 'Z');
  assert.equal(getParticipantFileKey('- MANUEL'), 'OTROS');
  assert.equal(getParticipantFileKey('& D DECOR'), 'OTROS');
});

test('filterAndSortParticipants matches prefix, sorts descending by tickets, and limits to 10 results', () => {
  const records: ParticipantJsonRecord[] = Array.from({ length: 15 }, (_, i) => ({
    nombre: `MARIA PER${i}*`,
    tickets: (i + 1) * 5,
    ultima_fecha: '23/11/2026 20:00:00',
    primera_fecha: '19/11/2026 10:00:00',
  }));
  records.push({
    nombre: 'MARIO PER*',
    tickets: 999,
    ultima_fecha: '23/11/2026 23:00:00',
    primera_fecha: '19/11/2026 10:00:00',
  });

  const results = filterAndSortParticipants(records, '  maría   pér* ');
  assert.equal(results.length, 10);
  assert.equal(results[0].nombre, 'MARIA PER14*');
  assert.equal(results[0].tickets, 75);
  assert.equal(results[9].nombre, 'MARIA PER5*');
  assert.equal(results[9].tickets, 30);

  assert.equal(
    PARTICIPANT_SEARCH_COPY.helpText,
    'Escríbelo tal como te sale en tu comprobante de Yape: tu primer nombre y las 3 primeras letras de tu apellido. Ejemplo: Maria Per'
  );
  assert.equal(PARTICIPANT_SEARCH_COPY.loadError, 'No pudimos cargar la lista, intenta de nuevo');
  assert.equal(
    PARTICIPANT_SEARCH_COPY.noMatches,
    'No encontramos ese nombre. Revisa cómo te aparece en tu comprobante de Yape o conserva tu captura de pago.'
  );
  assert.equal(
    PARTICIPANT_SEARCH_COPY.fixedFooterDisclaimer,
    'Los nombres aparecen recortados, por lo que puede haber más de una persona con coincidencia. Esta lista no es oficial: proviene del archivo publicado por la organizadora y está actualizada al 23/11/2026. Tu captura de pago es tu comprobante.'
  );
});

test('formatSecondsFromBaseDate and buildTicketDetailEntries convert seconds from 12/11/2026 00:00:00 without timezone drift', () => {
  assert.deepEqual(formatSecondsFromBaseDate(0), {
    fecha: '12/11/2026',
    hora: '00:00:00',
  });
  assert.deepEqual(formatSecondsFromBaseDate(184), {
    fecha: '12/11/2026',
    hora: '00:03:04',
  });

  const entries = buildTicketDetailEntries([86400 + 3600, 184, 86400 + 10]);
  assert.equal(entries.length, 3);
  assert.deepEqual(entries[0], {
    numero: 1,
    secondsFromBase: 184,
    fecha: '12/11/2026',
    hora: '00:03:04',
  });
  assert.deepEqual(entries[1], {
    numero: 2,
    secondsFromBase: 86410,
    fecha: '13/11/2026',
    hora: '00:00:10',
  });
  assert.deepEqual(entries[2], {
    numero: 3,
    secondsFromBase: 90000,
    fecha: '13/11/2026',
    hora: '01:00:00',
  });

  const summaries = buildDayTicketSummaries(entries);
  assert.deepEqual(summaries, [
    {
      fecha: '12/11/2026',
      count: 1,
      firstTime: '00:03:04',
      lastTime: '00:03:04',
    },
    {
      fecha: '13/11/2026',
      count: 2,
      firstTime: '00:00:10',
      lastTime: '01:00:00',
    },
  ]);

  assert.equal(doesTicketTimeMatch('00:03:04', '00:03:04'), true);
  assert.equal(doesTicketTimeMatch('00:03:04', '00:03'), true);
  assert.equal(doesTicketTimeMatch('00:03:04', ''), false);
  assert.equal(
    PARTICIPANT_DETAIL_COPY.fixedNotice,
    'Este nombre aparece recortado, por lo que estos tickets pueden pertenecer a más de una persona. Compara la fecha y la hora con tu comprobante de Yape.'
  );
  assert.equal(PARTICIPANT_DETAIL_COPY.loadError, 'No pudimos cargar el detalle, intenta de nuevo');
});

test('filterAndSortDecemberParticipants supports forward prefix and reverse prefix when saved name has >= 5 letters', () => {
  const records: DecemberParticipantJsonRecord[] = [
    {
      nombre: 'MARIA PEREZ*',
      tickets: 10,
      primera_fecha: '01/12/2026 00:05:24',
      ultima_fecha: '07/12/2026 23:50:38',
      tickets_cuenta1: 2,
      tickets_cuenta2: 8,
    },
    {
      nombre: 'MARIA PER*',
      tickets: 50,
      primera_fecha: '01/12/2026 00:05:24',
      ultima_fecha: '07/12/2026 23:50:38',
      tickets_cuenta1: 5,
      tickets_cuenta2: 45,
    },
    {
      nombre: 'MARI*',
      tickets: 99,
      primera_fecha: '01/12/2026 00:05:24',
      ultima_fecha: '07/12/2026 23:50:38',
      tickets_cuenta1: 0,
      tickets_cuenta2: 99,
    },
  ];

  // "MARIA PEREZ GOMEZ" should match "MARIA PEREZ*" (10 letters >= 5) and "MARIA PER*" (8 letters >= 5),
  // but NOT "MARI*" (4 letters < 5)
  const matches = filterAndSortDecemberParticipants(records, 'María Pérez Gómez');
  assert.equal(matches.length, 2);
  assert.equal(matches[0].nombre, 'MARIA PER*');
  assert.equal(matches[1].nombre, 'MARIA PEREZ*');
});

test('buildDecemberTicketDetailEntries combines c1 and c2 from 01/12/2026 and 08/12/2026 bases cleanly', () => {
  assert.deepEqual(formatSecondsFromDecemberBase(324, '7-carros'), {
    fecha: '01/12/2026',
    hora: '00:05:24',
  });
  assert.deepEqual(formatSecondsFromDecemberBase(38201, 'flash-frontier'), {
    fecha: '08/12/2026',
    hora: '10:36:41',
  });

  const combined = buildDecemberTicketDetailEntries(
    { c1: [374, 324], c2: [350] },
    '7-carros'
  );
  assert.equal(combined.length, 3);
  assert.deepEqual(combined[0], {
    numero: 1,
    secondsFromBase: 324,
    fecha: '01/12/2026',
    hora: '00:05:24',
    cuenta: DECEMBER_SEARCH_COPY.account1Label,
  });
  assert.deepEqual(combined[1], {
    numero: 2,
    secondsFromBase: 350,
    fecha: '01/12/2026',
    hora: '00:05:50',
    cuenta: DECEMBER_SEARCH_COPY.account2Label,
  });
  assert.deepEqual(combined[2], {
    numero: 3,
    secondsFromBase: 374,
    fecha: '01/12/2026',
    hora: '00:06:14',
    cuenta: DECEMBER_SEARCH_COPY.account1Label,
  });

  // Handles missing c1 gracefully (as in flash-frontier JSON)
  const onlyC2 = buildDecemberTicketDetailEntries({ c2: [38201] }, 'flash-frontier');
  assert.equal(onlyC2.length, 1);
  assert.equal(onlyC2[0].cuenta, 'Group Karolina Karley SAC');
  assert.equal(onlyC2[0].fecha, '08/12/2026');
  assert.equal(onlyC2[0].hora, '10:36:41');
});

test('flexible time search parses 24h, 12h AM/PM, compact digits and finds closest tickets', () => {
  assert.equal(parseFlexibleTimeQuery('00:').isStructured, true);
  assert.equal(parseFlexibleTimeQuery('00:').hour, 0);
  assert.equal(parseFlexibleTimeQuery('21:17:').hour, 21);
  assert.equal(parseFlexibleTimeQuery('21:17:').minute, 17);
  assert.equal(parseFlexibleTimeQuery('9:17 pm').normalized24h, '21:17');
  assert.equal(parseFlexibleTimeQuery('9:17 pm').convertedFrom12h, true);
  assert.equal(parseFlexibleTimeQuery('12:03:04 a. m.').normalized24h, '00:03:04');
  assert.equal(parseFlexibleTimeQuery('211708').normalized24h, '21:17:08');
  assert.equal(parseFlexibleTimeQuery('2117').normalized24h, '21:17');
  assert.equal(parseFlexibleTimeQuery('21 17 08').normalized24h, '21:17:08');

  assert.equal(doesTicketTimeMatch('21:17:08', '9:17 pm'), true);
  assert.equal(doesTicketTimeMatch('21:17:08', '211708'), true);
  assert.equal(doesTicketTimeMatch('21:17:08', '9:17:08 p. m.'), true);
  assert.equal(doesTicketTimeMatch('00:03:04', '12:03 am'), true);

  assert.equal(formatTime12h('21:17:08'), '9:17:08 p. m.');
  assert.equal(formatTime12h('00:03:04'), '12:03:04 a. m.');
  assert.equal(formatDateWithWeekdayEs('08/12/2026'), 'Martes 08/12/2026');

  const entries = buildDecemberTicketDetailEntries({ c2: [38201, 38205, 39000] }, 'flash-frontier');
  // 38201 -> 10:36:41, 38205 -> 10:36:45
  const closest = findClosestTicketsByTime(entries, '10:36:43');
  assert.equal(closest.length, 3);
  assert.equal(closest[0].entry.hora, '10:36:41');
  assert.equal(closest[0].diffLabel, '2 segundos antes');
  assert.equal(closest[1].entry.hora, '10:36:45');
  assert.equal(closest[1].diffLabel, '2 segundos después');
});


