/* =====================================================================
   MORE! 2 – Unit 5: Where’s the supermarket? (Directions)
   Unit-Datei für den Englisch-Lerntrainer (Format siehe ANLEITUNG.md)
   Schwerpunkt: Lerncoach (beibringen, erklären, nachfragen, verbessern)
   HÜ 8 Gebäude + Weg gehen · HÜ 9 Wo ist es? + höflich fragen · HÜ 10 Zeitungsartikel + SMS mit Wegbeschreibung
   Lesetext und alle Sätze sind selbst geschrieben (nicht aus dem Buch).
   ===================================================================== */
registerUnit({
  id: 'more2-u5-directions',
  book: 'MORE! 2',
  title: 'Unit 5 – Where’s the supermarket?',
  // Die HÜs dieser Unit heißen HÜ 8 bis HÜ 10 (Unit 4 endete mit HÜ 7)
  hwStart: 8,

  // gleichwertige Formulierungen (gelten in allen Aufgaben, auch im Vokabeltraining)
  normalize: [
    ["\\b(go|walk) straight (on|ahead)\\b", "go straight on"],
    ["\\bwalk\\b", "go"],
    ["\\b1st\\b", "first"], ["\\b2nd\\b", "second"], ["\\b3rd\\b", "third"],
    ["\\btake the (first|second|third) (street|road|turning|turn) (on the |to the )?(left|right)\\b", "take the $1 $4"],
    ["\\bon your (left|right)\\b", "on the $1"],
    ["\\bon the (left|right)(-hand| hand)? side\\b", "on the $1"],
    ["\\bit is\\b", "it's"], ["\\bwhere is\\b", "where's"],
    ["\\baround the corner\\b", "round the corner"],
    ["\\bchemists?'?s?\\b", "chemist's"],
    ["\\btrain station\\b", "railway station"],
    ["\\bthe station\\b", "the railway station"],
    ["\\btourist information( office| centre| center)?\\b", "tourist office"]
  ],

  // Silbentrennung für die Silben-Bausteine im LRS-Modus – nur Ausnahmen, alles andere trennt das Programm selbst
  syllables: {somewhere: 'some-where', politely: 'po-lite-ly', square: 'squ-are', guest: 'gu-est', chemist: 'chem-ist', opening: 'o-pen-ing'},

  // falsche Bausteine für die Hilfe-Stufe 3 (typische Verwechslungen)
  distract: ['of', 'go', 'at', 'passed', 'before'],

  /* ---------- Wortschatz ---------- */
  // Bild zum Wort für die Hilfe bei Schreib-Wiederholungen (erscheint erst nach dem 1. Fehler)
  wordImg: 'units/bilder/u5-{id}.jpg',
  words: {
    // Gebäude (Buildings)
    'bank':            {en: 'bank', de: 'Bank', cat: 'building', ex: ['I need some money. Let’s go to the ___.', 'Dad gets money at the ___.']},
    'church':          {en: 'church', de: 'Kirche', cat: 'building', ex: ['On Sunday morning, the bells of the ___ ring.', 'On Sundays, my grandma goes to the old ___ in the village.']},
    'police-station':  {en: 'police station', de: 'Polizeistation', cat: 'building', ex: ['Someone took my bike! I must go to the ___.', 'The police drive back to the ___ in their car.']},
    'supermarket':     {en: 'supermarket', de: 'Supermarkt', cat: 'building', ex: ['We need milk, bread and apples. Let’s go to the ___.', 'Mum buys milk, bread and apples at the ___.']},
    'chemist':         {en: 'chemist’s', de: 'Apotheke, Drogerie', cat: 'building', ex: ['I’m ill. Can you get me some medicine from the ___?', 'You can buy medicine at the ___.']},
    'cinema':          {en: 'cinema', de: 'Kino', cat: 'building', ex: ['Let’s watch the new film at the ___ tonight.', 'We bought popcorn and watched a film at the ___.']},
    'post-office':     {en: 'post office', de: 'Postamt, Post', cat: 'building', ex: ['I want to send this letter to my grandma. Where’s the ___?', 'You can send letters and cards at the ___.']},
    'restaurant':      {en: 'restaurant', de: 'Restaurant', cat: 'building', ex: ['For Mum’s birthday, we had dinner at an Italian ___.', 'We had pizza for dinner at the Italian ___.']},
    'tourist-office':  {en: 'tourist office', de: 'Touristeninformation', cat: 'building', ex: ['You can get a free map of the town at the ___.', 'We are new in this town. Let’s ask at the ___ what we can visit.']},
    'music-shop':      {en: 'music shop', de: 'Musikgeschäft', cat: 'building', ex: ['My brother bought a new guitar at the ___.', 'You can buy guitars and pianos at the ___.']},
    'railway-station': {en: 'railway station', de: 'Bahnhof', cat: 'building', ex: ['Our train leaves at eight. Let’s meet at the ___.', 'All the trains to Vienna leave from this ___.'], alt: ['train station']},
    'hospital':        {en: 'hospital', de: 'Krankenhaus', cat: 'building', ex: ['Tom broke his leg. His dad took him to the ___.', 'Doctors and nurses work in a ___.']},
    // MORE Words and Phrases
    'cross':           {en: 'cross', de: 'überqueren', cat: 'verb', ex: ['Look left and right before you ___ the street.', 'There’s a bridge. We can ___ the river here.']},
    'map':             {en: 'map', de: '(Land-)Karte, Stadtplan', cat: 'noun', ex: ['I don’t know this town. Have you got a ___?', 'Look at the ___. The museum is next to the park.']},
    'second':          {en: 'second', de: 'zweiter/zweite/zweites; Sekunde', cat: 'other', noImg: true, ex: ['January is the first month. February is the ___ month.', 'Don’t take the first street. Take the ___ street on the left.']},
    'go-straight-on':  {en: 'go straight on', de: 'geradeaus weitergehen', cat: 'other', ex: ['Don’t turn left or right. Just ___.', 'At the traffic lights, don’t turn – ___ to the end of the street.']},
    'airport':         {en: 'airport', de: 'Flughafen', cat: 'noun', ex: ['We go to the ___ because we want to fly to London.', 'We took a taxi to the ___ because we wanted to fly to Spain.']},
    'change-trains':   {en: 'change trains', de: 'umsteigen', cat: 'verb', ex: ['This train doesn’t go to Graz. You have to ___ in Bruck.', 'Get off at the next station and ___ there.']},
    'most-of-the-time':{en: 'most of the time', de: 'meistens', cat: 'other', noImg: true, ex: ['I walk to school ___, but when it rains, I take the bus.', 'Our cat sleeps ___. It only wakes up for food.']},
    'pocket':          {en: 'pocket', de: 'Tasche (bei Kleidungsstücken)', cat: 'noun', ex: ['Where’s my phone? – It’s in your jacket ___.', 'He put the key in the ___ of his jeans.']},
    'slow':            {en: 'slow', de: 'langsam', cat: 'adj', ex: ['Hurry up! Why are you so ___ today?', 'This old computer is so ___! It takes ten minutes to start.']},
    'somewhere':       {en: 'somewhere', de: 'irgendwo', cat: 'other', noImg: true, ex: ['I can’t find my keys. They must be ___ in the house.', 'Let’s go ___ nice for the holidays.']},
    'underground':     {en: 'underground', de: 'U-Bahn', cat: 'noun', ex: ['In London, you can take the ___. The trains go under the city.', 'The ___ is faster than the bus because there are no traffic jams under the ground.']},
    'market-square':   {en: 'market square', de: 'Marktplatz', cat: 'noun', ex: ['On Saturdays, farmers sell fruit and vegetables on the ___.', 'The town hall and the big fountain are on the ___.']},
    'simply':          {en: 'simply', de: 'einfach', cat: 'other', noImg: true, ex: ['It’s easy. You ___ go round the corner.', 'It’s easy to find. ___ go straight on.'], exAns: ['simply', 'Simply']},
    'comment':         {en: 'comment', de: 'Kommentar; kommentieren', cat: 'noun', ex: ['Lisa wrote a nice ___ under my photo.', 'You can write a ___ under the video.']},
    'feedback':        {en: 'feedback', de: 'Feedback, Rückmeldung', cat: 'noun', noPl: true, ex: ['Our teacher gave us ___ on our homework.', 'Thanks for your ___ – now I know what I can do better.']},
    'guest':           {en: 'guest', de: 'Gast', cat: 'noun', ex: ['We invited twenty ___ to the party.', 'The hotel has room for fifty ___.'], exAns: ['guests', 'guest']},
    'offer':           {en: 'offer', de: 'anbieten', cat: 'verb', ex: ['Can I ___ you a cup of tea?', 'The shop wants to ___ free ice cream to all children.']},
    'opening':         {en: 'opening', de: 'Eröffnung', cat: 'noun', ex: ['The ___ of the new sports centre is next Saturday.', 'Hundreds of people came to the ___ of the new zoo.']},
    'positive':        {en: 'positive', de: 'positiv', cat: 'adj', ex: ['Most people liked the film. The comments were very ___.', 'Don’t only say bad things – say something ___, too!']},
    'review':          {en: 'review', de: 'Rezension, Bewertung', cat: 'noun', ex: ['I read a bad ___ of this hotel on the internet, so we didn’t go there.', 'The new film got a great ___ in the newspaper.']},
    'the-worst':       {en: 'the worst', de: 'der/die/das schlechteste', cat: 'other', noImg: true, ex: ['It rained every day. It was ___ holiday ever!', 'I got an F. That’s ___ mark in the class.']},
    'bother':          {en: 'bother', de: 'stören', cat: 'verb', ex: ['Sorry to ___ you, but can you tell me the time?', 'Please don’t ___ me now – I’m doing my homework.']},
    'bus-stop':        {en: 'bus stop', de: 'Bushaltestelle', cat: 'noun', ex: ['We waited at the ___ for twenty minutes, but the bus didn’t come.', 'The number 5 bus stops at the ___ in front of our school.']},
    'fountain':        {en: 'fountain', de: '(Spring-)Brunnen', cat: 'noun', ex: ['In summer, children play with the water of the ___.', 'The ___ on the market square is full of water.']},
    'interrupt':       {en: 'interrupt', de: 'unterbrechen', cat: 'verb', ex: ['Please don’t ___ me. Let me finish my sentence!', 'Sorry to ___, but the bus is leaving.']},
    'politely':        {en: 'politely', de: 'höflich', cat: 'other', noImg: true, ex: ['Say “please” and “thank you” and ask ___.', 'The boy ___ asked the woman for the way.']},
    'traffic-lights':  {en: 'traffic lights', de: 'Verkehrsampel', cat: 'noun', ex: ['Stop! The ___ are red.', 'Wait at the ___ until they are green.']}
  },

  /* ---------- Typische Fehler → Hinweis (Muster auf die kleingeschriebene Antwort) ---------- */
  errors: [
    {re: "\\bopposite (of|to|from)\\b", hint: 'Nach opposite steht kein „of“, „to“ oder „from“ – einfach: opposite the bank.'},
    {re: "\\bnext (?!to\\b)(the|a|an|my|your)\\b", hint: 'Es fehlt ein kleines Wort: next to (= neben).'},
    {re: "\\bin front (?!of\\b)", hint: 'in front braucht noch of: in front of the …'},
    {re: "\\bbehind of\\b", hint: 'Nach behind steht kein „of“ – einfach: behind the church.'},
    {re: "\\b(is|are|it's) before the\\b", hint: 'before heißt „vor“ nur zeitlich (before lunch). Für einen Ort sagt man in front of.'},
    {re: "\\bgo (left|right)\\b", hint: 'Beim Abbiegen sagt man turn: turn left / turn right.'},
    {re: "\\b(at|in) the (left|right)\\b(?! of)", hint: 'Man sagt on the left / on the right.'},
    {re: "\\btake the (one|two|three|1|2|3)\\b", hint: 'Hier brauchst du first, second, third: take the second left.'},
    {re: "\\b(go|went) over the (street|road)\\b", hint: 'Über die Straße gehen heißt cross the street.'},
    {re: "\\bgo straight(?! (on|past|to|across|over|down|up|along|into)\\b)", hint: 'Fast! Es fehlt noch ein kleines Wort: go straight on.'},
    {re: "\\bas far (?!as\\b)", hint: 'as far as – mit zwei Mal as: as far as the church.'},
    {re: "\\b(go|went) passed\\b", hint: 'passed ist eine Verbform. „vorbei“ heißt past: go past the bank.'},
    {re: "\\b(round|on) corner\\b", hint: 'Es fehlt the: on the corner / round the corner.'},
    {re: "\\b(finded|haved|heared|holded|maked|meeted|payed|sayed|selled|sended|shooted|sitted|standed|telled|winned)\\b", hint: 'Das ist ein unregelmäßiges Verb – schau in der Verbliste nach (z. B. find – found).'}
  ],

  /* ---------- Stadtplan für den Lerncoach ----------
     # Straße · . leer · * Du (Pfeil = Blickrichtung) · Buchstaben = Orte aus legend.
     Gedachte Straßennamen (nur zur Orientierung, nicht auf dem Plan): Hauptstraße von ⭐ nach oben = High Street,
     1. Querstraße = Park Lane, 2. Querstraße = Church Street, oberste Querstraße = Station Road. */
  maps: {
    town: {dir: 'up', rows: [
      '.H.S.C.',
      '#######',
      '.RB#FUK',
      '#######',
      '.TP#ME.',
      '#######',
      '..L#YX.',
      '...*...'],
      legend: {H: ['🏥', 'hos­pi­tal'], S: ['🚉', 'rail­way sta­tion'], C: ['🎬', 'cin­ema'],
               R: ['🍽️', 'res­tau­rant'], B: ['🏦', 'bank'], F: ['⛲', 'foun­tain'], U: ['⛪', 'church'], K: ['🌳', 'park'],
               T: ['ℹ️', 'tour­ist of­fice'], P: ['📮', 'post of­fice'], M: ['🎸', 'music shop'], E: ['💊', 'chem­ist’s'],
               L: ['👮', 'po­lice sta­tion'], Y: ['🚏', 'bus stop'], X: ['🛒', 'super­mar­ket']}},
    // derselbe Plan – aber Susan kommt aus dem Bahnhof und geht nach UNTEN (links und rechts tauschen!)
    station: {dir: 'down', rows: [
      '.H.S.C.',
      '###*###',
      '.RB#FUK',
      '#######',
      '.TP#MEZ',
      '#######',
      '..L#YX.'],
      legend: {H: ['🏥', 'hos­pi­tal'], S: ['🚉', 'rail­way sta­tion'], C: ['🎬', 'cin­ema'],
               R: ['🍽️', 'res­tau­rant'], B: ['🏦', 'bank'], F: ['⛲', 'foun­tain'], U: ['⛪', 'church'], K: ['🌳', 'park'],
               T: ['ℹ️', 'tour­ist of­fice'], P: ['📮', 'post of­fice'], M: ['🎸', 'music shop'], E: ['💊', 'chem­ist’s'],
               L: ['👮', 'po­lice sta­tion'], Y: ['🚏', 'bus stop'], X: ['🛒', 'super­mar­ket'], Z: ['🏠', 'my house']}}
  },

  /* ---------- Lesetext ---------- */
  readings: {
    lost: {
      title: 'Lost in London',
      text: `LONDON – On Saturday, 78-year-old Herbert Gruber from Graz flew to London to visit his son Martin. Martin wanted to pick him up from the airport, but his car broke down. “Take the underground, Dad,” he said on the phone. “Change trains at Green Park and get off at Camden.”

Mr Gruber got on the train, but he was very tired and fell asleep. He didn’t change trains. When he woke up, he was somewhere in east London. His phone was dead, and he couldn’t find the paper with Martin’s address.

Martin waited at the station in Camden for three hours. Then he called the police. “My dad is slow, and he gets lost most of the time,” he told them.

The next morning, a twelve-year-old girl, Priya, saw an old man on the market square. He sat next to the fountain and held a map in his hands. “Sorry to bother you,” Priya said politely. “Can I help you?” Mr Gruber showed her his map. Then Priya looked in his coat pocket – and found the paper with the address!

She took him to the police station. An hour later, father and son met again. “Next time,” Mr Gruber laughed, “I’ll simply take a taxi.”`,
      // Wort-Hilfe im Zusammenhang (antippen / Maus darüber). Unit-Wörter bewusst nicht übersetzt.
      glosses: {'78-year-old': '78-jährige', 'flew to London': 'flog nach London', 'pick him up': 'ihn abholen', 'his car broke down': 'sein Auto hatte eine Panne', 'get off': 'aussteigen', 'got on the train': 'stieg in den Zug ein', 'fell asleep': 'schlief ein', 'woke up': 'aufwachte', 'east London': 'im Osten Londons', 'His phone was dead': 'Sein Akku war leer', 'the paper with Martin’s address': 'den Zettel mit Martins Adresse', 'he gets lost': 'er verirrt sich', 'The next morning': 'am nächsten Morgen', 'held': 'hielt', 'in his hands': 'in den Händen', 'showed her': 'zeigte ihr', 'took him to': 'brachte ihn zu', 'An hour later': 'eine Stunde später', 'laughed': 'lachte', 'take a taxi': 'ein Taxi nehmen'},
      gist: [
        {q: 'Who found the paper with the address?', right: 'A girl called Priya.', wrong: ['Mr Gruber’s son Martin.', 'A police officer.', 'Mr Gruber himself.'], tip: 'Denk an den vierten Absatz: Wer hat in die Manteltasche geschaut?'}
      ],
      questions: [
        {q: 'Why didn’t Martin come to the airport?', right: 'His car didn’t work.', wrong: ['He was at the police station.', 'He was asleep.', 'He was waiting in Graz.'], tip: 'Lies den ersten Absatz: Was ist mit Martins Auto passiert?', ref: 'but his car broke down'},
        {q: 'Where did Mr Gruber have to change trains?', right: 'At Green Park.', wrong: ['At Camden.', 'At the airport.', 'In east London.'], tip: 'Camden ist das Ziel, nicht der Ort zum Umsteigen. Lies, was Martin am Telefon sagt.', ref: 'Change trains at Green Park'},
        {q: 'Why did Mr Gruber end up in the wrong part of London?', right: 'He fell asleep on the train.', wrong: ['His phone didn’t work.', 'He took the wrong bus.', 'He lost his map.'], tip: 'Sein Akku war leer – aber das war nicht der Grund. Lies den Anfang des zweiten Absatzes.', ref: 'he was very tired and fell asleep'},
        {q: 'Martin waited for three hours before he called the police.', tf: true, tip: 'Lies den dritten Absatz.', ref: 'Martin waited at the station in Camden for three hours.'},
        {q: 'Where was the paper with the address?', right: 'In Mr Gruber’s coat.', wrong: ['In the map.', 'Next to the fountain.', 'At the police station.'], tip: 'Lies das Ende des vierten Absatzes: Wo hat Priya nachgeschaut?', ref: 'Then Priya looked in his coat pocket'}
      ]
    }
  },

  scenes: {},

  /* ---------- Hausübungen ---------- */
  homeworks: [
    /* ===== HÜ 8 (1. HÜ dieser Unit) – Gebäude und Weg gehen ===== */
    {
      title: 'Buildings and Directions',
      control: {words: 2, nSentences: 2, sentences: [
        {de: 'Geh geradeaus und biege links ab.', ans: ['Go straight on and turn left.', 'Go straight on. Turn left.', 'Go straight on, then turn left.', 'Go straight on and then turn left.', 'Go straight on. Then turn left.']},
        {de: 'Nimm die zweite Straße rechts.', ans: ['Take the second right.']},
        {de: 'Geh an der Kirche vorbei.', ans: ['Go past the church.']},
        {de: 'Geh geradeaus bis zum Bahnhof.', ans: ['Go straight on as far as the railway station.', 'Go straight on to the railway station.']}
      ]},
      tasks: [
        {t: 'intro', title: 'Wo ist …? – Wegbeschreibungen', text: 'Heute lernst du die **Gebäude in einer Stadt** und wie du jemandem **den Weg beschreibst** – zum Beispiel einem Touristen, der den Bahnhof sucht.\n\n- Der **Lerncoach** 🧑‍🏫 zeigt dir zuerst die Gebäude und dann Schritt für Schritt, wie man einen Weg beschreibt. Wenn etwas schwierig ist, erklärt er es dir und ihr übt es gleich noch einmal.\n- Danach übst du alles mit anderen Aufgaben.\n- Weißt du bei einer Schreibaufgabe etwas nicht, tippe auf **„Ich weiß es nicht“** – dann bekommst du eine Hilfe.'},
        {t: 'coach', title: 'Gebäude in der Stadt',
         w: ['bank', 'church', 'police-station', 'supermarket', 'chemist', 'cinema', 'post-office', 'restaurant', 'tourist-office', 'music-shop', 'railway-station', 'hospital'],
         goal: 'Hi! 👋 Bevor wir Wege beschreiben, lernst du die **Gebäude** kennen, die es in jeder Stadt gibt.\n\nZuerst zeige ich dir sechs Gebäude, dann übst du sie gleich. Danach kommen die nächsten sechs. Wenn du ein Wort nicht weißt, tippe einfach auf **„Ich weiß es nicht“** – dann helfe ich dir.',
         summary: '- 🏦 **bank** = Bank · ⛪ **church** = Kirche · 👮 **police station** = Polizeistation\n- 🛒 **supermarket** = Supermarkt · 💊 **chemist’s** = Apotheke · 🎬 **cinema** = Kino\n- 📮 **post office** = Post · 🍽️ **restaurant** = Restaurant · ℹ️ **tourist office** = Touristeninformation\n- 🎸 **music shop** = Musikgeschäft · 🚉 **railway station** = Bahnhof · 🏥 **hospital** = Krankenhaus',
         steps: [
          {title: 'Sechs Gebäude', need: 5,
           explain: 'Schau dir die Gebäude an und lies die Wörter leise mit:\n\n- 🏦 **bank** = Bank\n- ⛪ **church** = Kirche\n- 👮 **police station** = Polizeistation\n- 🛒 **supermarket** = Supermarkt\n- 💊 **chemist’s** = Apotheke\n- 🎬 **cinema** = Kino\n\nBank und supermarket klingen fast wie auf Deutsch. Gut merken musst du dir **chemist’s** (Apotheke) und **cinema** (Kino).',
           items: [
             {img: 'units/bilder/u5-bank.jpg', q: '🏦 Welches Gebäude ist das?', right: 'bank', wrong: ['church', 'cinema'],
              fix: {'church': 'church ist die Kirche ⛪. Hier siehst du das Euro-Zeichen – das ist die Bank.', 'cinema': 'cinema ist das Kino 🎬. Hier siehst du das Euro-Zeichen – das ist die Bank.'}},
             {img: 'units/bilder/u5-chemist.jpg', q: '💊 Hier kaufst du Medikamente. Welches Gebäude ist das?', right: 'chemist’s', wrong: ['cinema', 'supermarket'],
              fix: {'cinema': 'cinema ist das Kino 🎬. Medikamente kaufst du in der Apotheke: chemist’s.', 'supermarket': 'Im Supermarkt kaufst du Essen. Medikamente gibt es in der Apotheke: chemist’s.'}},
             {img: 'units/bilder/u5-cinema.jpg', q: '🎬 Hier siehst du einen Film. Welches Gebäude ist das?', right: 'cinema', wrong: ['church', 'police station'],
              fix: {'church': 'church ist die Kirche ⛪. Einen Film siehst du im Kino: cinema.', 'police station': 'Das ist die Polizeistation 👮. Einen Film siehst du im Kino: cinema.'}},
             {img: 'units/bilder/u5-police-station.jpg', q: '👮 Welches Gebäude ist das?', right: 'police station', wrong: ['supermarket', 'bank'],
              fix: {'supermarket': 'Der Supermarkt ist das Geschäft für Essen 🛒. Hier siehst du ein Polizeiauto – das ist die police station.', 'bank': 'Die Bank hat ein Euro-Zeichen 🏦. Hier siehst du ein Polizeiauto – das ist die police station.'}},
             {q: 'Du brauchst Milch, Brot und Äpfel. Wohin gehst du?', right: 'to the supermarket', wrong: ['to the chemist’s', 'to the church'],
              fix: {'to the chemist’s': 'In der Apotheke (chemist’s) gibt es Medikamente. Essen kaufst du im Supermarkt.', 'to the church': 'In der Kirche gibt es nichts zu kaufen. Essen kaufst du im Supermarkt.'}},
             {img: 'units/bilder/u5-church.jpg', q: '⛪ Welches Gebäude ist das?', right: 'church', wrong: ['bank', 'cinema'],
              fix: {'bank': 'Die Bank hat ein Euro-Zeichen 🏦. Hier siehst du einen Turm mit Glocke und Kreuz – das ist die Kirche: church.', 'cinema': 'Das Kino hat Filmrollen und Popcorn 🎬. Hier siehst du einen Turm mit Glocke – das ist die Kirche: church.'}},
             {q: 'Schreib auf Englisch: Kino 🎬', ans: ['cinema'], fix: {'kino': 'Das ist Deutsch. Auf Englisch beginnt es mit c.', 'cinama': 'Fast! Achte auf die Schreibweise: c-i-n-e-m-a.', 'sinema': 'Fast! Es beginnt mit c: c-i-n-e-m-a.'}, hint: 'Es beginnt mit c und hat 6 Buchstaben.'},
             {q: 'Schreib auf Englisch: Apotheke 💊', ans: ['chemist’s'], fix: {'pharmacy': 'Stimmt auch (so sagt man in Amerika)! Wir üben das britische Wort: che…', 'apotheke': 'Das ist Deutsch. Auf Englisch beginnt es mit che…'}, hint: 'Es beginnt mit che… und endet mit ’s.'}
           ],
           why: [{q: 'Warum schreibt man „the chemist’s“ mit ’s am Ende?', right: 'Es ist kurz für „das Geschäft des Apothekers“.', wrong: ['Weil es mehrere Apotheken gibt.', 'Weil alle Gebäude auf Englisch ’s haben.'],
                  why: 'chemist = Apotheker. the chemist’s (shop) = das Geschäft des Apothekers – also die Apotheke.'}],
           remember: 'bank · church = Kirche · police station · supermarket · chemist’s = Apotheke · cinema = Kino',
           can: 'Du kennst die ersten sechs Gebäude.'},

          {title: 'Noch sechs Gebäude', need: 5,
           explain: 'Hier sind die nächsten sechs Gebäude:\n\n- 📮 **post office** = Post\n- 🍽️ **restaurant** = Restaurant\n- ℹ️ **tourist office** = Touristeninformation\n- 🎸 **music shop** = Musikgeschäft\n- 🚉 **railway station** = Bahnhof\n- 🏥 **hospital** = Krankenhaus\n\nMerktrick: **railway** = Eisenbahn, **station** = Station → railway station = Bahnhof. **office** = Büro, Amt → post office = Postamt.',
           items: [
             {img: 'units/bilder/u5-railway-station.jpg', q: '🚉 Hier fahren die Züge ab. Welches Gebäude ist das?', right: 'railway station', wrong: ['police station', 'post office'],
              fix: {'police station': 'police station ist die Polizeistation 👮. Die Züge fahren am Bahnhof ab: railway station.', 'post office': 'post office ist die Post 📮. Die Züge fahren am Bahnhof ab: railway station.'}},
             {img: 'units/bilder/u5-hospital.jpg', q: '🚑 Du hast dir das Bein gebrochen. Wohin bringt dich der Krankenwagen?', right: 'to the hospital', wrong: ['to the railway station', 'to the restaurant'],
              fix: {'to the railway station': 'Am Bahnhof fahren Züge. Kranke kommen ins Krankenhaus: hospital.', 'to the restaurant': 'Im Restaurant isst man. Kranke kommen ins Krankenhaus: hospital.'}},
             {img: 'units/bilder/u5-post-office.jpg', q: '📮 Hier schickst du ein Paket. Welches Gebäude ist das?', right: 'post office', wrong: ['tourist office', 'music shop'],
              fix: {'tourist office': 'In der Touristeninformation ℹ️ bekommst du Tipps und Stadtpläne. Ein Paket schickst du bei der Post: post office.', 'music shop': 'Im Musikgeschäft 🎸 kaufst du Instrumente. Ein Paket schickst du bei der Post: post office.'}},
             {img: 'units/bilder/u5-tourist-office.jpg', q: 'ℹ️ Hier bekommst du als Tourist einen Stadtplan und Tipps. Welches Gebäude ist das?', right: 'tourist office', wrong: ['post office', 'hospital'],
              fix: {'post office': 'Bei der Post 📮 schickst du Briefe. Stadtpläne und Tipps gibt es in der Touristeninformation: tourist office.', 'hospital': 'Ins Krankenhaus 🏥 geht man, wenn man krank ist. Tipps gibt es in der Touristeninformation: tourist office.'}},
             {img: 'units/bilder/u5-music-shop.jpg', q: '🎸 Hier kaufst du eine Gitarre. Welches Geschäft ist das?', right: 'music shop', wrong: ['restaurant', 'supermarket'],
              fix: {'restaurant': 'Im Restaurant isst man 🍽️. Gitarren gibt es im Musikgeschäft: music shop.', 'supermarket': 'Im Supermarkt kaufst du Essen 🛒. Gitarren gibt es im Musikgeschäft: music shop.'}},
             {img: 'units/bilder/u5-restaurant.jpg', q: '🍽️ Hier isst du Pizza oder Schnitzel. Was ist das?', right: 'restaurant', wrong: ['hospital', 'tourist office'],
              fix: {'hospital': 'Das Krankenhaus 🏥 ist für Kranke. Pizza isst du im Restaurant.', 'tourist office': 'In der Touristeninformation ℹ️ bekommst du Tipps. Pizza isst du im Restaurant.'}},
             {q: 'Schreib auf Englisch: Bahnhof 🚉', ans: ['railway station'], fix: {'station': 'Fast! Vorne fehlt noch ein Wort: rail… station.', 'bahnhof': 'Das ist Deutsch. Auf Englisch: rail… station.', 'railway': 'Fast! Es fehlt noch das zweite Wort: railway station.', 'railwaystation': 'Fast! Es sind zwei Wörter: railway station.'}, hint: 'Eisenbahn = railway, dazu station.'},
             {q: 'Schreib auf Englisch: Krankenhaus 🏥', ans: ['hospital'], fix: {'krankenhaus': 'Das ist Deutsch. Auf Englisch beginnt es mit h.', 'hospitel': 'Fast! Achte auf die Schreibweise: h-o-s-p-i-t-a-l.', 'hospitl': 'Fast! Achte auf die Schreibweise: h-o-s-p-i-t-a-l.'}, hint: 'Es beginnt mit h und hat 8 Buchstaben.'}
           ],
           why: [{q: 'Was heißt „office“ in „post office“ und „tourist office“?', right: 'Büro, Amt', wrong: ['Geschäft', 'Haus'],
                  why: 'office = Büro, Amt. post office = Postamt (Post), tourist office = Büro für Touristen (Touristeninformation).'}],
           remember: 'post office = Post · restaurant · tourist office = Touristeninformation · music shop · railway station = Bahnhof · hospital = Krankenhaus',
           can: 'Du kennst jetzt alle zwölf Gebäude.'}
         ]},

        {t: 'coach', title: 'Den Weg beschreiben', map: 'town',
         goal: 'Hi! 👋 Stell dir vor, ein Tourist steht neben dir beim ⭐ und fragt: *„Excuse me, how do I get to the railway station?“*\n\nHeute lernst du, was du ihm antworten kannst. Wir gehen in **drei kleinen Schritten** vor. Wenn etwas schwierig ist, erkläre ich es dir und wir üben es gleich noch einmal.',
         summary: '- **Go straight on.** / **Go straight ahead.** = Geh geradeaus.\n- **Turn left.** / **Turn right.** = Biege links / rechts ab.\n- **Take the first / second left.** = Nimm die erste / zweite Straße links.\n- **Go past the bank.** = Geh an der Bank vorbei.\n- **Cross the street.** = Geh über die Straße.\n- **as far as the church** = bis zur Kirche',
         steps: [
          {title: 'Geradeaus, links, rechts', rule: 'directions: go straight on / turn left / turn right', need: 3,
           discover: {text: 'Schau dir die Pfeile an:', show: ['⬆️ Go straight on.', '⬅️ Turn left.', '➡️ Turn right.'],
                      q: 'Was bedeutet wohl „Turn right“?', right: 'Biege rechts ab.', wrong: ['Biege links ab.', 'Geh geradeaus.', 'Dreh dich um.'],
                      why: 'turn = abbiegen, right = rechts. Der Pfeil ➡️ hat es dir schon verraten.'},
           explain: 'Mit diesen Sätzen beschreibst du einen Weg:\n\n- **Go straight on.** oder **Go straight ahead.** = Geh geradeaus. ⬆️\n- **Turn left.** = Biege links ab. ⬅️\n- **Turn right.** = Biege rechts ab. ➡️\n\nMerktrick: **l**inks = **l**eft, **r**echts = **r**ight – gleicher Anfangsbuchstabe.\n\nAuf der Karte stehst du beim ⭐ und schaust nach **oben**. Links ist also die Seite deiner linken Hand.',
           items: [
             {q: '⬅️ Welcher Satz passt zum Pfeil?', right: 'Turn left.', wrong: ['Turn right.', 'Go straight on.'],
              fix: {'Turn right.': 'right heißt rechts. Der Pfeil zeigt nach links → left.', 'Go straight on.': 'Go straight on heißt geradeaus ⬆️. Der Pfeil zeigt nach links.'}},
             {q: 'Du gehst vom ⭐ hinauf bis zur ersten Kreuzung. Du willst zur Post 📮. Was musst du an der Kreuzung tun?', mark: 'P', right: 'Turn left.', wrong: ['Turn right.', 'Go straight on.'],
              fix: {'Turn right.': 'Schau auf die Karte: Die Post liegt auf der Seite deiner linken Hand, wenn du hinaufgehst → left.', 'Go straight on.': 'Wenn du geradeaus weitergehst, kommst du an der Post vorbei. Sie liegt links von der Kreuzung.'}},
             {q: 'Schreib auf Englisch: Biege rechts ab.', ans: ['Turn right.'],
              fix: {'turn left': 'left heißt links. Rechts heißt right.', 'go right': 'Fast! Beim Abbiegen sagt man turn: Turn …', 'turn rigth': 'Achte auf die Schreibweise: r-i-g-h-t.', 'turn rite': 'Achte auf die Schreibweise: r-i-g-h-t.'}, hint: 'abbiegen = turn, rechts = right.'},
             {q: 'Ein Tourist will vom ⭐ zum Bahnhof 🚉. Was sagst du?', mark: 'S', right: 'Go straight on.', wrong: ['Turn left.', 'Turn right.'],
              fix: {'Turn left.': 'Schau auf die Karte: Der Bahnhof liegt genau am Ende deiner Straße. Du musst nicht abbiegen.', 'Turn right.': 'Schau auf die Karte: Der Bahnhof liegt genau am Ende deiner Straße. Du musst nicht abbiegen.'}},
             {q: 'Du gehst vom ⭐ hinauf bis zur ersten Kreuzung. Du willst zur Musikschule 🎸. Was tust du?', mark: 'M', right: 'Turn right.', wrong: ['Turn left.', 'Go straight on.'],
              fix: {'Turn left.': 'Die Musikschule liegt auf der Seite deiner rechten Hand → right.', 'Go straight on.': 'Geradeaus gehst du an der Musikschule vorbei. Du musst rechts abbiegen.'}},
             {q: 'Schreib auf Englisch: Geh geradeaus.', ans: ['Go straight on.', 'Go straight ahead.'],
              fix: {'go straight': 'Fast! Am Ende fehlt noch ein kleines Wort: on (oder ahead).', 'go on straight': 'Die Reihenfolge stimmt noch nicht: Go straight …', 'go straigt on': 'Achte auf die Schreibweise: s-t-r-a-i-g-h-t.', 'go strait on': 'Achte auf die Schreibweise: s-t-r-a-i-g-h-t.'}, hint: 'gehen = go, geradeaus = straight on.'}
           ],
           why: [{q: 'Woran erkennst du auf der Karte, wo links ist?', right: 'Ich schaue in die Richtung, in die ich gehe.', wrong: ['Links ist auf der Karte immer der linke Rand.', 'Links ist dort, wo der Bahnhof ist.'],
                  why: 'Links und rechts hängen davon ab, wohin DU schaust. Gehst du auf der Karte nach oben, ist links die linke Seite der Karte. Gehst du nach unten, ist es genau umgekehrt.'},
                 {q: 'Was ist der Unterschied zwischen „Go straight on“ und „Go straight ahead“?', right: 'Es gibt keinen – beide heißen „Geh geradeaus“.', wrong: ['„ahead“ heißt „schnell“.', '„on“ heißt „bis zum Ende der Straße“.'],
                  why: 'Beide Sätze bedeuten dasselbe: Geh geradeaus. Du darfst beide verwenden.'}],
           remember: 'turn left = links abbiegen · turn right = rechts abbiegen · go straight on / go straight ahead = geradeaus gehen.',
           can: 'Du kannst sagen, ob jemand geradeaus gehen oder abbiegen soll.'},

          {title: 'Die erste, die zweite Straße', rule: 'directions: take the first / second left / right', need: 3,
           explain: 'Oft gibt es mehrere Straßen. Dann sagst du, **welche** Straße jemand nehmen soll:\n\n- **Take the first left.** = Nimm die erste Straße links.\n- **Take the second right.** = Nimm die zweite Straße rechts.\n\n**first** = erste · **second** = zweite · **third** = dritte\n\nDu zählst die Straßen auf der Seite, auf die du abbiegst – von dort, wo du stehst.',
           items: [
             {q: 'Was bedeutet „Take the second left“?', right: 'Nimm die zweite Straße links.', wrong: ['Biege zweimal links ab.', 'Nimm die erste Straße links.'],
              fix: {'Biege zweimal links ab.': 'Du biegst nur einmal ab – aber erst in die zweite Straße. second = zweite.', 'Nimm die erste Straße links.': 'first heißt erste, second heißt zweite.'}},
             {q: 'Du willst vom ⭐ zur Bank 🏦. Welche Straße nimmst du?', mark: 'B', right: 'Take the second left.', wrong: ['Take the first left.', 'Take the second right.'],
              fix: {'Take the first left.': 'Zähl die Straßen links: An der ersten gehst du vorbei, die Bank liegt an der zweiten → second.', 'Take the second right.': 'Die Bank liegt auf der Seite deiner linken Hand → left.'}},
             {q: 'Du willst vom ⭐ zur Apotheke 💊. Welche Straße nimmst du?', mark: 'E', right: 'Take the first right.', wrong: ['Take the second right.', 'Take the first left.'],
              fix: {'Take the second right.': 'Zähl die Straßen rechts: Die Apotheke liegt schon an der ersten → first.', 'Take the first left.': 'Die Apotheke liegt auf der Seite deiner rechten Hand → right.'}},
             {q: 'Schreib auf Englisch: Nimm die zweite Straße rechts.', ans: ['Take the second right.'],
              fix: {'take the two right': 'Hier brauchst du nicht „two“, sondern die zweite: second.', 'take second right': 'Fast! Es fehlt ein kleines Wort vor second: the.', 'take the secound right': 'Achte auf die Schreibweise: s-e-c-o-n-d.', 'take the seccond right': 'Achte auf die Schreibweise: s-e-c-o-n-d.', 'turn the second right': 'Bei „die zweite Straße nehmen“ sagt man take: Take the second right.'}, hint: 'nehmen = take, die zweite = the second, rechts = right.'},
             {q: 'Du willst vom ⭐ zur Touristeninformation ℹ️. Welcher Satz stimmt?', mark: 'T', right: 'Take the first left.', wrong: ['Take the second left.', 'Take the first right.'],
              fix: {'Take the second left.': 'Die Touristeninformation liegt schon an der ersten Straße links.', 'Take the first right.': 'Sie liegt auf der Seite deiner linken Hand → left.'}},
             {q: 'Du willst vom ⭐ zur Kirche ⛪. Schreib, welche Straße du nimmst.', mark: 'U', ans: ['Take the second right.'],
              accept: ["^(go straight on[.,]? (and )?(then )?)?take the second right$"],
              tips: [{re: "first", hint: 'Zähl noch einmal: An der ersten Straße rechts gehst du vorbei.'}, {re: "left", hint: 'Die Kirche liegt auf der Seite deiner rechten Hand.'}], hint: 'Take the … right.'}
           ],
           why: [{q: 'Warum ist die Straße zur Bank „the second left“ und nicht „the first left“?', right: 'Weil ich an der ersten Straße links vorbeigehe und erst die zweite nehme.', wrong: ['Weil die Bank das zweite Gebäude auf der Straße ist.', 'Weil man immer zuerst die Straßen rechts zählt.'],
                  why: 'Du zählst die Straßen, in die du abbiegen kannst: erste Straße links – vorbei, zweite Straße links – hier biegst du ab.'}],
           remember: 'Take the first left = Nimm die erste Straße links · Take the second right = Nimm die zweite Straße rechts.',
           can: 'Du kannst sagen, welche Straße jemand nehmen soll.'},

          {title: 'Vorbei, über die Straße, bis zu …', rule: 'directions: go past / cross the street / as far as', need: 3,
           explain: 'Drei weitere Bausteine für deine Wegbeschreibung:\n\n- **Go past the police station.** = Geh an der Polizeistation vorbei.\n- **Cross the street.** = Geh über die Straße.\n- **Go straight on as far as the station.** = Geh geradeaus bis zum Bahnhof.\n\nAchtung:\n- vorbei = **past** (nicht passed – das ist eine Verbform)\n- bis zu = **as far as** – zweimal **as**',
           items: [
             {q: 'Du gehst vom ⭐ hinauf zur ersten Kreuzung. An welchem Gebäude auf der linken Seite gehst du vorbei?', map: true, right: 'Go past the police station.', wrong: ['Go past the post office.', 'Go past the supermarket.'],
              fix: {'Go past the post office.': 'Die Post kommt erst nach der ersten Kreuzung.', 'Go past the supermarket.': 'Der Supermarkt liegt auf der rechten Seite.'}},
             {q: 'Schreib auf Englisch: Geh am Supermarkt vorbei.', ans: ['Go past the supermarket.'],
              fix: {'go passed the supermarket': 'passed ist eine Verbform. „vorbei“ heißt past.', 'go pass the supermarket': 'Fast! „vorbei“ heißt past (mit t am Ende).', 'go over the supermarket': 'over heißt „über“. „vorbei“ heißt past.', 'go by the supermarket': 'Man versteht dich – aber wir üben: go past.'}, hint: 'vorbei = past.'},
             {q: 'Was bedeutet: „Go straight on as far as the church.“?', right: 'Geh geradeaus bis zur Kirche.', wrong: ['Geh geradeaus an der Kirche vorbei.', 'Geh geradeaus und geh bei der Kirche über die Straße.'],
              fix: {'Geh geradeaus an der Kirche vorbei.': 'Vorbei wäre go past. as far as heißt „bis zu“ – du bleibst dort.', 'Geh geradeaus und geh bei der Kirche über die Straße.': 'Über die Straße wäre cross the street. as far as heißt „bis zu“.'}},
             {q: 'Du stehst an der ersten Kreuzung bei der Post 📮. Die Musikschule 🎸 ist auf der anderen Seite der Hauptstraße. Was sagst du?', mark: 'M', right: 'Cross the street.', wrong: ['Go past the street.', 'Turn right the street.'],
              fix: {'Go past the street.': 'go past = an etwas vorbeigehen. Über die Straße gehen heißt cross the street.', 'Turn right the street.': 'turn right heißt abbiegen. Über die Straße gehen heißt cross the street.'}},
             {q: 'Ergänze: „Go straight on ___ the railway station.“ (bis zum Bahnhof)', right: 'as far as', wrong: ['as far', 'as long as'],
              fix: {'as far': 'Es fehlt noch ein Wort: as far as – zweimal as.', 'as long as': 'as long as heißt „solange“. „bis zu“ heißt as far as.'}},
             {q: 'Schreib auf Englisch: Geh geradeaus bis zum Bahnhof.', mark: 'S', ans: ['Go straight on as far as the railway station.', 'Go straight on as far as the station.'],
              fix: {'go straight on as far the railway station': 'Fast! as far as – zweimal as.', 'go straight on as far the station': 'Fast! as far as – zweimal as.', 'go straight on until the railway station': 'Man versteht dich – aber wir üben „bis zu“ = as far as.', 'go straight on to the railway station': 'Gut verständlich! Wir üben aber „bis zu“ = as far as.'}, hint: 'geradeaus = go straight on, bis zu = as far as, Bahnhof = railway station.'}
           ],
           why: [{q: 'Was ist der Unterschied zwischen „Go past the bank“ und „Go as far as the bank“?', right: 'Bei go past gehe ich weiter, bei as far as bleibe ich bei der Bank.', wrong: ['Es gibt keinen Unterschied.', 'Bei go past gehe ich in die Bank hinein.'],
                  why: 'go past = vorbeigehen (du gehst weiter). as far as = bis zu (dort ist dein Ziel oder du biegst ab).'}],
           remember: 'go past = vorbeigehen · cross the street = über die Straße gehen · as far as = bis zu.',
           can: 'Du kannst sagen, woran man vorbeigeht und wie weit man geht.'}
         ]},

        {t: 'match', words: ['chemist', 'cinema', 'railway-station', 'tourist-office', 'church', 'hospital']},
        {t: 'gap', q: 'I’ve got a headache. I need some tablets from the ___.', first: true, ans: ['chemist’s'], w: ['chemist']},
        {t: 'cloze', rule: 'directions: go past / cross the street / as far as', title: 'Lückentext: Der Weg zur Kirche',
         text: 'Tourist: Excuse me, where’s the church?\nYou: Go straight [on|over|in] as far as the bank.\nYou: Then take the [second|two|twice] right.\nYou: Go [past|passed|pass] the fountain.\nYou: The church is [on|at|in] the left.',
         why: 'go straight on · the second right · go past (vorbei) · on the left.'},
        {t: 'order', rule: 'directions: go past / cross the street / as far as', tiles: ['Go past', 'the bank', 'and', 'take', 'the first', 'right'], alts: ['take the first right and go past the bank']},
        {t: 'listen', rule: 'directions: take the first / second left / right', say: 'Take the second left.', de: 'Nimm die zweite Straße links.'},
        {t: 'find', rule: 'directions: go past / cross the street / as far as', sentence: 'Go *passed* the post office and turn left.', fix: ['past'], why: 'passed ist eine Verbform. „vorbei“ heißt past.'},
        {t: 'sent', rule: 'directions: go past / cross the street / as far as', q: 'Übersetze ins Englische: Geh an der Polizeistation vorbei und biege rechts ab.',
         ans: ['Go past the police station and turn right.', 'Go past the police station. Turn right.', 'Go past the police station, then turn right.', 'Go past the police station and then turn right.', 'Go past the police station. Then turn right.'], w: ['police-station']},
        {t: 'sent', rule: 'directions: go past / cross the street / as far as', q: 'Übersetze ins Englische: Geh geradeaus bis zum Bahnhof. Biege dann links ab.',
         model: 'Go straight on as far as the railway station. Then turn left.',
         accept: ["^go straight on as far as the railway station[.,]? (and )?(then,? )?turn left( then)?$"], w: ['railway-station']}
      ]
    },

    /* ===== HÜ 9 (2.) – Wo ist es? Höflich nach dem Weg fragen ===== */
    {
      title: 'Where is it?',
      control: {words: 2, nSentences: 2, sentences: [
        {de: 'Die Bank ist gegenüber der Post.', ans: ['The bank is opposite the post office.']},
        {de: 'Der Brunnen ist vor der Kirche.', ans: ['The fountain is in front of the church.']},
        {de: 'Das Kino ist gleich um die Ecke.', ans: ['The cinema is just round the corner.', 'The cinema is round the corner.']},
        {de: 'Der Park ist hinter dem Krankenhaus.', ans: ['The park is behind the hospital.']}
      ]},
      tasks: [
        {t: 'intro', title: 'Wo ist es?', text: 'Letztes Mal hast du gelernt, wie man **geht**: *Go straight on. Take the second left …*\n\nHeute lernst du zuerst ein paar **neue Wörter** (z. B. bus stop, traffic lights) und wie man **höflich** nach dem Weg fragt. Dann lernst du zu sagen, **wo** etwas ist: neben, gegenüber, vor, hinter, an der Ecke.\n\nDer Lerncoach 🧑‍🏫 hilft dir wieder Schritt für Schritt. Danach übst du alles.'},
        {t: 'coach', title: 'Neue Wörter: Stadt, höflich fragen, Bewertungen',
         w: ['bus-stop', 'traffic-lights', 'fountain', 'market-square', 'map', 'bother', 'interrupt', 'politely', 'opening', 'guest', 'offer', 'the-worst', 'review', 'positive', 'comment', 'feedback'],
         goal: 'Hi! 👋 Heute lernst du zuerst ein paar **neue Wörter**: Dinge in der Stadt, wie man **höflich** nach dem Weg fragt und Wörter für **Bewertungen im Internet**.\n\nDanach zeige ich dir, wie du sagst, **wo** etwas ist. Weißt du ein Wort nicht, tippe auf **„Ich weiß es nicht“**.',
         summary: '- 🚏 **bus stop** = Bushaltestelle · 🚦 **traffic lights** = Ampel · ⛲ **fountain** = Brunnen · **market square** = Marktplatz · 🗺️ **map** = Stadtplan\n- **Sorry to bother you.** = Entschuldigung, dass ich störe. · **interrupt** = unterbrechen · **politely** = höflich\n- **review** = Bewertung · **comment** = Kommentar · **feedback** = Rückmeldung · **positive** = positiv · **the worst** = der/die/das Schlechteste · **opening** = Eröffnung · **guest** = Gast · **offer** = anbieten',
         steps: [
          {title: 'In der Stadt', need: 4,
           explain: 'Diese Dinge siehst du in jeder Stadt:\n\n- 🚏 **bus stop** = Bushaltestelle\n- 🚦 **traffic lights** = Ampel (meist Mehrzahl: the traffic lights)\n- ⛲ **fountain** = Brunnen\n- 🏘️ **market square** = Marktplatz\n- 🗺️ **map** = Stadtplan, Landkarte',
           items: [
             {img: 'units/bilder/u5-bus-stop.jpg', q: '🚏 Hier wartest du auf den Bus. Was ist das?', right: 'bus stop', wrong: ['traffic lights', 'fountain'],
              fix: {'traffic lights': 'traffic lights ist die Ampel 🚦. Auf den Bus wartest du an der Bushaltestelle: bus stop.', 'fountain': 'fountain ist der Brunnen ⛲. Auf den Bus wartest du an der Bushaltestelle: bus stop.'}},
             {img: 'units/bilder/u5-traffic-lights.jpg', q: '🚦 Rot heißt Stopp, grün heißt gehen. Was ist das?', right: 'traffic lights', wrong: ['bus stop', 'map'],
              fix: {'bus stop': 'bus stop ist die Bushaltestelle 🚏. Rot und grün leuchtet die Ampel: traffic lights.', 'map': 'map ist der Stadtplan 🗺️. Rot und grün leuchtet die Ampel: traffic lights.'}},
             {img: 'units/bilder/u5-fountain.jpg', q: '⛲ Hier spritzt Wasser in die Luft. Was ist das?', right: 'fountain', wrong: ['market square', 'traffic lights'],
              fix: {'market square': 'market square ist der ganze Marktplatz. Das Wasser spritzt aus dem Brunnen: fountain.', 'traffic lights': 'traffic lights ist die Ampel 🚦. Das Wasser spritzt aus dem Brunnen: fountain.'}},
             {img: 'units/bilder/u5-market-square.jpg', q: '🏘️ Ein großer Platz in der Stadt, wo man am Samstag Obst und Blumen kauft. Was ist das?', right: 'market square', wrong: ['bus stop', 'fountain'],
              fix: {'bus stop': 'An der Bushaltestelle wartet man auf den Bus. Der große Platz mit dem Markt ist der market square.', 'fountain': 'Der Brunnen steht oft auf dem Platz – aber der ganze Platz heißt market square.'}},
             {q: 'Du bist neu in der Stadt und kennst den Weg nicht. Was hilft dir?', right: 'a map', wrong: ['a fountain', 'a bus stop'],
              fix: {'a fountain': 'Ein Brunnen zeigt dir nicht den Weg. Ein Stadtplan (map) schon.', 'a bus stop': 'An der Bushaltestelle wartest du auf den Bus – den Weg zeigt dir ein Stadtplan (map).'}},
             {q: 'Schreib auf Englisch: Bushaltestelle 🚏', ans: ['bus stop'], fix: {'busstop': 'Fast! Es sind zwei Wörter: bus stop.', 'bus station': 'Ein bus station ist ein großer Busbahnhof. Die Haltestelle heißt bus stop.'}, hint: 'Bus = bus, Haltestelle = stop.'},
             {q: 'Schreib auf Englisch: Ampel 🚦', ans: ['traffic lights', 'traffic light'], fix: {'trafic lights': 'Fast! traffic schreibt man mit zwei f.', 'lights': 'Fast! Vorne fehlt noch ein Wort: tr… lights.'}, hint: 'Verkehr = traffic, Lichter = lights.'}
           ],
           why: [{q: 'Warum sagt man meist „the traffic lights“ (Mehrzahl)?', right: 'Weil eine Ampel mehrere Lichter hat: rot, gelb und grün.', wrong: ['Weil es in jeder Stadt viele Ampeln gibt.', 'Weil traffic immer in der Mehrzahl steht.'],
                  why: 'light = Licht. Eine Ampel hat mehrere Lichter – darum the traffic lights.'}],
           remember: 'bus stop = Bushaltestelle · traffic lights = Ampel · fountain = Brunnen · market square = Marktplatz · map = Stadtplan',
           can: 'Du kennst wichtige Dinge in der Stadt.'},

          {title: 'Höflich fragen', need: 3,
           explain: 'Wenn du einen fremden Menschen ansprichst, fragst du **höflich** (= **politely**):\n\n- **Excuse me, sorry to bother you.** = Entschuldigung, tut mir leid, dass ich störe. (**bother** = stören)\n- **Sorry to interrupt.** = Entschuldigung, dass ich unterbreche. (**interrupt** = unterbrechen – wenn jemand gerade spricht)\n- **Can you help me, please?** = Können Sie mir bitte helfen?',
           items: [
             {q: 'Was bedeutet „politely“?', right: 'höflich', wrong: ['schnell', 'laut'],
              fix: {'schnell': 'schnell heißt fast. politely heißt höflich – mit please und thank you.', 'laut': 'laut heißt loud. politely heißt höflich – mit please und thank you.'}},
             {q: 'Eine Frau sitzt auf einer Bank und liest. Du willst sie nach dem Weg fragen. Was sagst du zuerst?', right: 'Excuse me, sorry to bother you.', wrong: ['Hey! Where is the bank?', 'Sorry to interrupt.'],
              fix: {'Hey! Where is the bank?': 'Das ist unhöflich. Beginne mit Excuse me, sorry to bother you.', 'Sorry to interrupt.': 'interrupt = unterbrechen – das passt, wenn jemand gerade spricht. Die Frau liest nur → sorry to bother you.'}},
             {q: 'Zwei Lehrerinnen unterhalten sich. Du musst eine etwas fragen. Was passt am besten?', right: 'Sorry to interrupt, but can you help me?', wrong: ['Stop talking and help me!', 'Interrupt me, please.'],
              fix: {'Stop talking and help me!': 'Das ist sehr unhöflich. Wenn jemand spricht, sagst du: Sorry to interrupt, …', 'Interrupt me, please.': 'Das heißt „Unterbrich mich bitte“ – genau umgekehrt. Du sagst: Sorry to interrupt, …'}},
             {q: 'Schreib auf Englisch: Entschuldigung, dass ich störe.', ans: ['Sorry to bother you.', 'Excuse me, sorry to bother you.'],
              fix: {'sorry to disturb you': 'Stimmt auch! Wir üben aber das Wort aus der Unit: bother.', 'sorry for bother you': 'Fast! Nach sorry steht to: sorry to bother you.', 'sorry to bother': 'Fast! Am Ende fehlt noch you.'}, hint: 'stören = bother. So beginnt es: Sorry to …'},
             {q: 'Please don’t ___ me when I’m talking!', right: 'interrupt', wrong: ['offer', 'cross'],
              fix: {'offer': 'offer heißt anbieten. Wenn jemand spricht und man dazwischenredet, ist das interrupt (unterbrechen).', 'cross': 'cross heißt überqueren. Dazwischenreden heißt interrupt (unterbrechen).'}}
           ],
           why: [{q: 'Wann sagst du „Sorry to interrupt“ und wann „Sorry to bother you“?', right: 'interrupt, wenn jemand gerade spricht – bother, wenn ich jemanden bei etwas anderem störe.', wrong: ['Beides ist immer gleich.', 'interrupt nur bei Lehrern, bother nur bei Kindern.'],
                  why: 'interrupt = unterbrechen (jemand spricht gerade). bother = stören (jemand liest, arbeitet, telefoniert …).'}],
           remember: 'Sorry to bother you = Entschuldigung, dass ich störe · interrupt = unterbrechen · politely = höflich',
           can: 'Du kannst höflich jemanden ansprechen.'},

          {title: 'Bewertungen im Internet', need: 4,
           explain: 'Im Internet schreiben Leute über Restaurants und Geschäfte. Dafür brauchst du diese Wörter:\n\n- **review** = Bewertung (oft mit Sternen ⭐) · **comment** = Kommentar · **feedback** = Rückmeldung\n- **positive** = positiv · **the worst** = der/die/das Schlechteste\n- **opening** = Eröffnung · **guest** = Gast · **offer** = anbieten',
           items: [
             {img: 'units/bilder/u5-opening.jpg', q: 'Ein neues Geschäft macht zum ersten Mal auf. Das ist die …', right: 'opening', wrong: ['review', 'feedback'],
              fix: {'review': 'review ist eine Bewertung. Das erste Aufmachen ist die Eröffnung: opening.', 'feedback': 'feedback ist eine Rückmeldung. Das erste Aufmachen ist die Eröffnung: opening.'}},
             {q: 'Was bedeutet „guest“?', right: 'Gast', wrong: ['Kellner', 'Geschenk'],
              fix: {'Kellner': 'Kellner heißt waiter. guest heißt Gast.', 'Geschenk': 'Geschenk heißt present. guest heißt Gast.'}},
             {q: 'Lisa schreibt unter dein Foto: „Super Bild! 😊“ Das ist ein …', right: 'comment', wrong: ['opening', 'guest'],
              fix: {'opening': 'opening ist eine Eröffnung. Lisas kurze Meinung unter dem Foto ist ein comment (Kommentar).', 'guest': 'guest ist ein Gast. Lisas kurze Meinung unter dem Foto ist ein comment (Kommentar).'}},
             {q: 'Das Essen war furchtbar – das schlechteste in der ganzen Stadt. Was schreibst du?', right: 'It was the worst food in town.', wrong: ['It was the positive food in town.', 'It was the opening food in town.'],
              fix: {'It was the positive food in town.': 'positive heißt positiv – das passt nicht zu furchtbar. Das Schlechteste: the worst.', 'It was the opening food in town.': 'opening heißt Eröffnung. Das Schlechteste: the worst.'}},
             {q: '„We ___ free ice cream to all children.“ (Wir bieten an …)', right: 'offer', wrong: ['review', 'interrupt'],
              fix: {'review': 'review heißt Bewertung. Anbieten heißt offer.', 'interrupt': 'interrupt heißt unterbrechen. Anbieten heißt offer.'}},
             {q: 'Schreib auf Englisch: positiv', ans: ['positive'], fix: {'positiv': 'Fast! Auf Englisch hat es am Ende noch ein e: positive.'}, hint: 'Fast wie auf Deutsch – mit e am Ende.'}
           ],
           why: [{q: 'Was ist der Unterschied zwischen einer „review“ und einem „comment“?', right: 'Eine review bewertet etwas (oft mit Sternen), ein comment ist eine kurze Meinung unter einem Beitrag.', wrong: ['Es gibt keinen Unterschied.', 'Eine review ist immer positiv, ein comment immer negativ.'],
                  why: 'review = Bewertung eines Restaurants, Hotels, Films … comment = kurzer Kommentar, z. B. unter einem Foto oder Video.'}],
           remember: 'review = Bewertung · comment = Kommentar · feedback = Rückmeldung · positive · the worst = das Schlechteste · opening = Eröffnung · guest = Gast · offer = anbieten',
           can: 'Du verstehst Wörter für Bewertungen im Internet.'}
         ]},


        {t: 'coach', title: 'Wo ist es?', map: 'town',
         goal: 'Hi! 👋 Wenn du jemandem den Weg erklärst, sagst du am Ende oft, **wo genau** das Gebäude ist – *neben der Bank, gegenüber vom Kino …*\n\nDas lernen wir heute in **drei Schritten**. Schau dabei immer gut auf die Karte.',
         summary: '- **next to** = neben (auf derselben Straßenseite)\n- **opposite** = gegenüber (auf der anderen Straßenseite) – ohne of\n- **in front of** = vor (zwischen dir und dem Gebäude)\n- **behind** = hinter – ohne of\n- **on the corner** = an der Ecke\n- **round the corner** = gleich um die Ecke',
         steps: [
          {title: 'Neben und gegenüber', rule: 'directions: next to / opposite', need: 3,
           discover: {mark: 'M', text: 'Schau auf die Karte: Die Post 📮 und die Musikschule 🎸 liegen auf **verschiedenen Seiten** der Hauptstraße. Ein Kind sagt: *„The music shop is **opposite** the post office.“*',
                      q: 'Was heißt wohl „opposite“?', right: 'gegenüber', wrong: ['neben', 'hinter', 'vor'],
                      why: 'opposite = gegenüber. Die beiden Gebäude schauen sich über die Straße hinweg an.'},
           explain: 'So sagst du, wo etwas ist:\n\n- **The chemist’s is next to the music shop.** = Die Apotheke ist neben der Musikschule (auf derselben Straßenseite).\n- **The music shop is opposite the post office.** = Die Musikschule ist gegenüber der Post (auf der anderen Straßenseite).\n\nAchtung:\n- **next to** – mit to\n- **opposite** – ohne of, ohne to',
           items: [
             {q: 'Wo ist die Apotheke 💊?', mark: 'E', right: 'It’s next to the music shop.', wrong: ['It’s opposite the music shop.', 'It’s next to the post office.'],
              fix: {'It’s opposite the music shop.': 'Apotheke und Musikschule liegen nebeneinander auf derselben Straßenseite → next to.', 'It’s next to the post office.': 'Die Post ist auf der anderen Seite der Hauptstraße. Direkt neben der Apotheke ist die Musikschule.'}},
             {q: 'Schreib auf Englisch: Die Bank ist neben dem Restaurant.', mark: 'B', ans: ['The bank is next to the restaurant.', 'It’s next to the restaurant.'],
              fix: {'the bank is near the restaurant': 'near heißt „in der Nähe“. Direkt daneben heißt next to.', 'the bank is next the restaurant': 'Es fehlt ein kleines Wort: next to.', 'the bank is beside the restaurant': 'Stimmt auch! Wir üben aber next to.'}, hint: 'neben = next to.'},
             {q: 'Was liegt auf der anderen Seite der Hauptstraße, genau gegenüber der Post 📮?', mark: 'P', right: 'the music shop', wrong: ['the tourist office', 'the chemist’s'],
              fix: {'the tourist office': 'Die Touristeninformation liegt neben der Post (next to) – auf derselben Seite.', 'the chemist’s': 'Die Apotheke ist auf der anderen Seite, aber nicht genau gegenüber – sie ist neben der Musikschule.'}},
             {q: 'Welcher Satz ist richtig?', mark: 'Y', right: 'The bus stop is opposite the police station.', wrong: ['The bus stop is opposite of the police station.', 'The bus stop is next to the police station.'],
              fix: {'The bus stop is opposite of the police station.': 'Nach opposite steht kein „of“: opposite the …', 'The bus stop is next to the police station.': 'Bushaltestelle und Polizeistation liegen auf verschiedenen Straßenseiten → opposite.'}},
             {q: 'Schreib auf Englisch: Der Brunnen ist gegenüber der Bank.', mark: 'F', ans: ['The fountain is opposite the bank.', 'It’s opposite the bank.'],
              fix: {'the fountain is opposite of the bank': 'Fast! Nach opposite steht kein „of“.', 'the fountain is opposite to the bank': 'Fast! Nach opposite steht kein „to“.', 'the fountain is next to the bank': 'Brunnen und Bank liegen auf verschiedenen Seiten der Straße → opposite.'}, hint: 'gegenüber = opposite.'},
             {q: 'The supermarket is next to the ___.', mark: 'X', right: 'bus stop', wrong: ['police station', 'post office'],
              fix: {'police station': 'Die Polizeistation ist auf der anderen Straßenseite.', 'post office': 'Die Post ist weit weg, auf der anderen Seite der Kreuzung.'}}
           ],
           why: [{q: 'Was ist der Unterschied zwischen next to und opposite?', right: 'next to = auf derselben Straßenseite daneben, opposite = auf der anderen Straßenseite.', wrong: ['next to = gegenüber, opposite = daneben.', 'Es gibt keinen Unterschied.'],
                  why: 'next to = neben (gleiche Seite). opposite = gegenüber (die Straße liegt dazwischen).'},
                 {q: 'Warum heißt es „opposite the bank“ und nicht „opposite of the bank“?', right: 'Weil nach opposite kein „of“ steht.', wrong: ['Weil man „of“ im Englischen immer weglassen kann.', 'Weil „of“ nur bei Personen steht.'],
                  why: 'opposite = gegenüber. Danach kommt direkt der Ort: opposite the bank.'}],
           remember: 'next to = neben (mit to) · opposite = gegenüber (ohne of).',
           can: 'Du kannst sagen, was neben oder gegenüber von etwas ist.'},

          {title: 'Vor und hinter', rule: 'directions: in front of / behind', need: 3,
           explain: 'Schau auf die Karte rechts von der Hauptstraße: **Straße → ⛲ → ⛪ → 🌳**\n\n- **The fountain is in front of the church.** = Der Brunnen ist vor der Kirche. (Er ist zwischen dir und der Kirche.)\n- **The park is behind the church.** = Der Park ist hinter der Kirche. (Von der Straße siehst du ihn nicht.)\n\nAchtung:\n- **in front of** – mit of\n- **behind** – ohne of\n- „vor“ heißt hier nicht before (before = vor, aber nur zeitlich: before lunch).',
           items: [
             {q: 'Wo ist der Brunnen ⛲?', mark: 'F', right: 'in front of the church', wrong: ['behind the church', 'opposite the church'],
              fix: {'behind the church': 'Hinter der Kirche ist der Park. Der Brunnen ist zwischen der Straße und der Kirche → in front of.', 'opposite the church': 'Brunnen und Kirche liegen auf derselben Straßenseite, der Brunnen direkt davor → in front of.'}},
             {q: 'Wo ist der Park 🌳?', mark: 'K', right: 'behind the church', wrong: ['in front of the church', 'next to the bus stop'],
              fix: {'in front of the church': 'Vor der Kirche ist der Brunnen. Der Park ist auf der anderen Seite der Kirche → behind.', 'next to the bus stop': 'Die Bushaltestelle ist weiter unten bei der ersten Kreuzung.'}},
             {q: 'Schreib auf Englisch: Die Bushaltestelle ist vor dem Supermarkt.', mark: 'Y', ans: ['The bus stop is in front of the supermarket.', 'It’s in front of the supermarket.'],
              fix: {'the bus stop is before the supermarket': 'before heißt „vor“ nur zeitlich (before lunch). Für einen Ort: in front of.', 'the bus stop is in front the supermarket': 'Fast! in front braucht noch of: in front of.', 'the bus stop is infront of the supermarket': 'Fast! in front of schreibt man in drei Wörtern.'}, hint: 'vor (Ort) = in front of.'},
             {q: 'Welcher Satz ist richtig?', right: 'The park is behind the church.', wrong: ['The park is behind of the church.', 'The park is in front the church.'],
              fix: {'The park is behind of the church.': 'Nach behind steht kein „of“: behind the …', 'The park is in front the church.': 'Bei in front fehlt of – und der Park ist ja hinter der Kirche.'}},
             {q: 'Schreib auf Englisch: Der Supermarkt ist hinter der Bushaltestelle.', mark: 'X', ans: ['The supermarket is behind the bus stop.', 'It’s behind the bus stop.'],
              fix: {'the supermarket is behind of the bus stop': 'Fast! Nach behind steht kein „of“.', 'the supermarket is in front of the bus stop': 'Schau auf die Karte: Die Bushaltestelle ist vorne an der Straße, der Supermarkt dahinter → behind.'}, hint: 'hinter = behind.'},
             {q: 'Du wartest vor dem Kino auf deinen Freund und schickst ihm eine Nachricht. Was schreibst du?', right: 'I’m in front of the cinema.', wrong: ['I’m before the cinema.', 'I’m behind of the cinema.'],
              fix: {'I’m before the cinema.': 'before heißt „vor“ nur zeitlich. Für einen Ort: in front of.', 'I’m behind of the cinema.': 'Nach behind steht kein „of“ – und du stehst ja vor dem Kino.'}}
           ],
           why: [{q: 'Warum sagt man „in front of the church“ und nicht „before the church“?', right: 'Weil before nur zeitlich „vor“ heißt, zum Beispiel before lunch.', wrong: ['Weil before nur bei Personen verwendet wird.', 'Weil before „hinter“ heißt.'],
                  why: 'before = vor (Zeit): before lunch, before school. Für einen Ort sagst du in front of.'}],
           remember: 'in front of = vor (mit of) · behind = hinter (ohne of) · before = vor nur bei der Zeit.',
           can: 'Du kannst sagen, was vor oder hinter einem Gebäude ist.'},

          {title: 'An der Ecke, um die Ecke', rule: 'directions: on the corner / round the corner', need: 3,
           explain: 'Zwei Ausdrücke mit **corner** (= Ecke):\n\n- **The bank is on the corner.** = Die Bank ist an der Ecke – genau dort, wo zwei Straßen sich treffen.\n- **The restaurant is just round the corner.** = Das Restaurant ist gleich um die Ecke – du biegst ab und bist gleich dort.\n\nBeide Male mit **the**: on **the** corner, round **the** corner.',
           items: [
             {q: 'Die Bank 🏦 liegt genau dort, wo die Hauptstraße und die zweite Straße links sich treffen. Wo ist sie?', mark: 'B', right: 'It’s on the corner.', wrong: ['It’s round the corner.', 'It’s behind the corner.'],
              fix: {'It’s round the corner.': 'round the corner = gleich nach dem Abbiegen. Die Bank ist genau an der Ecke → on the corner.', 'It’s behind the corner.': 'Das sagt man so nicht. Genau an der Ecke heißt on the corner.'}},
             {q: 'Ein Tourist steht an der Ecke bei der Bank und sucht das Restaurant 🍽️. Er muss nur abbiegen, dann ist er dort. Was sagst du?', mark: 'R', right: 'It’s just round the corner.', wrong: ['It’s opposite the corner.', 'It’s in front of the corner.'],
              fix: {'It’s opposite the corner.': 'Das Restaurant ist nicht gegenüber. Er biegt ab und ist gleich dort → round the corner.', 'It’s in front of the corner.': 'Das sagt man so nicht. Gleich um die Ecke heißt round the corner.'}},
             {q: 'Schreib auf Englisch: Die Post ist an der Ecke.', mark: 'P', ans: ['The post office is on the corner.', 'It’s on the corner.', 'The post office is at the corner.'],
              fix: {'the post office is on corner': 'Fast! Es fehlt the: on the corner.', 'the post office is in the corner': 'in the corner heißt „in der Ecke“ (in einem Zimmer). Auf der Straße: on the corner.', 'the post office is round the corner': 'round the corner = gleich um die Ecke. Genau an der Ecke heißt on the corner.'}, hint: 'an der Ecke = on the corner.'},
             {q: 'On the ___ of the next street, there’s a big bank.', right: 'corner', wrong: ['front', 'opposite'],
              fix: {'front': 'on the front of … sagt man so nicht. Gemeint ist die Ecke: corner.', 'opposite': 'opposite heißt gegenüber und passt nicht nach „On the“.'}},
             {q: 'Schreib auf Englisch: Es ist gleich um die Ecke.', ans: ['It’s just round the corner.', 'It’s round the corner.'],
              fix: {"it's just round corner": 'Fast! Es fehlt the: round the corner.', "it's just on the corner": 'on the corner = genau an der Ecke. Gleich um die Ecke heißt round the corner.', "it's just about the corner": 'um die Ecke heißt round the corner.'}, hint: 'gleich = just, um die Ecke = round the corner.'}
           ],
           why: [{q: 'Was ist der Unterschied zwischen „on the corner“ und „round the corner“?', right: 'on the corner = genau an der Ecke, round the corner = gleich nach dem Abbiegen.', wrong: ['Es gibt keinen Unterschied.', 'round the corner = gegenüber der Ecke.'],
                  why: 'on the corner: Das Gebäude steht genau dort, wo sich zwei Straßen treffen. round the corner: Du biegst ab und bist gleich dort.'}],
           remember: 'on the corner = an der Ecke · round the corner = gleich um die Ecke (beide mit the).',
           can: 'Du kannst sagen, ob etwas an der Ecke oder um die Ecke ist.'}
         ]},

        {t: 'mc', q: 'Du willst eine Frau auf der Straße nach dem Weg fragen. Was ist am höflichsten?', right: 'Excuse me, sorry to bother you. Where’s the bus stop, please?', wrong: ['Hey you! Where’s the bus stop?', 'Tell me the way to the bus stop.', 'Bus stop! Where is it?'],
         why: 'Höflich fragst du mit Excuse me, Sorry to bother you … und please.', w: ['bother', 'bus-stop']},
        {t: 'dialog', title: 'Höflich nach dem Weg fragen', lines: [
          'A: Excuse me. Sorry to bother you.',
          'B: No problem. Can I help you?',
          'A: Yes, please. How do I get to the market square?',
          'B: Go straight on as far as the traffic lights. Then turn left.',
          'A: Thank you very much!'], w: ['bother', 'market-square', 'traffic-lights']},
        {t: 'cloze', title: 'Lückentext: Eine Online-Bewertung', text: 'Last Saturday was the [opening|review|guest] of Mario’s new restaurant next to the market square.\nThere were lots of [guests|reviews|openings], and Mario was very friendly.\nThey [offer|bother|interrupt] free ice cream to all children.\nThe pizza was great, but the coffee was [the worst|positive|slow] coffee in town!\nStill, my [review|guest|opening] online was very [positive|slow|worst].\nMario read all the [comments|guests|openings] and thanked us for the [feedback|opening|guest].',
         why: 'Lies jeden Satz bis zum Ende – der Rest des Satzes verrät dir das passende Wort.', w: ['opening', 'guest', 'offer', 'the-worst', 'review', 'positive', 'comment', 'feedback']},
        {t: 'find', rule: 'directions: next to / opposite', sentence: 'The music shop is *opposed* the post office.', fix: ['opposite'], why: 'gegenüber heißt opposite.'},
        {t: 'listen', rule: 'directions: on the corner / round the corner', say: 'The music shop is on the corner.', de: 'Das Musikgeschäft ist an der Ecke.'},
        {t: 'sent', rule: 'directions: on the corner / round the corner', q: 'Übersetze ins Englische: Entschuldigung, wo ist die Apotheke? – Sie ist gleich um die Ecke.',
         model: 'Excuse me, where’s the chemist’s? It’s just round the corner.',
         accept: ["^excuse me[.,!]? where's the chemist's[?.!]? it's (just )?round the corner$"], w: ['chemist']}
      ]
    },

    /* ===== HÜ 10 (3.) – Zeitungsartikel und SMS mit Wegbeschreibung ===== */
    {
      title: 'Lost in London',
      control: {words: 2, nSentences: 2, sentences: [
        {de: 'Nimm die erste Straße links. Mein Haus ist auf der rechten Seite.', ans: ['Take the first left. My house is on the right.', 'Take the first left and my house is on the right.']},
        {de: 'Wir müssen in Wien umsteigen.', ans: ['We have to change trains in Vienna.', 'We must change trains in Vienna.']},
        {de: 'Geh über die Straße. Die Apotheke ist neben der Bank.', ans: ['Cross the street. The chemist’s is next to the bank.', 'Cross the road. The chemist’s is next to the bank.']}
      ]},
      tasks: [
        {t: 'intro', title: 'Verloren in London', text: 'Heute lernst du zuerst mit dem Lerncoach 🧑‍🏫 ein paar neue Wörter. Dann liest du einen Zeitungsartikel über einen Großvater aus Graz, der in London verloren gegangen ist. (Die Geschichte ist erfunden.)\n\nDanach setzt du mit dem Lerncoach 🧑‍🏫 alles zu einer **ganzen Wegbeschreibung** zusammen.\n\nAm Ende schreibst du deiner Freundin Susan eine **SMS**, wie sie vom Bahnhof zu dir nach Hause kommt.'},
        {t: 'coach', title: 'Unterwegs: neue Wörter',
         w: ['airport', 'underground', 'change-trains', 'pocket', 'slow', 'somewhere', 'most-of-the-time', 'simply'],
         goal: 'Hi! 👋 Gleich liest du eine Geschichte über einen Großvater, der in London verloren geht. Vorher lernst du die **neuen Wörter**, die du dafür brauchst – in zwei kurzen Schritten.\n\nWeißt du ein Wort nicht, tippe auf **„Ich weiß es nicht“**.',
         summary: '- ✈️ **airport** = Flughafen · 🚇 **underground** = U-Bahn · **change trains** = umsteigen · **pocket** = Tasche (in Jacke oder Hose) · 🐌 **slow** = langsam\n- **somewhere** = irgendwo · **most of the time** = meistens · **simply** = einfach',
         steps: [
          {title: 'Mit Flugzeug und Zug', need: 4,
           explain: 'Diese Wörter brauchst du, wenn du verreist:\n\n- ✈️ **airport** = Flughafen\n- 🚇 **underground** = U-Bahn (in London)\n- 🔁 **change trains** = umsteigen (von einem Zug in einen anderen)\n- 🧥 **pocket** = Tasche in der Jacke oder Hose\n- 🐌 **slow** = langsam',
           items: [
             {img: 'units/bilder/u5-airport.jpg', q: '✈️ Hier landen die Flugzeuge. Was ist das?', right: 'airport', wrong: ['underground', 'railway station'],
              fix: {'underground': 'underground ist die U-Bahn 🚇. Flugzeuge landen am Flughafen: airport.', 'railway station': 'Am Bahnhof fahren Züge. Flugzeuge landen am Flughafen: airport.'}},
             {img: 'units/bilder/u5-underground.jpg', q: '🚇 Dieser Zug fährt unter der Stadt durch einen Tunnel. Was ist das?', right: 'underground', wrong: ['airport', 'bus stop'],
              fix: {'airport': 'airport ist der Flughafen ✈️. Der Zug unter der Stadt ist die U-Bahn: underground.', 'bus stop': 'bus stop ist die Bushaltestelle. Der Zug unter der Stadt ist die U-Bahn: underground.'}},
             {img: 'units/bilder/u5-change-trains.jpg', q: 'Die Frau steigt aus einem Zug aus und in einen anderen ein. Was macht sie?', right: 'She changes trains.', wrong: ['She crosses the street.', 'She goes to the airport.'],
              fix: {'She crosses the street.': 'cross the street = über die Straße gehen. Von einem Zug in den anderen steigen heißt change trains.', 'She goes to the airport.': 'Sie ist am Bahnsteig, nicht am Flughafen. Von einem Zug in den anderen steigen heißt change trains.'}},
             {img: 'units/bilder/u5-pocket.jpg', q: 'Wohin steckt er das Handy?', right: 'in his pocket', wrong: ['in his map', 'in the fountain'],
              fix: {'in his map': 'map ist ein Stadtplan – da kann man nichts hineinstecken. Die Tasche in der Jacke ist die pocket.', 'in the fountain': 'Hoffentlich nicht! fountain ist ein Brunnen. Die Tasche in der Jacke ist die pocket.'}},
             {img: 'units/bilder/u5-slow.jpg', q: '🐌 Wie bewegt sich eine Schnecke?', right: 'She is slow.', wrong: ['She is fast.', 'She is positive.'],
              fix: {'She is fast.': 'fast heißt schnell – eine Schnecke ist das Gegenteil: slow.', 'She is positive.': 'positive heißt positiv. Eine Schnecke ist langsam: slow.'}},
             {q: 'Schreib auf Englisch: Flughafen ✈️', ans: ['airport'], fix: {'airpot': 'Fast! Achte auf die Schreibweise: air-port.', 'flughafen': 'Das ist Deutsch. Auf Englisch: Luft (air) + Hafen (port).'}, hint: 'Luft = air, Hafen = port.'},
             {q: 'Schreib auf Englisch: Wir müssen umsteigen.', ans: ['We have to change trains.', 'We must change trains.'],
              fix: {'we have to change the train': 'Fast! Man sagt change trains (Mehrzahl, ohne the) – du wechselst ja zwischen zwei Zügen.', 'we must change the train': 'Fast! Man sagt change trains (Mehrzahl, ohne the).', 'we have to change train': 'Fast! trains in der Mehrzahl: change trains.'}, hint: 'umsteigen = change trains. So beginnt es: We have to …'}
           ],
           why: [{q: 'Warum heißt umsteigen „change trains“ – mit trains in der Mehrzahl?', right: 'Weil man von einem Zug in einen anderen wechselt – es sind zwei Züge.', wrong: ['Weil ein Zug viele Wagen hat.', 'Weil man im Englischen immer die Mehrzahl verwendet.'],
                  why: 'Du steigst aus einem Zug aus und in einen anderen ein – also wechselst du die Züge: change trains.'}],
           remember: 'airport = Flughafen · underground = U-Bahn · change trains = umsteigen · pocket = Tasche (Kleidung) · slow = langsam',
           can: 'Du kennst die Wörter zum Verreisen.'},

          {title: 'Kleine Wörter, große Hilfe', need: 3,
           explain: 'Drei kleine Wörter, die oft vorkommen:\n\n- **somewhere** = irgendwo – *My keys are somewhere in my room.*\n- **most of the time** = meistens – *I walk to school most of the time.*\n- **simply** = einfach – *Simply go straight on.* = Geh einfach geradeaus.',
           items: [
             {q: 'I can’t find my phone. It must be ___ in my room.', right: 'somewhere', wrong: ['simply', 'most of the time'],
              fix: {'simply': 'simply heißt einfach. Gesucht ist irgendwo: somewhere.', 'most of the time': 'most of the time heißt meistens. Gesucht ist irgendwo: somewhere.'}},
             {q: 'Was bedeutet „most of the time“?', right: 'meistens', wrong: ['manchmal', 'nie'],
              fix: {'manchmal': 'manchmal heißt sometimes. most of the time heißt meistens.', 'nie': 'nie heißt never. most of the time heißt meistens.'}},
             {q: 'The way is very easy. ___ go straight on.', right: 'Simply', wrong: ['Somewhere', 'Slow'],
              fix: {'Somewhere': 'somewhere heißt irgendwo – das passt hier nicht. Geh einfach … = Simply go …', 'Slow': 'slow heißt langsam und passt nicht vor go. Geh einfach … = Simply go …'}},
             {q: 'Schreib auf Englisch: irgendwo', ans: ['somewhere'], fix: {'some where': 'Fast! Man schreibt es zusammen: somewhere.', 'anywhere': 'anywhere gibt es auch – wir üben hier aber somewhere.'}, hint: 'Es beginnt mit some…'},
             {q: 'Schreib auf Englisch: meistens', ans: ['most of the time'], fix: {'mostly': 'Stimmt auch! Wir üben aber den Ausdruck aus der Unit: most of the …', 'usually': 'Stimmt auch! Wir üben aber den Ausdruck aus der Unit: most of the …', 'most the time': 'Fast! Es fehlt ein kleines Wort: most of the time.'}, hint: 'Vier Wörter: most … the time.'}
           ],
           why: [{q: '„Simply go straight on.“ – Was will die Person mit „simply“ sagen?', right: 'Dass der Weg ganz leicht ist.', wrong: ['Dass man schnell gehen soll.', 'Dass man irgendwo hingehen soll.'],
                  why: 'simply = einfach. „Simply go straight on“ heißt: Geh einfach geradeaus – es ist ganz leicht.'}],
           remember: 'somewhere = irgendwo · most of the time = meistens · simply = einfach',
           can: 'Du kennst die kleinen Wörter für den Text.'}
         ]},

        {t: 'reading', reading: 'lost'},
        {t: 'odd', items: ['airport', 'underground', 'bus stop', 'pocket'], odd: 'pocket', why: 'airport, underground und bus stop haben mit Verkehr zu tun – pocket ist eine Tasche.', w: ['pocket']},

        {t: 'coach', title: 'Eine ganze Wegbeschreibung', map: 'town',
         goal: 'Hi! 👋 Jetzt kannst du schon viele Bausteine: *Go straight on. Take the second left. Go past … It’s opposite …*\n\nHeute setzen wir sie zu einer **ganzen Wegbeschreibung** zusammen – so, wie du sie gleich in deiner SMS brauchst. Zwei Schritte, dann bist du fertig.',
         summary: '- Eine Wegbeschreibung hat eine **Reihenfolge**: zuerst gehen, dann abbiegen, am Ende sagen, wo es ist.\n- **First, … Then … After that, …** helfen, die Reihenfolge zu zeigen.\n- Nach dem Abbiegen schaust du in eine neue Richtung – dann ändern sich links und rechts.\n- Wer auf der Karte nach **unten** geht, hat links und rechts **vertauscht**.',
         steps: [
          {title: 'Der Weg Schritt für Schritt', rule: 'directions: Wegbeschreibung', need: 2,
           explain: 'Eine Wegbeschreibung erzählt den Weg **der Reihe nach**:\n\n1. **Go straight on.** (gehen)\n2. **Take the second right.** (abbiegen)\n3. **Go past the church.** (vorbeigehen – wenn es hilft)\n4. **The park is on the left.** (wo ist das Ziel?)\n\nMit **First, … Then … After that, …** zeigst du die Reihenfolge.\n\nWichtig: Nach dem Abbiegen schaust du in eine **neue Richtung**. Was dann auf der Seite deiner linken Hand liegt, ist **on the left**.',
           items: [
             {q: 'Ein Tourist fragt: „How do I get to the park?“ 🌳 Welche Antwort stimmt?', mark: 'K', right: 'Go straight on. Take the second right. Go past the church. The park is on the left.', wrong: ['Go straight on. Take the second left. Go past the church. The park is on the left.', 'Go straight on. Take the second right. Go past the church. The park is on the right.'],
              fix: {'Go straight on. Take the second left. Go past the church. The park is on the left.': 'Der Park liegt rechts von der Hauptstraße → Take the second right.', 'Go straight on. Take the second right. Go past the church. The park is on the right.': 'Fast! Nach dem Rechtsabbiegen gehst du nach rechts. Der Park liegt dann auf der Seite deiner linken Hand → on the left.'}},
             {q: 'Ergänze den letzten Satz der Wegbeschreibung zum Restaurant 🍽️: „Go straight on. Take the second left. Go past the bank. …“', mark: 'R', ans: ['The restaurant is on the right.', 'It’s on the right.'],
              tips: [{re: "on the left", hint: 'Nach dem Linksabbiegen gehst du nach links. Das Restaurant liegt dann auf der Seite deiner rechten Hand.'}], hint: 'Stell dir vor, du bist links abgebogen. Auf welcher Seite liegt das Restaurant jetzt?'},
             {q: 'Wo liegt das Krankenhaus 🏥? Welche Wegbeschreibung stimmt?', mark: 'H', right: 'Go straight on as far as the railway station. Turn left. The hospital is on the right.', wrong: ['Go straight on as far as the railway station. Turn right. The hospital is on the right.', 'Go straight on as far as the railway station. Turn left. The hospital is on the left.'],
              fix: {'Go straight on as far as the railway station. Turn right. The hospital is on the right.': 'Das Krankenhaus liegt links vom Bahnhof → Turn left.', 'Go straight on as far as the railway station. Turn left. The hospital is on the left.': 'Fast! Nach dem Linksabbiegen liegt das Krankenhaus auf der Seite deiner rechten Hand → on the right.'}},
             {q: 'Welche Wegbeschreibung zur Apotheke 💊 hat die richtige Reihenfolge?', mark: 'E', right: 'First, go straight on. Then take the first right. After that, go past the music shop. The chemist’s is on the left.', wrong: ['First, take the first right. Then go past the music shop. After that, go straight on. The chemist’s is on the left.', 'First, go straight on. Then go past the music shop. After that, take the first right. The chemist’s is on the left.'],
              fix: {'First, take the first right. Then go past the music shop. After that, go straight on. The chemist’s is on the left.': 'Vom ⭐ musst du zuerst geradeaus bis zur Kreuzung gehen – erst dann kannst du abbiegen.', 'First, go straight on. Then go past the music shop. After that, take the first right. The chemist’s is on the left.': 'An der Musikschule kommst du erst vorbei, nachdem du abgebogen bist.'}},
             {q: 'Schreib die Wegbeschreibung vom ⭐ zum Kino 🎬 – drei kurze Sätze.', mark: 'C', ans: ['Go straight on as far as the railway station. Turn right. The cinema is on the left.'],
              accept: ["^(first,? )?go straight on( as far as the (railway station|end of the street))?[.,]? (and )?(then,? )?turn right[.,]? (and )?(then,? |after that,? )?(it's|the cinema is) on the left$"],
              tips: [{re: "turn left", hint: 'Das Kino liegt rechts vom Bahnhof → Turn right.'}, {re: "on the right$", hint: 'Nach dem Rechtsabbiegen liegt das Kino auf der Seite deiner linken Hand.'}, {re: "^turn", hint: 'Zuerst gehst du geradeaus bis zum Bahnhof.'}],
              hint: 'Drei Teile: Go straight on as far as … Turn … The cinema is on the …'},
             {q: 'Schreib die Wegbeschreibung vom ⭐ zur Touristeninformation ℹ️.', mark: 'T', ans: ['Go straight on. Take the first left. Go past the post office. The tourist office is on the right.'],
              accept: ["^((first,? )?go straight on[.,]? (and )?(then,? )?)?take the first left[.,]? (and )?(then,? |after that,? )?(go past the post office[.,]? (and )?(then,? |after that,? )?)?(it's|the tourist office is) (on the right|next to the post office)$"],
              tips: [{re: "second", hint: 'Die Touristeninformation liegt schon an der ersten Straße links.'}, {re: "on the left$", hint: 'Nach dem Linksabbiegen liegt die Touristeninformation auf der Seite deiner rechten Hand.'}],
              hint: 'Go straight on. Take the … left. The tourist office is on the …'}
           ],
           why: [{q: 'Nach „Take the second right“ kann ein Gebäude trotzdem „on the left“ sein. Warum?', right: 'Weil links und rechts davon abhängen, wohin ich nach dem Abbiegen schaue.', wrong: ['Weil man nach „turn right“ immer „on the left“ sagt.', 'Weil man auf der Karte immer von oben schaut.'],
                  why: 'Entscheidend ist, wohin du nach dem Abbiegen schaust. Was dann auf der Seite deiner linken Hand liegt, ist on the left.'}],
           remember: 'Reihenfolge: Go straight on. → Take the … / Turn … → Go past … → It’s on the left / right.',
           can: 'Du kannst einen ganzen Weg der Reihe nach beschreiben.'},

          {title: 'Vom Bahnhof zu deinem Haus', rule: 'directions: Wegbeschreibung', need: 2, map: 'station',
           explain: 'Deine Freundin Susan kommt mit dem Zug. Sie steigt beim **Bahnhof 🚉** aus und geht auf der Karte nach **unten** ⬇️.\n\nAchtung: Dann sind links und rechts **vertauscht**! Susans linke Hand zeigt auf die **rechte** Seite der Karte.\n\nTipp: Stell dir vor, du gehst selbst die Straße hinunter – oder dreh das Handy in Gedanken um.\n\nDein Haus ist das 🏠.',
           items: [
             {q: 'Susan geht vom Bahnhof nach unten. Auf welcher Seite der Karte ist ihre LINKE Hand?', map: true, right: 'auf der rechten Seite der Karte', wrong: ['auf der linken Seite der Karte', 'oben auf der Karte'],
              fix: {'auf der linken Seite der Karte': 'Wer auf der Karte nach unten geht, hat links und rechts vertauscht. Ihre linke Hand zeigt auf die rechte Seite der Karte.', 'oben auf der Karte': 'Oben ist der Bahnhof – dort kommt sie her. Ihre linke Hand zeigt zur Seite, auf die rechte Seite der Karte.'}},
             {q: 'Susan will zu deinem Haus 🏠. Welche Straße nimmt sie?', mark: 'Z', right: 'Take the first left.', wrong: ['Take the first right.', 'Take the second left.'],
              fix: {'Take the first right.': 'Achtung, Susan geht nach unten! Dein Haus liegt auf der rechten Seite der Karte – das ist für sie links.', 'Take the second left.': 'Dein Haus liegt schon an der ersten Straße.'}},
             {q: 'Susan ist links abgebogen und geht an der Musikschule und an der Apotheke vorbei. Wo ist dein Haus 🏠?', mark: 'Z', right: 'It’s on the right, opposite the park.', wrong: ['It’s on the left, opposite the park.', 'It’s on the right, next to the church.'],
              fix: {'It’s on the left, opposite the park.': 'Susan geht jetzt nach rechts über die Karte. Dein Haus liegt auf der Seite ihrer rechten Hand → on the right.', 'It’s on the right, next to the church.': 'Die Kirche ist auf der anderen Straßenseite. Gegenüber deinem Haus liegt der Park.'}},
             {q: 'Susan will vom Bahnhof zur Post 📮. Was sagst du?', mark: 'P', right: 'Go straight on and go past the bank. The post office is on the right.', wrong: ['Go straight on and go past the bank. The post office is on the left.', 'Turn left and go past the bank. The post office is on the right.'],
              fix: {'Go straight on and go past the bank. The post office is on the left.': 'Achtung, Susan geht nach unten! Die Post liegt auf der linken Seite der Karte – für sie ist das rechts.', 'Turn left and go past the bank. The post office is on the right.': 'Susan muss nicht abbiegen. Die Post liegt an der Hauptstraße.'}},
             {q: 'Schreib Susan die Wegbeschreibung vom Bahnhof zu deinem Haus 🏠 (zwei Sätze).', mark: 'Z', ans: ['Take the first left. My house is on the right.'],
              accept: ["^((first,? )?go straight on[.,]? (and )?(then,? )?)?take the first left[.,]? (and )?(then,? |after that,? )?(go past the music shop( and the chemist's)?[.,]? (and )?)?(it's|my house is|the house is) (on the right|opposite the park)(,? opposite the park|,? on the right)?$"],
              tips: [{re: "first right", hint: 'Achtung, Susan geht nach unten! Für sie ist die Straße zu deinem Haus links.'}, {re: "second", hint: 'Dein Haus liegt schon an der ersten Straße.'}, {re: "on the left", hint: 'Nach dem Linksabbiegen liegt dein Haus auf der Seite ihrer rechten Hand.'}],
              hint: 'Take the … left. My house is on the …'}
           ],
           why: [{q: 'Susan geht nach unten und biegt „left“ ab. In welche Richtung geht sie dann auf der Karte?', right: 'nach rechts', wrong: ['nach links', 'nach oben'],
                  why: 'Wer auf der Karte nach unten geht und links abbiegt, geht auf der Karte nach rechts. Stell dir vor, du gehst selbst.'}],
           remember: 'Wer auf der Karte nach unten geht, hat links und rechts vertauscht. Stell dir vor, du gehst selbst.',
           can: 'Du kannst einen Weg auch dann beschreiben, wenn jemand aus einer anderen Richtung kommt.'}
         ]},

        {t: 'correct', rule: 'directions: Wegbeschreibung', sentence: 'Turn left at the trafic lights and go passed the church.', n: 2, mark: ['trafic', 'passed'], ans: ['Turn left at the traffic lights and go past the church.'], w: ['traffic-lights']},
        {t: 'sent', stair: true, lvl: 1, rule: 'directions: Wegbeschreibung', head: 'Schreibtreppe · Stufe 1 von 4', q: 'Schreib die Sätze noch einmal – aber mit second statt first und opposite statt next to.', from: 'Take the first left. My house is next to the bank.', ans: ['Take the second left. My house is opposite the bank.']},
        {t: 'sent', stair: true, lvl: 2, rule: 'directions: Wegbeschreibung', head: 'Schreibtreppe · Stufe 2 von 4', q: 'Schreib einen ganzen Satz mit diesen Wörtern.', keys: ['go past', 'church', 'turn right'], show: '___ ___ the ___ and ___ ___.',
         ans: ['Go past the church and turn right.', 'Go past the church and then turn right.', 'Go past the church, then turn right.']},
        {t: 'sent', stair: true, lvl: 2, rule: 'directions: Wegbeschreibung', head: 'Schreibtreppe · Stufe 3 von 4', q: 'Schreib einen ganzen Satz mit diesen Wörtern – diesmal ohne Gerüst.', keys: ['my house', 'on the corner', 'opposite', 'park'],
         ans: ['My house is on the corner, opposite the park.'],
         accept: ["^(my|our) house is on the corner,? opposite the park$", "^(my|our) house is opposite the park,? on the corner$"]},
        {t: 'open', head: 'Schreibtreppe · Stufe 4 von 4: deine SMS',
         q: 'Susan schreibt dir: „Hi, coming 2 see u tomorrow. How do I get from the station to your house? And address again! cya Susan“ – Schreib ihr eine SMS (mindestens 30 Wörter): deine Adresse und den Weg vom Bahnhof zu deinem Haus.',
         easy: {q: 'Schreib Susan ZWEI Sätze: wie sie vom Bahnhof zu deinem Haus kommt und wo dein Haus ist.', model: 'Turn left and go past the bank. My house is opposite the church.',
                rules: [{type: 'sentences', min: 2, hint: 'Schreibe zwei Sätze und beende jeden Satz mit einem Punkt.'},
                        {type: 'count', res: ["\\bgo straight on\\b", "\\bturn (left|right)\\b", "\\btake the (first|second|third) (left|right)\\b", "\\bgo past\\b", "\\bcross\\b", "\\bas far as\\b"], n: 1, hint: 'Sag Susan, wie sie gehen soll – z. B. Go straight on, Turn left, Take the first right, Go past …'},
                        {type: 'count', res: ["\\bnext to\\b", "\\bopposite\\b", "\\bbehind\\b", "\\bin front of\\b", "\\bon the corner\\b", "\\bround the corner\\b", "\\bon the (left|right)\\b"], n: 1, hint: 'Sag, wo dein Haus ist – z. B. next to …, opposite …, on the corner, on the left.'},
                        {type: 'words', min: 10, hint: 'Schreibe zwei ganze Sätze mit zusammen mindestens zehn Wörtern.'}]},
         plan: {example: 'Go up the stairs and turn right. The art room is next to the library.', about: 'Du schreibst gleich Susan, wie sie vom Bahnhof zu deinem Haus kommt.',
                s1: 'Satz 1: Was macht Susan zuerst, wenn sie aus dem Bahnhof kommt?',
                slots: [{name: 'Richtung', from: ['go straight on', 'turn left', 'turn right', 'cross the street']},
                        {name: 'Wo? / Wie weit?', from: ['at the traffic lights', 'at the bank', 'as far as the church', 'at the bus stop']}],
                frame: 'When you come out of the station, {0} {1}.', frame2: 'Then … My house is next to / opposite …',
                bank: {label: 'Ideen für die nächsten Sätze', words: ['take the first left', 'take the second right', 'go past the …', 'My house is next to …', 'opposite the …', 'on the corner', 'My address is …', 'See you tomorrow!']}},
         model: 'Hi Susan! My address is 12 Park Street. When you come out of the station, go straight on as far as the traffic lights. Then turn left and go past the church. My house is on the right, opposite the park. See you tomorrow!',
         rules: [{type: 'words', min: 30, hint: 'Deine SMS braucht mindestens 30 Wörter. Erzähl den Weg genauer – woran geht Susan vorbei?'},
                 {type: 'sentences', min: 3, hint: 'Schreibe mindestens drei Sätze und beende jeden Satz mit einem Punkt.'},
                 {type: 'count', res: ["\\bgo straight on\\b", "\\bturn (left|right)\\b", "\\btake the (first|second|third) (left|right)\\b", "\\bgo past\\b", "\\bcross\\b", "\\bas far as\\b"], n: 2, hint: 'Du hast {found} Weg-Angabe(n). Du brauchst zwei – z. B. Go straight on, Turn left, Take the second right, Go past …'},
                 {type: 'count', res: ["\\bnext to\\b", "\\bopposite\\b", "\\bbehind\\b", "\\bin front of\\b", "\\bon the corner\\b", "\\bround the corner\\b", "\\bon the (left|right)\\b"], n: 1, hint: 'Sag Susan auch, wo dein Haus ist – z. B. next to …, opposite …, on the corner, on the left.'}]}
      ]
    }
  ],

  /* ---------- Zusatzaufgaben (Wiederholungen nach Fehlern und Zusatzrunde; minHw = ab welcher HÜ dieser Unit) ---------- */
  extras: [
    {minHw: 3, t: 'cloze', title: 'Lückentext: Mit der U-Bahn durch London', text: 'From the airport, take the [underground|pocket|fountain] into the city.\nThere is no direct train, so you have to [change trains|cross trains|offer trains] at Green Park.\nKeep your ticket in your [pocket|map|airport] – you need it again at the end.\nDon’t worry, the trains aren’t [slow|simply|somewhere]. They come every two minutes [most of the time|the worst|politely].',
         why: 'Lies jeden Satz bis zum Ende – der Rest des Satzes verrät dir das passende Wort.', w: ['underground', 'change-trains', 'pocket', 'slow', 'most-of-the-time']},
    {minHw: 2, t: 'sent', rule: 'directions: next to / opposite', q: 'Übersetze ins Englische: Die Bushaltestelle ist gegenüber der Polizeistation.', ans: ['The bus stop is opposite the police station.'], w: ['bus-stop', 'police-station']},
    {minHw: 2, t: 'order', rule: 'directions: in front of / behind', tiles: ['Meet', 'me', 'in front of', 'the cinema']},
    // --- Wortschatz Gebäude (ab HÜ 8) ---
    {t: 'mc', q: 'Where can you buy stamps and send a parcel?', right: 'at the post office', wrong: ['at the chemist’s', 'at the music shop', 'at the tourist office'], why: 'post office = Post.', w: ['post-office']},
    {t: 'mc', q: 'Where can you get a free map of the town?', right: 'at the tourist office', wrong: ['at the police station', 'at the bank', 'at the cinema'], why: 'tourist office = Touristeninformation.', w: ['tourist-office']},
    {t: 'mc', img: 'units/bilder/u5-railway-station.jpg', q: 'Welches Gebäude ist das?', right: 'railway station', wrong: ['police station', 'hospital', 'supermarket'], why: 'railway station = Bahnhof.', w: ['railway-station']},
    {t: 'mc', img: 'units/bilder/u5-chemist.jpg', q: 'Welches Gebäude ist das?', right: 'chemist’s', wrong: ['music shop', 'restaurant', 'bank'], why: 'chemist’s = Apotheke.', w: ['chemist']},
    {t: 'letters', word: 'restaurant', de: 'Restaurant', w: ['restaurant']},
    {t: 'letters', word: 'church', de: 'Kirche', w: ['church']},
    {t: 'odd', items: ['cinema', 'hospital', 'supermarket', 'pocket'], odd: 'pocket', why: 'cinema, hospital und supermarket sind Gebäude – pocket ist eine Tasche.', w: ['pocket']},
    {t: 'gap', q: 'My little brother fell off his bike. We took him to the ___.', first: true, ans: ['hospital'], w: ['hospital']},
    {t: 'gap', q: 'Mum buys a new guitar for my birthday at the ___ shop.', first: true, ans: ['music'], w: ['music-shop']},
    {t: 'gap', q: 'Let’s watch the new film at the ___ tonight.', first: true, ans: ['cinema'], w: ['cinema']},
    // --- Wortschatz Words and Phrases ---
    {t: 'mc', q: 'I don’t know this town. Let’s look at the ___.', right: 'map', wrong: ['pocket', 'fountain', 'airport'], why: 'map = Stadtplan, Karte.', w: ['map']},
    {t: 'gap', minHw: 3, q: 'We flew to London. Our plane landed at the ___ at nine o’clock.', first: true, ans: ['airport'], w: ['airport']},
    {t: 'letters', minHw: 3, word: 'underground', de: 'U-Bahn', w: ['underground']},
    {t: 'gap', minHw: 2, q: 'Stop! The traffic ___ are red.', first: true, ans: ['lights'], w: ['traffic-lights']},
    {t: 'letters', minHw: 2, word: 'fountain', de: 'Springbrunnen', w: ['fountain']},
    {t: 'gap', minHw: 3, q: 'Where’s my phone? – It’s in your jacket ___.', first: true, ans: ['pocket'], w: ['pocket']},
    {t: 'gap', minHw: 3, q: 'There’s no direct train. You have to ___ trains in Linz.', first: true, ans: ['change'], w: ['change-trains']},
    {t: 'mc', minHw: 2, q: 'Sorry to ___ you, but can you tell me the way to the station?', right: 'bother', wrong: ['offer', 'cross', 'comment'], why: 'Sorry to bother you = Entschuldigung, dass ich störe.', w: ['bother']},
    {t: 'mc', minHw: 2, q: 'Hundreds of people came to the ___ of the new shopping centre.', right: 'opening', wrong: ['feedback', 'pocket', 'review'], why: 'opening = Eröffnung.', w: ['opening']},
    {t: 'gap', minHw: 2, q: 'Please don’t talk when the teacher is talking. It isn’t nice to ___ people.', first: true, ans: ['interrupt'], w: ['interrupt']},
    {t: 'gap', minHw: 2, q: 'Always say “please” and “thank you”, and ask ___.', first: true, ans: ['politely'], w: ['politely']},
    {t: 'gap', minHw: 3, q: 'The way is really easy. ___ go straight on – you can’t miss it!', first: true, ans: ['Simply'], w: ['simply']},
    {t: 'match', minHw: 2, words: ['bus-stop', 'traffic-lights', 'fountain', 'market-square', 'map', 'cross']},
    {t: 'match', minHw: 3, words: ['airport', 'underground', 'pocket', 'change-trains', 'somewhere', 'slow']},
    {t: 'mc', minHw: 3, q: 'I can’t find my glasses. They must be ___ in the house.', right: 'somewhere', wrong: ['simply', 'politely', 'most of the time'], why: 'somewhere = irgendwo.', w: ['somewhere']},

    // --- Regel: go straight on / turn left / turn right ---
    {t: 'mc', rule: 'directions: go straight on / turn left / turn right', topic: 'grammar', q: 'Welcher Satz bedeutet „Biege rechts ab“?', right: 'Turn right.', wrong: ['Turn left.', 'Go right on.', 'Go straight on.'], why: 'abbiegen = turn, rechts = right.'},
    {t: 'sent', rule: 'directions: go straight on / turn left / turn right', q: 'Übersetze ins Englische: Geh geradeaus und biege dann links ab.', ans: ['Go straight on and then turn left.', 'Go straight on, then turn left.', 'Go straight on. Then turn left.', 'Go straight on and turn left.']},
    {t: 'order', rule: 'directions: go straight on / turn left / turn right', tiles: ['Go', 'straight on', 'and', 'turn', 'left'], alts: ['turn left and go straight on']},
    {t: 'find', rule: 'directions: go straight on / turn left / turn right', sentence: '*Go* left at the cinema.', fix: ['Turn'], why: 'Beim Abbiegen sagt man turn: Turn left.'},
    {t: 'gap', rule: 'directions: go straight on / turn left / turn right', topic: 'grammar', q: 'At the cinema, ___ right. The bank is on the left.', first: true, ans: ['turn']},
    // --- Regel: take the first / second left / right ---
    {t: 'mc', rule: 'directions: take the first / second left / right', topic: 'grammar', q: 'Was bedeutet „Take the second left“?', right: 'Nimm die zweite Straße links.', wrong: ['Biege zweimal links ab.', 'Nimm die erste Straße links.', 'Geh zwei Minuten nach links.'], why: 'second = zweite. Du biegst einmal ab – in die zweite Straße.'},
    {t: 'sent', rule: 'directions: take the first / second left / right', q: 'Übersetze ins Englische: Nimm die erste Straße rechts.', ans: ['Take the first right.']},
    {t: 'order', rule: 'directions: take the first / second left / right', tiles: ['Take', 'the', 'second', 'left']},
    {t: 'gap', rule: 'directions: take the first / second left / right', topic: 'grammar', q: 'Don’t take the first street. Take the ___ street on the right.', first: true, ans: ['second'], w: ['second']},
    {t: 'find', rule: 'directions: take the first / second left / right', sentence: 'Take the *two* left and go past the bank.', fix: ['second'], why: 'die zweite Straße = the second (nicht two).'},
    // --- Regel: go past / cross the street / as far as ---
    {t: 'mc', rule: 'directions: go past / cross the street / as far as', topic: 'grammar', q: 'Welcher Satz ist richtig?', right: 'Go past the hospital.', wrong: ['Go passed the hospital.', 'Go pass the hospital.', 'Go over the hospital.'], why: '„vorbei“ heißt past.'},
    {t: 'gap', rule: 'directions: go past / cross the street / as far as', topic: 'grammar', q: 'Go straight on as ___ as the church. Then turn left.', ans: ['far'], tip: 'bis zu = as … as'},
    {t: 'sent', rule: 'directions: go past / cross the street / as far as', q: 'Übersetze ins Englische: Geh über die Straße.', ans: ['Cross the street.', 'Cross the road.'], w: ['cross']},
    {t: 'order', rule: 'directions: go past / cross the street / as far as', tiles: ['Go', 'straight on', 'as far as', 'the bank']},
    {t: 'transform', lvl: 3, rule: 'directions: go past / cross the street / as far as', q: 'Schreib den Satz mit „as far as“ statt „to“.', from: 'Go straight on to the railway station.', ans: ['Go straight on as far as the railway station.']},
    // --- Regel: next to / opposite (ab HÜ 9) ---
    {t: 'mc', minHw: 2, rule: 'directions: next to / opposite', topic: 'grammar', q: 'Welcher Satz ist richtig?', right: 'The bank is opposite the cinema.', wrong: ['The bank is opposite of the cinema.', 'The bank is opposite to the cinema.', 'The bank is opposite from the cinema.'], why: 'Nach opposite steht kein „of“, „to“ oder „from“.'},
    {t: 'sent', minHw: 2, rule: 'directions: next to / opposite', q: 'Übersetze ins Englische: Das Restaurant ist neben dem Kino.', ans: ['The restaurant is next to the cinema.'], w: ['restaurant']},
    {t: 'find', minHw: 2, rule: 'directions: next to / opposite', sentence: 'The chemist’s is next *of* the bank.', fix: ['to'], why: 'neben = next to.'},
    {t: 'gap', minHw: 2, rule: 'directions: next to / opposite', topic: 'grammar', q: 'The post office is ___ to the bank. They are on the same side of the street.', first: true, ans: ['next']},
    {t: 'order', minHw: 2, rule: 'directions: next to / opposite', tiles: ['There’s', 'a bus stop', 'opposite', 'our school']},
    // --- Regel: in front of / behind (ab HÜ 9) ---
    {t: 'mc', minHw: 2, rule: 'directions: in front of / behind', topic: 'grammar', q: 'Welcher Satz ist richtig?', right: 'The car is in front of the house.', wrong: ['The car is before the house.', 'The car is in front the house.', 'The car is front of the house.'], why: 'vor (Ort) = in front of.'},
    {t: 'sent', minHw: 2, rule: 'directions: in front of / behind', q: 'Übersetze ins Englische: Der Garten ist hinter dem Haus.', ans: ['The garden is behind the house.']},
    {t: 'gap', minHw: 2, rule: 'directions: in front of / behind', topic: 'grammar', q: 'Meet me in ___ of the cinema at six. I’ll wait at the door.', first: true, ans: ['front']},
    {t: 'find', minHw: 2, rule: 'directions: in front of / behind', sentence: 'The bus stop is in *frond* of the supermarket.', fix: ['front'], why: 'in front of – mit t: f-r-o-n-t.'},
    {t: 'order', minHw: 2, rule: 'directions: in front of / behind', tiles: ['Let’s', 'meet', 'behind', 'the school']},
    {t: 'correct', minHw: 2, lvl: 3, rule: 'directions: in front of / behind', sentence: 'The park is behind of the church and the fountain is before the church.', n: 2, mark: ['of', 'before'], ans: ['The park is behind the church and the fountain is in front of the church.']},
    // --- Regel: on the corner / round the corner (ab HÜ 9) ---
    {t: 'mc', minHw: 2, rule: 'directions: on the corner / round the corner', topic: 'grammar', q: 'Was bedeutet „It’s just round the corner“?', right: 'Es ist gleich um die Ecke.', wrong: ['Es ist genau an der Ecke.', 'Es ist rund und an der Ecke.', 'Es ist gegenüber der Ecke.'], why: 'round the corner = gleich um die Ecke.'},
    {t: 'sent', minHw: 2, rule: 'directions: on the corner / round the corner', q: 'Übersetze ins Englische: Die Bank ist an der Ecke.', ans: ['The bank is on the corner.', 'The bank is at the corner.']},
    {t: 'gap', minHw: 2, rule: 'directions: on the corner / round the corner', topic: 'grammar', q: 'You don’t need a bus. The supermarket is just round the ___.', first: true, ans: ['corner']},
    {t: 'order', minHw: 2, rule: 'directions: on the corner / round the corner', tiles: ['It’s', 'just', 'round', 'the corner']},
    // --- Regel: Wegbeschreibung (ab HÜ 10) ---
    {t: 'mc', minHw: 3, rule: 'directions: Wegbeschreibung', topic: 'grammar', q: 'Welche Wegbeschreibung hat die richtige Reihenfolge?', right: 'First, go straight on. Then turn left. The bank is on the right.', wrong: ['First, the bank is on the right. Then go straight on. Turn left.', 'Then go straight on. First turn left. The bank is on the right.', 'Turn left. The bank is on the right. First, go straight on.'], why: 'Zuerst gehen, dann abbiegen, am Ende sagen, wo das Ziel ist.'},
    {t: 'sent', minHw: 3, rule: 'directions: Wegbeschreibung', q: 'Übersetze ins Englische: Nimm die zweite Straße links. Das Kino ist auf der rechten Seite.', ans: ['Take the second left. The cinema is on the right.']},
    {t: 'order', minHw: 3, rule: 'directions: Wegbeschreibung', tiles: ['Take', 'the first right', 'and', 'go past', 'the church'], alts: ['go past the church and take the first right']},
    {t: 'correct', minHw: 3, rule: 'directions: Wegbeschreibung', sentence: 'Go straight on and take the second left. The bank is in the right.', n: 1, mark: ['in'], ans: ['Go straight on and take the second left. The bank is on the right.']},
    {t: 'find', minHw: 3, rule: 'directions: Wegbeschreibung', sentence: 'Go straight on. Then *turn* the first left. The bank is on the right.', fix: ['take'], why: 'die erste Straße nehmen = take the first left.'}
  ],

  /* ---------- Vokabeltraining: 12 Gebäude + alle MORE Words and Phrases + 17 unregelmäßige Verben ---------- */
  vocab: {
    title: 'Vokabeln – Unit 5',
    // Verteiltes Lernen: an 1 Tag sicher = 80 %, an einem zweiten Tag noch gewusst = 100 % (siehe ANLEITUNG)
    // strenger: spaced: [70, 85, 100] (drei Tage) · aus: Zeile löschen
    spaced: [80, 100],
    items: [
      // Gebäude
      {img: 'units/bilder/u5-bank.jpg', pic: true, en: 'bank', de: 'Bank (Geldinstitut)', ex: 'I need money. Let’s go to the ___.', wrong: ['church', 'cinema', 'hospital']},
      {img: 'units/bilder/u5-church.jpg', pic: true, en: 'church', de: 'Kirche', ex: 'The ___ has got a tall tower with a big bell.', wrong: ['supermarket', 'bank', 'cinema']},
      {img: 'units/bilder/u5-police-station.jpg', pic: true, en: 'police station', de: 'Polizeistation', ex: 'I found a phone on the street, so I took it to the ___.', wrong: ['music shop', 'restaurant', 'cinema']},
      {img: 'units/bilder/u5-supermarket.jpg', pic: true, en: 'supermarket', de: 'Supermarkt', ex: 'We buy our food at the ___ every Saturday.', wrong: ['police station', 'church', 'hospital']},
      {img: 'units/bilder/u5-chemist.jpg', pic: true, en: 'chemist’s', de: 'Apotheke, Drogerie', ex: 'I’ve got a cold. Let’s get some medicine at the ___.', wrong: ['cinema', 'church', 'post office'], trap: {pharmacy: 'Gute Übersetzung! Gesucht ist aber das Wort aus der Unit: che…'}},
      {img: 'units/bilder/u5-cinema.jpg', pic: true, en: 'cinema', de: 'Kino', ex: 'The new superhero film starts at the ___ on Friday.', wrong: ['bank', 'post office', 'chemist’s'], trap: {kino: 'Das ist Deutsch. Auf Englisch: c…'}},
      {img: 'units/bilder/u5-post-office.jpg', pic: true, en: 'post office', de: 'Postamt, Post', ex: 'Grandma sends a birthday card from the ___.', wrong: ['cinema', 'restaurant', 'hospital']},
      {img: 'units/bilder/u5-restaurant.jpg', pic: true, en: 'restaurant', de: 'Restaurant', ex: 'We had pizza and pasta at a nice ___.', wrong: ['bank', 'post office', 'police station']},
      {img: 'units/bilder/u5-tourist-office.jpg', pic: true, en: 'tourist office', de: 'Touristeninformation', ex: 'Ask at the ___ which museums are open today.', wrong: ['hospital', 'bank', 'supermarket']},
      {img: 'units/bilder/u5-music-shop.jpg', pic: true, en: 'music shop', de: 'Musikgeschäft', ex: 'I want to buy a new guitar. Let’s go to the ___.', wrong: ['police station', 'bank', 'church']},
      {img: 'units/bilder/u5-railway-station.jpg', pic: true, en: 'railway station', de: 'Bahnhof', alt: ['train station'], ex: 'The train to Salzburg leaves from the ___ at ten.', wrong: ['chemist’s', 'music shop', 'restaurant']},
      {img: 'units/bilder/u5-hospital.jpg', pic: true, en: 'hospital', de: 'Krankenhaus', ex: 'My aunt is a nurse. She works at the ___.', wrong: ['cinema', 'music shop', 'post office']},
      // MORE Words and Phrases
      {img: 'units/bilder/u5-cross.jpg', en: 'cross', de: 'überqueren', ex: 'Be careful when you ___ the road!', wrong: ['offer', 'bother', 'interrupt']},
      {img: 'units/bilder/u5-map.jpg', pic: true, en: 'map', de: '(Land-)Karte, Stadtplan', ex: 'Look at the ___. Vienna is in the east of Austria.', wrong: ['pocket', 'guest', 'review'], trap: {card: 'Fast! card ist eine Spielkarte oder Grußkarte. Eine Landkarte ist ein m…'}},
      {img: 'units/bilder/u5-second.jpg', en: 'second', de: 'zweiter/zweite/zweites; Sekunde', ex: 'Wait a ___! I’m almost ready.', wrong: ['pocket', 'map', 'guest'], trap: {secound: 'Fast! Achte auf die Schreibweise: s-e-c-o-n-d.'}},
      {img: 'units/bilder/u5-go-straight-on.jpg', en: 'go straight on', de: 'geradeaus weitergehen', alt: ['go straight ahead'], ex: 'Don’t turn at the church. ___ to the end of the road.', target: 'Go straight on', wrong: ['Change trains', 'Cross over', 'Turn round'], trap: {'go straight': 'Fast! Es fehlt noch ein Wort am Ende: go straight …'}},
      {img: 'units/bilder/u5-airport.jpg', pic: true, en: 'airport', de: 'Flughafen', ex: 'We have to be at the ___ two hours before our plane leaves.', wrong: ['underground', 'fountain', 'pocket']},
      {img: 'units/bilder/u5-change-trains.jpg', en: 'change trains', de: 'umsteigen', ex: 'This train doesn’t go to Graz. You have to ___ in Vienna.', wrong: ['cross', 'offer', 'bother']},
      {img: 'units/bilder/u5-most-of-the-time.jpg', en: 'most of the time', de: 'meistens', ex: 'It rains a lot in Ireland. It’s wet ___.', wrong: ['somewhere', 'politely', 'the worst'], trap: {mostly: 'Gute Übersetzung! Gesucht ist aber der Ausdruck aus der Unit: most of …', usually: 'Gute Übersetzung! Gesucht ist aber der Ausdruck aus der Unit: most of …'}},
      {img: 'units/bilder/u5-pocket.jpg', pic: true, en: 'pocket', de: 'Tasche (bei Kleidungsstücken)', ex: 'I always keep my bus ticket in my jacket ___.', wrong: ['fountain', 'airport', 'map'], trap: {bag: 'Fast! bag ist eine Tasche zum Tragen. Die Tasche in der Jacke ist eine p…'}},
      {img: 'units/bilder/u5-slow.jpg', pic: true, en: 'slow', de: 'langsam', ex: 'My grandma can’t walk fast. She is very ___.', wrong: ['positive', 'somewhere', 'simply']},
      {img: 'units/bilder/u5-somewhere.jpg', en: 'somewhere', de: 'irgendwo', ex: 'My bag must be ___ in the classroom.', wrong: ['simply', 'politely', 'most of the time']},
      {img: 'units/bilder/u5-underground.jpg', pic: true, en: 'underground', de: 'U-Bahn', ex: 'In London, the fastest way to get around is by ___.', wrong: ['fountain', 'airport', 'pocket'], trap: {subway: 'Gute Übersetzung (amerikanisch)! Gesucht ist das britische Wort aus der Unit: u…', tube: 'Stimmt, so nennen die Londoner sie! Gesucht ist aber das Wort aus der Unit: u…'}},
      {img: 'units/bilder/u5-market-square.jpg', pic: true, en: 'market square', de: 'Marktplatz', ex: 'On Saturday mornings, farmers sell vegetables on the ___.', wrong: ['bus stop', 'traffic lights', 'pocket']},
      {img: 'units/bilder/u5-simply.jpg', en: 'simply', de: 'einfach', ex: 'It’s easy. You ___ turn left at the bank.', wrong: ['somewhere', 'slow', 'the worst']},
      {img: 'units/bilder/u5-comment.jpg', en: 'comment', de: 'Kommentar; kommentieren', ex: 'Please write a ___ under my new video.', wrong: ['guest', 'airport', 'fountain']},
      {img: 'units/bilder/u5-feedback.jpg', en: 'feedback', de: 'Feedback, Rückmeldung', ex: 'Thanks for your ___! Now I know what I can do better.', wrong: ['pocket', 'fountain', 'airport']},
      {img: 'units/bilder/u5-guest.jpg', pic: true, en: 'guest', de: 'Gast', ex: 'We invited thirty ___ to my birthday party.', target: 'guests', wrong: ['pockets', 'maps', 'fountains']},
      {img: 'units/bilder/u5-offer.jpg', en: 'offer', de: 'anbieten', ex: 'Can I ___ you something to drink?', wrong: ['cross', 'interrupt', 'change trains']},
      {img: 'units/bilder/u5-opening.jpg', en: 'opening', de: 'Eröffnung', ex: 'The ___ of the new swimming pool is on Saturday. Then everybody can swim there.', wrong: ['pocket', 'map', 'bus stop']},
      {img: 'units/bilder/u5-positive.jpg', en: 'positive', de: 'positiv', ex: 'Most of the comments under her photo were ___. People loved it.', wrong: ['slow', 'somewhere', 'simply']},
      {img: 'units/bilder/u5-review.jpg', en: 'review', de: 'Rezension, Bewertung', ex: 'The hotel got a very good ___ on the internet, so we went there.', wrong: ['pocket', 'fountain', 'bus stop']},
      {img: 'units/bilder/u5-the-worst.jpg', en: 'the worst', de: 'der/die/das schlechteste', ex: 'It rained all week. It was ___ holiday ever!', wrong: ['somewhere', 'politely', 'simply'], trap: {'the baddest': 'Fast! bad – worse – the worst (unregelmäßig).', 'the worse': 'Fast! worse heißt schlechter. Am schlechtesten = the worst.'}},
      {img: 'units/bilder/u5-bother.jpg', en: 'bother', de: 'stören', ex: 'Sorry to ___ you, but where’s the nearest bus stop?', wrong: ['offer', 'cross', 'change trains'], trap: {disturb: 'Gute Übersetzung! Gesucht ist aber das Wort aus der Unit: bo…'}},
      {img: 'units/bilder/u5-bus-stop.jpg', pic: true, en: 'bus stop', de: 'Bushaltestelle', ex: 'The number 7 bus leaves from the ___ outside our school.', wrong: ['fountain', 'airport', 'market square']},
      {img: 'units/bilder/u5-fountain.jpg', pic: true, en: 'fountain', de: '(Spring-)Brunnen', ex: 'In summer, children play with the water in the ___ on the market square.', wrong: ['pocket', 'airport', 'review']},
      {img: 'units/bilder/u5-interrupt.jpg', en: 'interrupt', de: 'unterbrechen', ex: 'Please don’t ___ me when I’m talking!', wrong: ['offer', 'cross', 'change trains']},
      {img: 'units/bilder/u5-politely.jpg', en: 'politely', de: 'höflich', ex: 'He ___ asked the old woman: “Can I help you, please?”', wrong: ['somewhere', 'most of the time', 'slow'], trap: {polite: 'Fast! polite heißt höflich (Adjektiv). Hier: wie er fragt → politely.'}},
      {img: 'units/bilder/u5-traffic-lights.jpg', pic: true, en: 'traffic lights', de: 'Verkehrsampel', ex: 'Turn right at the ___ and the school is on the left.', wrong: ['pocket', 'airport', 'guest']},
      // unregelmäßige Verben
      {img: 'units/bilder/u5-find.jpg', forms: ['find', 'found', 'found'], de: 'finden', ex: 'Yesterday I ___ ten euros in my old jacket.', target: 'found', wrong: ['finded', 'find', 'finding']},
      {img: 'units/bilder/u5-hang.jpg', forms: ['hang', 'hung', 'hung'], de: 'hängen, aufhängen', ex: 'Last week we ___ a new picture on the wall.', target: 'hung', wrong: ['hang', 'hanging', 'hangs']},
      {img: 'units/bilder/u5-have.jpg', forms: ['have', 'had', 'had'], de: 'haben', ex: 'We ___ pizza for dinner last night.', target: 'had', wrong: ['haved', 'have', 'having']},
      {img: 'units/bilder/u5-hear.jpg', forms: ['hear', 'heard', 'heard'], de: 'hören', ex: 'I ___ a strange noise in the garden last night.', target: 'heard', wrong: ['heared', 'hear', 'hearing'], trap: {herd: 'Fast! Achte auf die Schreibweise: h-e-a-r-d.'}},
      {img: 'units/bilder/u5-hold.jpg', forms: ['hold', 'held', 'held'], de: 'halten', ex: 'The little girl ___ her dad’s hand in the big city.', target: 'held', wrong: ['holded', 'hold', 'holding']},
      {img: 'units/bilder/u5-make.jpg', forms: ['make', 'made', 'made'], de: 'machen, herstellen', ex: 'Mum ___ a chocolate cake for my birthday.', target: 'made', wrong: ['maked', 'make', 'making']},
      {img: 'units/bilder/u5-meet.jpg', forms: ['meet', 'met', 'met'], de: 'treffen, kennenlernen', ex: 'I ___ my best friend at the bus stop this morning.', target: 'met', wrong: ['meeted', 'meet', 'meeting']},
      {img: 'units/bilder/u5-pay.jpg', forms: ['pay', 'paid', 'paid'], de: 'bezahlen', ex: 'Dad ___ for the tickets at the cinema.', target: 'paid', wrong: ['payed', 'pay', 'paying']},
      {img: 'units/bilder/u5-say.jpg', forms: ['say', 'said', 'said'], de: 'sagen', ex: 'The teacher ___ “Good morning” to the class.', target: 'said', wrong: ['sayed', 'say', 'saying']},
      {img: 'units/bilder/u5-sell.jpg', forms: ['sell', 'sold', 'sold'], de: 'verkaufen', ex: 'My brother ___ his old bike for 50 euros.', target: 'sold', wrong: ['selled', 'sell', 'selling']},
      {img: 'units/bilder/u5-send.jpg', forms: ['send', 'sent', 'sent'], de: 'senden, schicken', ex: 'Last week I ___ my grandma a postcard from Italy.', target: 'sent', wrong: ['sended', 'send', 'sending']},
      {img: 'units/bilder/u5-shine.jpg', forms: ['shine', 'shone', 'shone'], de: 'scheinen (Sonne)', ex: 'The sun ___ all day, so we went swimming.', target: 'shone', wrong: ['shine', 'shining', 'shines']},
      {img: 'units/bilder/u5-shoot.jpg', forms: ['shoot', 'shot', 'shot'], de: 'schießen', ex: 'Lisa ___ the ball into the goal in the last minute.', target: 'shot', wrong: ['shooted', 'shoot', 'shooting']},
      {img: 'units/bilder/u5-sit.jpg', forms: ['sit', 'sat', 'sat'], de: 'sitzen', ex: 'Yesterday I ___ next to Tom on the bus.', target: 'sat', wrong: ['sitted', 'sit', 'sitting']},
      {img: 'units/bilder/u5-stand.jpg', forms: ['stand', 'stood', 'stood'], de: 'stehen', ex: 'We ___ in the rain for an hour and waited for the bus.', target: 'stood', wrong: ['standed', 'stand', 'standing']},
      {img: 'units/bilder/u5-tell.jpg', forms: ['tell', 'told', 'told'], de: 'erzählen, sagen', ex: 'Grandpa ___ us a funny story last night.', target: 'told', wrong: ['telled', 'tell', 'telling']},
      {img: 'units/bilder/u5-win.jpg', forms: ['win', 'won', 'won'], de: 'gewinnen', ex: 'Our team ___ the football match 3:1 last Saturday.', target: 'won', wrong: ['winned', 'win', 'winning']}
    ]
  }
});
