/* ============================================================
   УРОКИ. Каждый урок — обычный HTML-файл, который вы уже делаете.
   Ничего переписывать не нужно: файл кладётся рядом с остальными,
   а сюда дописывается одна строка.

     {
       id:    'travel',                  // латиницей, потом не менять
       title: 'Travel',                  // как называется у ученика
       sub:   'Matchmakers · A1–A2',     // подпись помельче
       emoji: '✈️',
       file:  'lesson-travel.html',      // имя файла в этой же папке
       date:  '11 Aug'
     }

   Список упражнений внутри урока приложение соберёт само —
   по заголовкам, которые уже есть в вашем файле. Ученик открывает
   урок, жмёт ☰ справа вверху и находит нужное упражнение по названию.
   ============================================================ */

window.LESSONS = [
  {
    id: 'revision',
    title: 'Big Revision · since September',
    sub: 'Holiday homework · grammar, words, songs, final check',
    emoji: '🧠',
    file: 'lesson-revision.html',
    date: '28 Dec',
    heads: '.section > h3'
  },
  {
    id: 'xmas2',
    title: 'Christmas · Second Edition',
    sub: 'Homework · speak, record, send to your teacher',
    emoji: '🔔',
    file: 'lesson-xmas2.html',
    date: '28 Dec',
    heads: '.section > h3'
  },
  {
    id: 'less',
    title: 'Olivia Rodrigo · less',
    sub: 'Song lesson · memories, feelings, talking',
    emoji: '🌧️',
    file: 'lesson-less.html',
    date: '15 Dec',
    heads: '.section > h3'
  },
  {
    id: 'honeybee',
    title: 'Olivia Rodrigo · honeybee',
    sub: 'Song lesson · listening, reading, speaking',
    emoji: '🐝',
    file: 'lesson-honeybee.html',
    date: '15 Dec',
    heads: '.section > h3'
  },
  {
    id: 'newyear',
    title: 'Happy New Year',
    sub: 'Holiday lesson · bingo, reading, video',
    emoji: '🎄',
    file: 'lesson-newyear.html',
    date: '8 Dec'
  },
  {
    id: 'city',
    title: 'And Just Like That',
    sub: 'Speaking course · A1–A2 · 3 lessons + homework + final test + grammar',
    emoji: '🗽',
    file: 'lesson-city.html',
    date: '20 Sep'
  },
  {
    id: 'travel',
    title: 'Travel',
    sub: 'Matchmakers · A1–A2 · 4 chapters',
    emoji: '✈️',
    file: 'lesson-travel.html',
    date: '11 Aug',
    /* если заполнить hwId и hwName, на карточке появится кнопка с домашкой */
  }
];
