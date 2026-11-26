/* =====================================================================
   BEISPIEL – alle neuen Aufgabentypen (nur zur Vorschau auf der Lehrerseite)
   Wortschatz aus Unit 3, damit die Aufgaben vertraut wirken.
   ===================================================================== */
registerUnit({
  id: 'beispiel-aufgabentypen',
  demo: true,                      // erscheint nur auf der Lehrerseite (Vorschau), nicht bei den Links
  book: 'Beispiel',
  title: 'Neue Aufgabentypen',
  normalize: [["\\bon (her|his|your) own\\b", "alone"],
              // Wegbeschreibungen: gleichwertige Formulierungen gelten auch als richtig
              ["\\bon your (left|right)\\b", "on the $1"], ["\\bon the (left|right)(-hand)? side\\b", "on the $1"], ["\\bit is\\b", "it's"]],
  distract: ['to', 'wears', 'going', 'goes'],   // falsche Bausteine für die Hilfe-Stufe 3

  words: {
    costume:   {en: 'costume', de: 'Kostüm'},
    graveyard: {en: 'graveyard', de: 'Friedhof'},
    pumpkin:   {en: 'pumpkin', de: 'Kürbis'},
    witch:     {en: 'witch', de: 'Hexe'},
    ghost:     {en: 'ghost', de: 'Gespenst'},
    vampire:   {en: 'vampire', de: 'Vampir'},
    sweets:    {en: 'sweets', de: 'Süßigkeiten', alt: ['candy']},
    stairs:    {en: 'stairs', de: 'Treppe'},
    scare:     {en: 'scare', de: 'erschrecken, Angst machen'},
    polite:    {en: 'polite', de: 'höflich'}
  },

  errors: [
    {re: "\\bshouldnt\\b", hint: 'Fast! Achte auf den Apostroph: shouldn’t.'},
    {re: "\\bshould(n't)? to\\b", hint: 'Nach should / shouldn’t steht das Verb ohne „to“.'},
    {re: "\\bshould(n't)? (?!bring\\b|sing\\b|ring\\b)\\w+ing\\b", hint: 'Nach should steht die Grundform, nicht die -ing-Form.'},
    {re: "\\bshould(n't)? (wears|eats|goes|stays|knocks|scares|says|keeps|loses|makes|gets|comes|takes)\\b", hint: 'Nach should steht die Grundform ohne -s.'}
  ],

  readings: {},
  scenes: {},

  /* Stadtplan für den Lerncoach: # Straße · . leer · * Du (Pfeil = Blickrichtung) · Buchstaben = Orte aus legend */
  maps: {
    town: {dir: 'up', rows: [
      'K.L#M.N',
      '#######',
      '..A#B..',
      '..C#D..',
      '..E#F..',
      '...*...'],
      legend: {A: ['🏦', 'bank'], B: ['🏫', 'school'], C: ['☕', 'café'], D: ['🛒', 'super\u00admarket'], E: ['📮', 'post office'], F: ['🏥', 'hospital'],
               K: ['🌳', 'park'], L: ['🚉', 'station'], M: ['🏛️', 'museum'], N: ['🎬', 'cinema']}}
  },


  homeworks: [
    /* ===== Lerncoach-Beispiel: Wegbeschreibungen ===== */
    {
      title: 'Lerncoach-Beispiel: Directions',
      control: {words: 0, nSentences: 1, sentences: [
        {de: 'Geh geradeaus. Biege links ab.', ans: ['Go straight on. Turn left.', 'Go straight ahead. Turn left.', 'Go straight on, turn left.']}
      ]},
      tasks: [
        {t: 'coach', title: 'Den Weg beschreiben', map: 'town',
         goal: 'Hi! Heute lernst du, wie man auf Englisch **den Weg beschreibt** – zum Beispiel, wenn dich ein Tourist nach dem Bahnhof fragt.\n\nWir gehen in drei kleinen Schritten vor. Wenn etwas schwierig ist, erkläre ich es dir und wir üben es gleich noch einmal.',
         summary: '- **Go straight on.** = Geh geradeaus.\n- **Turn left / Turn right.** = Biege links / rechts ab.\n- **It’s on the left / on the right.** = Es ist links / rechts.\n- **next to** = neben · **opposite** = gegenüber (ohne of)',
         steps: [
          {title: 'Geradeaus, links, rechts', rule: 'directions: turn left / turn right / go straight on', need: 3,
           discover: {text: 'Ein Tourist fragt nach dem Weg. Schau dir die Pfeile an:', show: ['⬆️ Go straight on.', '⬅️ Turn left.', '➡️ Turn right.'],
                      q: 'Was bedeutet wohl „Turn left“?', right: 'Biege links ab.', wrong: ['Biege rechts ab.', 'Geh geradeaus.', 'Bleib stehen.'],
                      why: 'turn = abbiegen, left = links. Der Pfeil ⬅️ hat es dir schon verraten.'},
           explain: 'Mit diesen drei Sätzen beschreibst du einen Weg:\n\n- **Go straight on.** = Geh geradeaus. ⬆️\n- **Turn left.** = Biege links ab. ⬅️\n- **Turn right.** = Biege rechts ab. ➡️\n\nMerktrick: **l**inks = **l**eft, **r**echts = **r**ight – beide Wörter beginnen mit demselben Buchstaben.',
           items: [
             {q: '⬅️ Welcher Satz passt zum Pfeil?', right: 'Turn left.', wrong: ['Turn right.', 'Go straight on.'], fix: {'Turn right.': 'right heißt rechts. Der Pfeil zeigt nach links → left.', 'Go straight on.': 'Go straight on heißt geradeaus ⬆️. Der Pfeil zeigt nach links.'}},
             {q: 'Du gehst vom ⭐ die Straße hinauf bis zur großen Kreuzung. Du willst zum Bahnhof 🚉. Was musst du an der Kreuzung tun?', mark: 'L', right: 'Turn left.', wrong: ['Turn right.', 'Go straight on.'],
              fix: {'Turn right.': 'Schau auf die Karte: Der Bahnhof liegt links von der Kreuzung. Du gehst nach oben – links ist die Seite deiner linken Hand.', 'Go straight on.': 'Geradeaus geht es an der Kreuzung nicht weiter. Der Bahnhof liegt links.'}},
             {q: 'Schreib auf Englisch: Biege rechts ab.', ans: ['Turn right.'], fix: {'turn left': 'left heißt links. Rechts heißt right.', 'go right': 'Fast! Beim Abbiegen sagt man turn: Turn …'}, hint: 'abbiegen = turn, rechts = right.'},
             {q: 'Du stehst beim ⭐ und willst zum Kino 🎬. Was sagst du an der Kreuzung?', mark: 'N', right: 'Turn right.', wrong: ['Turn left.', 'Go straight on.'], fix: {'Turn left.': 'Das Kino liegt rechts von der Kreuzung.', 'Go straight on.': 'Geradeaus geht es an der Kreuzung nicht weiter. Das Kino liegt rechts.'}},
             {q: 'Schreib auf Englisch: Geh geradeaus.', ans: ['Go straight on.', 'Go straight ahead.'], fix: {'go straight': 'Fast! Am Ende fehlt noch ein kleines Wort.', 'go on straight': 'Die Reihenfolge stimmt noch nicht: Go straight …'}, hint: 'gehen = go, geradeaus = straight on.'},
             {q: '➡️ Welcher Satz passt zum Pfeil?', right: 'Turn right.', wrong: ['Turn left.', 'Go straight on.'], fix: {'Turn left.': 'left heißt links. Der Pfeil zeigt nach rechts → right.', 'Go straight on.': 'Go straight on heißt geradeaus ⬆️. Der Pfeil zeigt nach rechts.'}}
           ],
           why: [{q: 'Woran erkennst du auf der Karte, wo links ist?', right: 'Ich schaue in die Richtung, in die ich gehe.', wrong: ['Links ist auf der Karte immer der linke Rand.', 'Links ist dort, wo der Bahnhof ist.'],
                  why: 'Links und rechts hängen davon ab, wohin DU schaust. Gehst du nach oben, ist links die linke Seite der Karte. Gehst du nach unten, ist es genau umgekehrt.'}],
           remember: 'turn left = links abbiegen · turn right = rechts abbiegen · go straight on = geradeaus gehen.',
           can: 'Du kannst sagen, wo jemand abbiegen soll.'},

          {title: 'Wo ist es?', rule: 'directions: on the left / on the right / next to / opposite', need: 3,
           discover: {mark: 'B', text: 'Du gehst vom ⭐ die Straße hinauf. Ein Kind sagt: *„The bank is **on the left**. The school is **on the right**.“*',
                      q: 'Was heißt wohl „on the right“?', right: 'auf der rechten Seite', wrong: ['auf der linken Seite', 'geradeaus', 'gegenüber'],
                      why: 'right = rechts. Die Schule 🏫 liegt auf der Seite deiner rechten Hand, wenn du hinaufgehst.'},
           explain: 'So sagst du, **wo** etwas ist:\n\n- **It’s on the left.** = Es ist auf der linken Seite.\n- **It’s on the right.** = Es ist auf der rechten Seite.\n- **It’s next to the bank.** = Es ist neben der Bank.\n- **It’s opposite the school.** = Es ist gegenüber der Schule.\n\nAchtung: Nach **opposite** steht kein „of“.',
           items: [
             {q: 'Du gehst vom ⭐ hinauf. Wo ist die Post 📮?', mark: 'E', right: 'It’s on the left.', wrong: ['It’s on the right.', 'It’s opposite the station.'],
              fix: {'It’s on the right.': 'Du gehst nach oben. Die Post liegt auf der Seite deiner linken Hand → on the left.', 'It’s opposite the station.': 'Der Bahnhof ist ganz oben, weit weg von der Post. Die Post ist einfach auf der linken Seite.'}},
             {q: 'Schreib auf Englisch: Das Café ist neben der Bank.', mark: 'C', ans: ['The café is next to the bank.', 'The cafe is next to the bank.', 'It’s next to the bank.', 'It is next to the bank.'],
              fix: {'the café is near the bank': 'near heißt „in der Nähe“. Direkt daneben heißt next to.', 'the cafe is near the bank': 'near heißt „in der Nähe“. Direkt daneben heißt next to.', 'the café is next the bank': 'Es fehlt ein kleines Wort: next …', 'the cafe is next the bank': 'Es fehlt ein kleines Wort: next …'}, hint: 'neben = next to.'},
             {q: 'Was ist gegenüber der Bank 🏦?', mark: 'A', right: 'the school', wrong: ['the café', 'the post office'],
              fix: {'the café': 'Das Café ist neben der Bank (next to). Gegenüber heißt: auf der anderen Straßenseite.', 'the post office': 'Die Post ist auf derselben Straßenseite wie die Bank. Gegenüber heißt: auf der anderen Straßenseite.'}},
             {q: 'Welcher Satz ist richtig?', mark: 'F', right: 'The hospital is opposite the post office.', wrong: ['The hospital is opposite of the post office.', 'The hospital is next to the post office.'],
              fix: {'The hospital is opposite of the post office.': 'Nach opposite steht kein „of“: opposite the …', 'The hospital is next to the post office.': 'Krankenhaus und Post liegen auf verschiedenen Straßenseiten → opposite.'}},
             {q: 'Schreib auf Englisch: Der Supermarkt ist auf der rechten Seite.', mark: 'D', ans: ['The supermarket is on the right.', 'It’s on the right.', 'It is on the right.'],
              fix: {'the supermarket is on the right side': 'Fast! Man sagt kürzer: on the right.', 'the supermarket is right': 'Es fehlen zwei kleine Wörter vor right.', 'the supermarket is on the left': 'Schau auf die Karte: Der Supermarkt liegt auf der Seite deiner rechten Hand.'}, hint: 'auf der rechten Seite = on the right.'},
             {q: 'Du gehst hinauf. Was kommt auf der rechten Seite gleich nach dem Krankenhaus 🏥?', map: true, right: 'the supermarket', wrong: ['the café', 'the post office'],
              fix: {'the café': 'Das Café ist auf der linken Seite.', 'the post office': 'Die Post ist auf der linken Seite, gegenüber vom Krankenhaus.'}}
           ],
           why: [{q: 'Warum heißt es „opposite the school“ und nicht „opposite of the school“?', right: 'Weil nach opposite kein „of“ steht.', wrong: ['Weil „of“ nur bei Personen verwendet wird.', 'Weil man „of“ im Englischen immer weglassen kann.'],
                  why: 'opposite = gegenüber. Danach kommt direkt der Ort: opposite the school.'},
                 {q: 'Du drehst dich um und gehst wieder hinunter. Auf welcher Seite ist jetzt die Bank 🏦?', right: 'auf der rechten Seite', wrong: ['auf der linken Seite', 'gegenüber'],
                  why: 'Wenn du dich umdrehst, tauschen links und rechts. Hinauf war die Bank links – hinunter ist sie rechts.'}],
           remember: 'on the left / on the right · next to = neben · opposite = gegenüber (ohne of).',
           can: 'Du kannst sagen, wo etwas ist.'},

          {title: 'Eine ganze Wegbeschreibung', rule: 'directions: Wegbeschreibung', need: 2,
           explain: 'Jetzt setzt du alles zusammen. Eine Wegbeschreibung hat meist drei Teile:\n\n1. **Go straight on.**\n2. **Turn left.** oder **Turn right.**\n3. **It’s on the left.** oder **It’s on the right.**\n\nManchmal reichen zwei Teile – zum Beispiel vom ⭐ zur Schule 🏫: *Go straight on. It’s on the right.*',
           items: [
             {q: 'Ein Tourist fragt: „Where is the park?“ 🌳 Welche Antwort stimmt?', mark: 'K', right: 'Go straight on. Turn left. It’s on the right.', wrong: ['Go straight on. Turn right. It’s on the left.', 'Go straight on. Turn left. It’s on the left.'],
              fix: {'Go straight on. Turn right. It’s on the left.': 'Der Park liegt links von der Kreuzung → Turn left.', 'Go straight on. Turn left. It’s on the left.': 'Fast! Nach dem Abbiegen gehst du nach links. Der Park liegt dann auf der Seite deiner rechten Hand → on the right.'}},
             {q: 'Ergänze den letzten Satz der Wegbeschreibung zum Kino 🎬: „Go straight on. Turn right. …“', mark: 'N', ans: ['It’s on the left.', 'It is on the left.', 'The cinema is on the left.'],
              tips: [{re: "on the right", hint: 'Nach dem Rechtsabbiegen gehst du nach rechts. Das Kino liegt dann auf der Seite deiner linken Hand.'}], hint: 'Stell dir vor, du bist rechts abgebogen. Auf welcher Seite liegt das Kino jetzt?'},
             {q: 'Where is the station? 🚉 Welche Antwort stimmt?', mark: 'L', right: 'Go straight on. Turn left. It’s on the right.', wrong: ['Turn left. Go straight on. It’s on the right.', 'Go straight on. Turn right. It’s on the right.'],
              fix: {'Turn left. Go straight on. It’s on the right.': 'Die Reihenfolge stimmt nicht: Zuerst gehst du geradeaus bis zur Kreuzung, dann biegst du ab.', 'Go straight on. Turn right. It’s on the right.': 'Der Bahnhof liegt links von der Kreuzung → Turn left.'}},
             {q: 'Schreib die ganze Wegbeschreibung vom ⭐ zum Museum 🏛️ – drei kurze Sätze.', mark: 'M', ans: ['Go straight on. Turn right. It’s on the left.'],
              accept: ["^go straight (on|ahead)[.,]? (and )?(then )?turn right[.,]? (it's|it is|the museum is) on the left$"],
              tips: [{re: "turn left", hint: 'Das Museum liegt rechts von der Kreuzung → Turn right.'}, {re: "on the right$", hint: 'Nach dem Rechtsabbiegen liegt das Museum auf der Seite deiner linken Hand.'}, {re: "^turn", hint: 'Zuerst gehst du geradeaus bis zur Kreuzung.'}],
              hint: 'Drei Teile: Go straight on. Turn … It’s on the …'}
           ],
           why: [{q: 'Nach „Turn right“ kann ein Ort trotzdem „on the left“ sein. Warum?', right: 'Weil links und rechts davon abhängen, wohin ich nach dem Abbiegen schaue.', wrong: ['Weil man nach „Turn right“ immer „on the left“ sagt.', 'Weil man auf der Karte von oben schaut.'],
                  why: 'Entscheidend ist, wohin du nach dem Abbiegen schaust. Was dann auf der Seite deiner linken Hand liegt, ist on the left.'}],
           remember: 'Go straight on. → Turn left / right. → It’s on the left / right.',
           can: 'Du kannst einen ganzen Weg beschreiben.'}
         ]}
      ]
    },
    {
      title: 'Alle neuen Aufgabentypen',
      control: {words: 3},
      tasks: [
        {t: 'intro', title: 'Neue Aufgabentypen – von leicht bis schwer', text: 'Diese Beispiel-HÜ zeigt alle neuen Aufgabentypen der Reihe nach: zuerst leichte, dann mittlere, am Ende schwere.\n\n- Bei Schreibaufgaben mit Sätzen gibt es jetzt eine **Hilfe-Treppe**: 1. Fehler → Hinweis · 2. Fehler → Satzgerüst · 3. Fehler → Bausteine.\n- Probier ruhig absichtlich falsche Antworten aus, um die Hilfen zu sehen.'},

        // ---------- leicht ----------
        {t: 'odd', items: ['witch', 'ghost', 'vampire', 'sweets'], odd: 'sweets', why: 'witch, ghost und vampire sind Halloween-Figuren – sweets sind Süßigkeiten.', w: ['sweets']},
        {t: 'letters', word: 'graveyard', de: 'Friedhof', w: ['graveyard']},
        {t: 'letters', word: 'pumpkin', de: 'Kürbis', w: ['pumpkin']},

        // ---------- mittel ----------
        {t: 'sort', q: 'Guter oder schlechter Rat für Halloween?', groups: ['guter Rat 👍', 'schlechter Rat 👎'],
         items: [['You should stay together.', 0], ['You should be polite.', 0], ['You shouldn’t go into a stranger’s house.', 0],
                 ['You should eat all your sweets at once.', 1], ['You shouldn’t say “Thank you”.', 1], ['You should scare little children.', 1]],
         why: 'Ein guter Rat hilft – ein schlechter Rat bringt Ärger.'},
        {t: 'cloze', rule: 'should / shouldn’t + Grundform', title: 'Lückentext: Am Telefon',
         text: 'Mia: Hi Leo! Are you coming to the party tonight?\nLeo: Yes! But I don’t have a costume. What [should|shoulds|should to] I do?\nMia: You [should make|should to make|should makes] one. You can dress as a ghost.\nLeo: Good idea! And what about sweets?\nMia: You [shouldn’t bring|shouldn’t to bring|shouldn’t brings] any. My dad is making a big cake.'},
        {t: 'dialog', lines: ['A: Trick or treat!', 'B: Oh, hello! What great costumes!', 'A: Thank you! Can we have some sweets, please?', 'B: Of course. Here you are.', 'A: Thank you very much! Happy Halloween!']},
        {t: 'listen', say: 'costume', de: 'Kostüm', w: ['costume']},
        {t: 'listen', rule: 'should / shouldn’t + Grundform', say: 'You should stay together.', de: 'Ihr solltet zusammenbleiben.'},

        // ---------- schwer ----------
        {t: 'transform', rule: 'should / shouldn’t + Grundform', q: 'Mach den Satz verneinend (shouldn’t).', from: 'You should go into the old house.', ans: ["You shouldn't go into the old house."]},
        {t: 'transform', rule: 'should / shouldn’t + Grundform', q: 'Mach aus dem Satz eine Frage.', from: 'We should knock on the door.', ans: ['Should we knock on the door?', 'Should we knock at the door?']},
        {t: 'correct', rule: 'should / shouldn’t + Grundform', sentence: 'She should goes to the party with her friends.', n: 1, mark: ['goes'], ans: ['She should go to the party with her friends.']},
        {t: 'correct', rule: 'should / shouldn’t + Grundform', sentence: 'You shouldn’t eats so many sweet.', n: 2, mark: ['eats', 'sweet'], ans: ["You shouldn't eat so many sweets."], w: ['sweets']},
        {t: 'cloze', title: 'Lückentext zum Schreiben',
         text: 'At Halloween, children wear [[costumes]]. They knock on doors and shout “Trick or [[treat]]!” You [[should]] say “Thank you”, and you [[shouldn’t|should not]] eat all your sweets at once.', w: ['costume']},
        {t: 'sent', rule: 'should / shouldn’t + Grundform', q: 'Übersetze ins Englische: Du solltest nicht allein auf den Friedhof gehen.', ans: ["You shouldn't go to the graveyard alone.", "You shouldn't go alone to the graveyard."], w: ['graveyard']},
        {t: 'open',
         q: 'Dein Freund geht zum ersten Mal Süßes-oder-Saures sammeln. Schreibe ZWEI Tipps: einen mit should und einen mit shouldn’t.',
         model: "You should stay with your friends. You shouldn't eat all the sweets at once.",
         rules: [{type: 'sentences', min: 2, hint: 'Schreibe zwei Sätze und beende jeden Satz mit einem Punkt.'},
                 {type: 'eachSentence', re: "\\bshould", hint: 'Jeder deiner Sätze soll should oder shouldn’t enthalten.'},
                 {type: 'someSentence', re: "\\bshould\\b", hint: 'Ein Satz braucht should – ein Rat, was man tun soll.'},
                 {type: 'someSentence', re: "\\bshouldn't\\b", hint: 'Ein Satz braucht shouldn’t – wovon du abrätst.'},
                 {type: 'wordsPerSentence', min: 4, hint: 'Schreibe ganze Sätze mit mindestens vier Wörtern.'}]}
      ]
    }
  ],

  extras: [
    {t: 'odd', items: ['pumpkin', 'ghost', 'stairs', 'witch'], odd: 'stairs', why: 'stairs (Treppe) hat nichts mit Halloween zu tun.', w: ['stairs']},
    {t: 'letters', word: 'polite', de: 'höflich', w: ['polite']},
    {t: 'letters', word: 'vampire', de: 'Vampir', w: ['vampire']},
    {t: 'gap', q: 'Mia walks up the ___ to her room.', first: true, ans: ['stairs'], w: ['stairs']},
    {t: 'mc', rule: 'should / shouldn’t + Grundform', topic: 'grammar', q: 'Which sentence is correct?', right: 'You shouldn’t scare your sister.', wrong: ['You shouldn’t to scare your sister.', 'You shouldn’t scares your sister.', 'You shouldn’t scaring your sister.'], why: 'Nach shouldn’t steht die Grundform: scare.'},
    {t: 'transform', rule: 'should / shouldn’t + Grundform', q: 'Mach den Satz bejahend (should).', from: "You shouldn't wear a costume.", ans: ['You should wear a costume.']},
    {t: 'transform', rule: 'should / shouldn’t + Grundform', q: 'Mach den Satz verneinend (shouldn’t).', from: 'We should watch the scary film.', ans: ["We shouldn't watch the scary film."]},
    {t: 'correct', rule: 'should / shouldn’t + Grundform', sentence: 'He should to be polite.', n: 1, mark: ['to'], ans: ['He should be polite.'], w: ['polite']},
    {t: 'cloze', rule: 'should / shouldn’t + Grundform', text: 'It’s dark outside. You [shouldn’t go|shouldn’t to go|shouldn’t goes] out alone. You [should take|should taking|should takes] a torch.'},
    {t: 'sent', rule: 'should / shouldn’t + Grundform', q: 'Übersetze ins Englische: Wir sollten höflich sein.', ans: ['We should be polite.'], w: ['polite']},
    {t: 'order', rule: 'should / shouldn’t + Grundform', tiles: ['You', 'shouldn’t', 'scare', 'the cat']}
  ]
});
