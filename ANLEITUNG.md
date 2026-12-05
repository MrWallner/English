# Englisch-Lerntrainer – Anleitung

## Teil 1: Einmal einrichten (ca. 15 Minuten)

Der Lerntrainer besteht aus:

- `index.html` – das Programm (wird nie mehr verändert, außer der Unit-Liste ganz oben)
- `units/` – ein Ordner mit einer Datei pro Unit, z. B. `units/more2_unit3_halloween.js`

**Online stellen mit GitHub Pages (kostenlos):**

1. Auf github.com ein kostenloses Konto anlegen.
2. Oben rechts **+ → New repository**, Name z. B. `englisch`, **Public**, „Create repository“.
3. **Add file → Upload files**: `index.html` und den Ordner `units` hineinziehen → „Commit changes“.
4. **Settings → Pages** → bei „Branch“ `main` und `/ (root)` wählen → Save.
5. Nach 1–2 Minuten erscheint dort deine Adresse, z. B. `https://deinname.github.io/englisch/`.

**Deine Lehrerseite:** dieselbe Adresse mit `?lehrer=1` am Ende öffnen. Sie ist in Schritte gegliedert (ab Version 10.9):
- **① Schularbeiten:** Jede Schularbeit ist ein Eintrag: **Nummer** (1., 2., …), **welche Units dazugehören** (Häkchen) und das **Datum für jede Klasse** (2B und 2D in eigenen, farbigen Feldern). Darunter steht, bis wann die Kinder nacharbeiten können (1 Tag vor der Schularbeit, 20:00). Fehlt etwas oder ist eine Unit bei zwei Schularbeiten angehakt, steht dort ⚠. **Ab 10.12 kommen die Schularbeiten in die Datei `schularbeiten.js` auf GitHub** – siehe „So trägst du eine Schularbeit ein“ gleich unten.
- **② Links verschicken:** oben zwei Reiter **2B** (blau) und **2D** (grün). Jede Klasse hat **eigene Fristen und eigene Links**; jeder Link ist mit der Klasse beschriftet („📋 2B-Link kopieren“, nach dem Kopieren „✓ Kopiert: 2B · HÜ 8“). Frist wählen → Link kopieren → in die edhu-Aufgabe **dieser** Klasse stellen. Unter jeder Frist warnt die Seite, wenn sie in der Vergangenheit liegt, früher als die vorige HÜ ist oder nach dem Ende fürs Nacharbeiten.
- **③ Übersicht:** alle Termine beider Klassen nebeneinander – Schularbeit, jede HÜ, Vokabeln. Rot = bitte prüfen. Ein Blick hier, bevor du Links verschickst.
- Die Seite merkt sich die Fristen in diesem Browser (auf einem anderen Computer neu wählen). Die Schularbeiten kommen aus der Datei `schularbeiten.js` und sind deshalb auf jedem Computer da. Die Klassen stehen in `index.html` unter `CONFIG.classes`.
- **Klasse im Link:** Ein Link für die 2B hat bei den Kindern „2B“ schon eingetragen und zeigt „Klasse 2B“. Tippt ein Kind eine andere Klasse ein, kommt: „Dieser Link ist für die Klasse 2B … frag Herrn Wallner nach dem richtigen Link.“ So fällt ein vertauschter Link sofort auf. Wer mit dieser HÜ auf dem Gerät schon begonnen hat, kommt aber immer an seinen eigenen Stand. Nur Links von der Lehrerseite funktionieren – wer Frist, Klasse oder Termin in der Adresse ändert, macht den Link ungültig. Alte Links ohne Klasse funktionieren weiter.
- ob alle Units fehlerfrei sind, und (ab 10.10) ob die **Beispielsätze nur bekannte Wörter** enthalten: Die Seite listet Wörter, die weder im eingebauten Grundwortschatz noch in dieser oder einer früheren Unit stehen („💡 … kennen die Kinder vielleicht noch nicht: wallet (police station) …“). Das ist ein Hinweis, kein Fehler.
- die **Vorschau** jeder HÜ (ohne Zeitvorgabe, nichts wird gespeichert),
- die Kontrolle von **Prüfzeichen**.

**So trägst du eine Schularbeit ein (Schritt für Schritt):**
1. Lehrerseite öffnen (`?lehrer=1`), oben **① Schularbeiten**.
2. Nummer wählen (z. B. **2**), die Units anhaken, die zur Schularbeit kommen, und bei **2B** und **2D** das Datum eintragen.
3. Kontrollieren: Unter jedem Datum steht „Nacharbeiten bis …“, unten „✓ Alles eingetragen“.
4. Oben erscheint ein oranger Kasten „⚠ Noch nicht auf GitHub“. Tippe dort auf **📥 Datei für GitHub herunterladen**. Dein Browser speichert die Datei `schularbeiten.js` (meist im Ordner „Downloads“).
5. github.com → Repository **English** → **Add file → Upload files** → `schularbeiten.js` hineinziehen → **Commit changes**. Die Datei gehört in den **Hauptordner**, also dorthin, wo auch `index.html` liegt – **nicht** in `units`. Heißt die Datei „schularbeiten (1).js“, vorher in `schularbeiten.js` umbenennen. Gibt es sie schon, wird sie ersetzt.
6. Nach ein paar Minuten die Lehrerseite neu laden (Strg+F5). Statt des orangen Kastens steht jetzt grün **„✓ Diese Schularbeiten sind auf GitHub“**. Ab jetzt gelten die Termine für alle Kinder – auch mit alten Links.
7. Wird eine Schularbeit verschoben oder kommt eine neue dazu: auf der Lehrerseite ändern, Schritte 4–6 wiederholen.

Fehlt die Datei, funktioniert alles weiter; dann gilt nur der Termin, der in einem Link steht. Änderungen, die du noch nicht hochgeladen hast, merkt sich die Seite in diesem Browser; mit „Änderungen verwerfen“ holst du den Stand von GitHub zurück.

Die Adresse ohne Zusatz zeigt den Kindern nur den Hinweis, den Link der Lehrkraft zu verwenden.

**Nachfrist für einzelne Kinder (z. B. krank):** Auf der Lehrerseite im Reiter seiner Klasse bei der HÜ ein späteres Datum wählen, Link kopieren und nur diesem Kind schicken. Das Kind macht genau dort weiter, wo es war. Auch eine HÜ, die wegen Fristende schon mit „Frist abgelaufen“ abgeschlossen wurde, öffnet sich mit dem neuen Link wieder (nicht aber eine, die das Kind selbst vorzeitig abgegeben oder fertig gemacht hat). Achtung umgekehrt: Ein Link mit einem schon vergangenen Datum schließt eine begonnene HÜ – der richtige Link öffnet sie wieder, der Fortschritt bleibt. Das Datum auf der Karte ist durch das Prüfzeichen geschützt, eine Abgabe mit Nachfrist erkennst du also am Datum.

**Hilfen für die Kinder:** 30 Minuten vor Fristende warnt die Uhrzeile („⚠ Abgabe endet um 20:00“), am Abgabetag auch die Startseite. Name und Klasse der letzten Eingabe sind vorausgefüllt. Wer auf dem Gerät schon begonnen hat, kann auf der Startseite auf seinen Namen tippen („Schon begonnen auf diesem Gerät“). Abgekürzte Vor- oder Nachnamen („Hans Z.“, „H. Zimmermann“) werden abgelehnt. Tippt ein Kind einen Namen, der einem gespeicherten ähnelt (andere Reihenfolge, Tippfehler, Spitzname), fragt das Programm „Bist du …?“ – so beginnt niemand wegen eines anders geschriebenen Namens von vorn. Beim Lesen eines Textes pausiert die Uhr erst nach 4 Minuten ohne Berührung (sonst nach 90 Sekunden, bei Schreibaufgaben nach 2,5 Minuten). Vorgelesen wird nur mit einer englischen Stimme; hat ein Gerät keine, werden Höraufgaben weggelassen. Auf der Ergebniskarte fehlt der Kopf der Seite, damit sie auch auf kleinen Handys ganz auf einen Screenshot passt.

**Aufhören:** Die Kinder können das Fenster jederzeit schließen – das Programm speichert nach jeder Antwort und alle paar Sekunden. Verloren geht höchstens eine halb getippte Antwort. Ab 10.20 ist das auch mit mehreren offenen Tabs sicher (vorher konnte ein älterer Tab den neueren Fortschritt überschreiben).

**Pausieren und sichern (ab 10.15):** Mit **⏸ Pause & sichern** speichern die Kinder ihren Stand, die Uhr bleibt stehen. Der Pause-Bildschirm ist grau gestreift und sagt deutlich „noch NICHT abgegeben“ – lädt ein Kind trotzdem davon ein Foto hoch, siehst du sofort, dass es keine Abgabe ist (und den aktuellen Stand). Später öffnen sie denselben Link und machen genau dort weiter.

Beim Pausieren lädt der Browser zusätzlich automatisch ein **Sicherungsbild** herunter (`Sicherung_HUE8_Name_Datum_Uhrzeit.png`, am Handy über „Bild sichern“). Es ist blau, trägt groß „SICHERUNG – keine Abgabe!“ und zeigt Name, Klasse, HÜ, Stand und einen **Code** aus 17–21 Zeichen in Vierergruppen (nur Großbuchstaben und Ziffern, ohne O/0, I/1/L, S/5, B/8). Der Code steckt auch unsichtbar im Bild. Der Pause-Bildschirm zeigt denselben Code.

Ist der Fortschritt weg oder will ein Kind auf einem anderen Gerät weitermachen: Link öffnen → Name und Klasse **genau wie auf dem Bild** eingeben → **„🔄 Fortschritt verloren? Sicherung laden“** → Sicherungsbild auswählen (am selben Gerät, Ordner „Downloads“) oder Code abtippen (Groß-/Kleinschreibung, Leerzeichen und Bindestriche egal). Danach auf die HÜ tippen.
- Wiederhergestellt wird **auf ganze Aufgaben genau**: erledigte Aufgaben, Lernzeit, Treffer beim 1. Versuch, Schwächen, Nacharbeiten-Stand und LRS. Eine halb fertige Aufgabe beginnt von vorn, die Lernkontrolle wird neu gemacht. Vokabeln: jedes Wort auf seiner Stufe; „an einem weiteren Tag gewusst“ geht frühestens am Tag nach der Sicherung.
- Der Code gilt **nur für Name + Klasse und nur für diese HÜ**. Eine Prüfsumme erkennt Tippfehler und vertauschte Zeichen. Ein Code von einer anderen HÜ bekommt den Hinweis, welchen Link das Kind öffnen soll.
- Ist auf dem Gerät schon ein gleicher oder weiterer Stand, wird nichts ersetzt. Bei einem kleineren Stand fragt das Programm vorher.
- Gesichert wird nur beim Drücken des Knopfs. Wer das Fenster einfach schließt, hat keine neue Sicherung.
- Ändert die Lehrkraft die Aufgaben einer HÜ (Reihenfolge, Anzahl), passen alte Sicherungen nicht mehr; das Kind bekommt dann einen Hinweis.

Achtung: Auf iPad/iPhone (Safari) kann ein Stand verloren gehen, wenn die Seite länger als 7 Tage nicht geöffnet wurde. Bei längeren Fristen den Kindern sagen, dass sie den Link mindestens einmal pro Woche öffnen sollen – oder die Sicherung nutzen.

**Meine Übersicht (ab 10.17):** Auf der Lehrerseite steht in jedem Klassen-Reiter (②) ganz oben pro Schularbeit ein Link „📊 Meine Übersicht – 2. Schularbeit“ mit Knopf „📋 2B-Übersicht kopieren“. Den stellst du einmal in edhu. Die Kinder sehen damit alle Hausübungen und Vokabeltrainings der Units dieser Schularbeit als Kacheln (Laptop-Format):
- ein farbiger Block pro Unit, die Vokabeln immer rechts in einer eigenen Kachel;
- pro Kachel die **Wertung** (wie auf der Ergebniskarte, beim Nacharbeiten die halbe Wertung; „–“ = noch nicht begonnen), Status oder Frist (orange, wenn die Frist in weniger als 2 Tagen endet oder nachgearbeitet werden kann) und die Sterne „Fit für die Schularbeit“;
- oben „▶ Als Nächstes“ (die offene Aufgabe mit der nächsten Frist) und die Summe der Sterne;
- Klick auf eine Kachel öffnet die Aufgabe, wenn das Kind ihren Link auf diesem Gerät schon einmal geöffnet hat; sonst kommt „Öffne den Link in edhu“;
- unten „💾 Alles sichern“ (ein Sicherungsbild mit den Codes aller nicht abgegebenen Hausübungen und Vokabeltrainings) und „🔄 Sicherung laden“.
- **„🎯 Fit-Training für die Schularbeit“ (ab 10.18):** unter den Units. Gesperrt (🔒 „Zuerst Prozente holen – bei HÜ 8 geht noch etwas“), solange eine HÜ der Schularbeit noch Prozente bringen kann. Sammelt aus allen Hausübungen dieser Schularbeit die Wörter und Regeln, die noch unsicher sind, und übt sie gemischt – wie das Fit-Training einer HÜ (beherrscht = zweimal ohne Hilfe richtig). Die Liste zeigt, aus welcher HÜ jeder Punkt kommt. Wertungen ändern sich nicht („Bringt Sterne, keine Prozente. Nichts abgeben.“); was beherrscht ist, zählt auch im Fit-Training der jeweiligen HÜ und bringt dort Sterne. Ist alles andere erledigt, schlägt „Als Nächstes“ dieses Üben vor. Vokabeln übt man weiter im Vokabeltraining.
Der Link enthält die Fristen der Klasse, die du unten eingetragen hast – nach einer Änderung neu kopieren. Die Übersicht zeigt nur, was auf dem Gerät des Kindes gespeichert ist, und ist **keine Abgabe**.

**Was die Kinder am Ende abgeben:** eine Ergebniskarte (Screenshot) mit einem dieser Köpfe:
- **✓ Hausübung erledigt** – 100 %, mit Lernstand aus der Lernkontrolle
- **⏹ Vorzeitig beendet** – das Kind hat über „Vorzeitig abgeben“ selbst abgeschlossen; die Karte zeigt den erreichten Prozentwert. **Ab 10.9:** Solange die Frist läuft, kann es unter der Karte „▶ Weitermachen“ tippen (mit Rückfrage) und genau dort weiterarbeiten – es zählt voll. Am Ende gibt es eine neue Karte; es zählt die neueste. Nach Fristende geht es nur noch über Nacharbeiten (zählt zur Hälfte).
- **⏰ Frist abgelaufen** – nicht fertig geworden; nach Fristende wird automatisch mit dem erreichten Prozentwert abgeschlossen

**Was die Karte bedeutet:**
- **HÜ-Wert (großer %-Wert)** = Fleiß: erledigte Aufgaben ÷ (geplante Übungen + Lernkontrolle). Wiederholungen nach Fehlern und Zusatzaufgaben zählen **nicht** mit – Fehler kosten also keine Prozente. Darunter steht „x von y Aufgaben erledigt“.
- **Lernstand** = Ergebnis der Lernkontrolle am Ende (ohne Hilfe, ein Versuch): 🟢 ab 80 %, 🟡 ab 50 %, sonst 🟠. Bei nicht fertigen HÜs: „keine Lernkontrolle“.
- **auf Anhieb richtig** = Anteil der Aufgaben, die beim ersten Versuch stimmten.
- **Noch üben / Regel üben** = Wörter und Grammatikregeln, die beim **letzten** Versuch noch falsch waren.
- **„nach 25 Min. verkürzt“** = Zeitdeckel: Nach 25 Minuten aktiver Arbeit geht es direkt zur Lernkontrolle, die restlichen Übungen zählen als erledigt.

**Während der Arbeit** sehen die Kinder überall denselben Wert („Stand 62 %“, „noch 9 Aufgaben bis 100 %“) – im Balken, in der Pause und auf dem Abgabe-Bildschirm. Wer „Vorzeitig abgeben“ tippt, sieht zuerst den Vergleich „Jetzt abgeben: 58 % · Fertig machen: 100 % (noch 9 Aufgaben, ca. 8 Min.)“. Während der Lernkontrolle gibt es keinen Abgabe-Knopf.

**Hilfe bei Schreibaufgaben (Sätze):** 1. Fehler → gezielter Hinweis · 2. Fehler → **Satzgerüst**, das beim Tippen sichtbar bleibt (z. B. „You ____ ____ ____.“) · 3. Fehler → **Bausteine**: Die Lösung wird Satz für Satz aus gemischten Wörtern gebaut, dazu 1–2 falsche Bausteine. Niemand muss sich eine Lösung merken, nachdenken muss man trotzdem. Mit Hilfe gelöste Aufgaben zählen nicht als „auf Anhieb richtig“ und kommen später noch einmal. **Unsinn-Eingaben zählen nicht als Versuch** – die Hilfen lassen sich nicht „durchklicken“.

**„Ich weiß es nicht“ (ab Version 10.4):** Bei jeder Schreibaufgabe (auch im Lerncoach und im Vokabeltraining, nicht in der Lernkontrolle) gibt es diesen Knopf. Wer ein Wort wirklich nicht kennt, bekommt sofort eine Hilfe, die weiterhilft: bei Wörtern zuerst die Anfangsbuchstaben, dann die Lösung zum Einprägen; bei Sätzen zuerst das Satzgerüst, dann die Bausteine; im Lerncoach zuerst einen Hinweis mit dem Anfang der Lösung, dann die Lösung mit Erklärung. Die Aufgabe zählt dann nicht als „auf Anhieb richtig“ und kommt später noch einmal. Zwischen zwei Hilfen müssen 4 Sekunden liegen (zuerst lesen). Die Meldung bei Unsinn-Eingaben weist auf den Knopf hin.

**LRS-Modus (ab Version 10.5, Silben ab 10.6):** Auf der Startseite gibt es das Häkchen **„Legasthenie / LRS“** (für alle sichtbar; die Kinder sollen es nur nach Absprache mit dir setzen). Im LRS-Modus:
- **Rechtschreibfehler zählen nicht.** Das Kind tippt weiter aus dem Gedächtnis; ein Wort, das dem richtigen ähnlich ist (je nach Länge 1–3 Buchstaben anders, Buchstabendreher zählen als 1), gilt als richtig. Das Programm zeigt freundlich die richtige Schreibweise („✏️ Richtig geschrieben: hospitl → hospital“). Ganz falsche Wörter oder ein anderes echtes Wort (male statt female, left statt right) bleiben falsch. Gilt in HÜs, Lerncoach, Lückentexten, Lernkontrolle und Vokabeltraining.
- **Silben-Bausteine (ab 10.6):** Bei Wörtern und kurzen Ausdrücken (bis 4 Wörter) tippt das Kind zuerst selbst. Liegt es daneben oder tippt es „Ich weiß es nicht“, legt es das Wort aus Silben (z. B. hos · pi · tal, dazu ein falscher Baustein wie „tel“; einsilbige Wörter als Anlaut + Reim: ch · urch; unregelmäßige Verben: die drei Formen + eine falsche Form wie „finded“). Ein Prüfversuch. **Auf Anhieb richtig gelegt zählt wie richtig geschrieben** (bringt Fortschritt, im Vokabeltraining „ohne Hilfe“, keine Wiederholung). Falsch gelegt → Lösung zum Abschreiben, die Aufgabe kommt wieder. Nicht in der Lernkontrolle. Sätze haben weiter die Wort-Bausteine.
- Silbentrennung macht das Programm selbst. Ausnahmen trägt man in der Unit-Datei ein: `syllables: {somewhere: 'some-where', politely: 'po-lite-ly'}`. Prüfen: Vorschau im LRS-Modus.
- **Buchstabensalat** wird durch eine Auswahlaufgabe zum selben Wort ersetzt.
- **Lesetexte** haben einen Knopf „🔊 Text vorlesen“ (und „Frage vorlesen“), wenn das Gerät eine englische Stimme hat.
- Auf der **Ergebniskarte** steht gut sichtbar „LRS-Modus · Rechtschreibung nicht gewertet“. Das ist durch das Prüfzeichen geschützt (beim Kontrollieren auf der Lehrerseite das Häkchen „LRS-Modus“ setzen).
- Wer eine HÜ oder das Vokabeltraining einmal im LRS-Modus begonnen hat, behält ihn dafür. Das Häkchen wird nicht vom letzten Kind am selben Gerät übernommen.
- Auf der Lehrerseite gibt es „Vorschau im LRS-Modus“.

**Vokabeltraining – Lernhilfen für alle (ab Version 10.10):** Die Regel für „sicher“ und für 100 % ist für alle gleich geblieben. Geändert hat sich nur, wie ein Kind nach einem Fehler weiterlernt – damit Kinder, die sich mit Wörtern schwertun, weniger lang und weniger frustriert üben:
- **Nach einem Fehler:** Bei „fast richtig“ (ein Buchstabe) oder einer typischen Falle gibt es noch einen Versuch. Sonst kommen **Silben-Bausteine** (hos · pi · tal + ein falscher Baustein). Richtig gelegt zählt **„mit Hilfe“** – das Wort kommt bald wieder und muss dann ohne Bausteine geschrieben werden. (Im LRS-Modus zählt es weiterhin wie richtig geschrieben.)
- **Klappt auch das nicht: ansehen – zudecken – schreiben – vergleichen.** Das Wort erscheint groß mit farbigen Silben, das Kind deckt es selbst zu und schreibt es aus dem Gedächtnis. Ist es noch falsch, stehen beide Schreibweisen untereinander (rot durchgestrichen = zu viel/falsch, orange = fehlt). Bis zu drei Runden, erst dann wird die Lösung zum Abschreiben gezeigt. Zählt „mit Hilfe“. „Ich weiß es nicht“ führt direkt zu den Silben, danach zu „ansehen – zudecken“.
- **Ein schon sicheres Wort vergessen** kostet nur einen der zwei Treffer (vorher beide).
- **Viele Fehler hintereinander:** Dann sind höchstens 3 Wörter gleichzeitig in Arbeit, und nach zwei Fehlern hintereinander kommt ein Wort, das das Kind schon kann (⭐ Erfolgserlebnis).
- **Pausen-Vorschlag:** Nach 10 Minuten am Stück (`CONFIG.vocabBreak`) kommt ein kurzer Bildschirm ohne Textwand: „🎉 10 Minuten geschafft!“, ein Balken, „23 von 56 Wörtern sicher +9 ⭐“ (+ = in dieser Runde dazugekommen) und ein kleines nächstes Ziel („Noch 5 bis zur Hälfte!“). Bewusst **keine Restzeit in Minuten** – eine Angabe wie „noch 115 Minuten“ würde gerade die langsamen Kinder entmutigen. Knöpfe „💪 Weiter“ und „✋ Schluss für heute“ (nächster Vorschlag nach weiteren 10 Minuten). Für 100 % braucht es wie bisher mindestens zwei verschiedene Tage.
- **Texte kurz:** Kinder lesen ungern lange Hinweise. Die neuen Bildschirme haben nur kurze Sätze („Merk dir das Wort.“, „🙈 Gemerkt – zudecken“, „Schau, was anders ist:“, „✓ Super – aus dem Gedächtnis!“).
- Modellrechnung mit dem echten Programm (Unit 5, 56 Wörter, bis „für heute alles sicher“): sehr sicheres Kind ca. 57 → 54 Min., mittleres ca. 78 → 65 Min., schwaches ca. 2 ¼ Std. → 1 ¾ Std., sehr schwaches ca. 4 → 2 ½ Std. (Annahmen über die Dauer einer Aufgabe; echte Werte zeigt die „Übungszeit“ auf den Karten). Größte Stellschrauben bleiben Übungszeit im Unterricht, die Länge der Frist und die Zahl der Wörter.

**Anzeige (ab 10.23):** Die Kinder sehen im Vokabeltraining und auf der Karte nur „38 von 40 Wörtern sicher“, nicht mehr die einzelnen Stufen (erkannt, im Satz, mit Hilfe, 1× ohne Hilfe). Die Stufen und ihre Wertung unten gelten unverändert.

**Vokabeltraining allgemein:** Wer die angezeigte Lösung nur abschreibt, steigt keine Stufe auf (das Wort kommt bald wieder). Unsinn zählt nicht als Versuch. Mit verteiltem Lernen (Unit 4) zählt ein Wort 80 %, wenn es an einem Tag sicher ist, und 100 %, wenn es an einem anderen Tag noch gewusst wird; die Karte zeigt, an wie vielen Tagen geübt wurde, und die Kinder dürfen mehrmals abgeben (es zählt die neueste Karte). Details siehe Teil 3, „verteiltes Lernen“. Der Hinweis zu schnellen Antworten/Unsinn erscheint erst, wenn es im Verhältnis zur Zahl der Aufgaben viele sind (ab 10 %, mindestens 6).

**Beispiel-Unit:** Auf der Lehrerseite gibt es „Beispiel · Neue Aufgabentypen“ mit allen Aufgabentypen zum Ausprobieren (nur Vorschau, keine Schüler-Links).

**🎯 Fit-Training (früher „Nachüben“, ab 10.19):** Unter der Ergebniskarte können die Kinder die Wörter und Regeln trainieren, die noch unsicher waren – bis sie „beherrscht“ sind (zweimal ohne Hilfe richtig). Überall steht dazu: **„Bringt Sterne, keine Prozente. Nichts abgeben.“** Die Karte und die Wertung ändern sich nicht. **Erst Prozente holen, dann trainieren:** Solange die HÜ noch Prozente bringen kann (Weitermachen vor der Frist, Nacharbeiten danach), ist das Training gesperrt – dort steht „🔒 Zuerst nacharbeiten – nur das bringt Prozent“ mit Knopf. So verwechseln die Kinder Training (Sterne) nicht mit Nacharbeiten (halbe Prozente, neue Karte über Teams).

**Nach Fristende – Nacharbeiten (ab Version 10.7):** Ist die Frist abgelaufen, sehen die Kinder ihre Ergebniskarte (mit „Frist abgelaufen“) und darunter den Knopf **„Jetzt nacharbeiten“**. Sie machen dort weiter, wo sie waren – der bisherige Fortschritt bleibt. Was nach Fristende dazukommt, **zählt zur Hälfte**: Wertung = Stand bei Fristende + (neuer Stand − Stand bei Fristende) ÷ 2. Beispiel: 73 % bei Fristende, danach 100 % → **Wertung 87 %**. Gilt für HÜs und Vokabeltraining; wer noch gar nicht begonnen hatte, startet mit 0 % bei Fristende.
- **Balken beim Nacharbeiten (ab 10.14):** Damit kein Kind übersieht, dass nur die Hälfte zählt, zeigt der Balken beim Nacharbeiten die **Wertung**, nicht den Arbeitsstand: voller Teil = bis Fristende, gestreifter Teil = nachgearbeitet (zählt halb), grauer Bereich mit 🔒 „geht nicht mehr“ ab dem Höchstwert. Darüber steht (ab 10.22 in Worten) **„Gelernt: fast alle Wörter“** bzw. bei HÜs „Geschafft: ein guter Teil“ – wie weit das Kind wirklich ist (Stufen: noch nichts · ein paar · ein guter Teil · ein Großteil · fast alle · alle) –, darunter „Wertung jetzt 33 %“ und „höchstens 61 % (noch +28 %)“, dazu das orange Schild „⏰ Nacharbeiten · zählt halb“. Zu sehen oben während der Aufgaben, vor dem Start, auf dem Pause-Bildschirm, im Abgabe-Fenster, in der HÜ-Liste und im Vokabeltraining. Seit 10.13 rechnet auch das Abgabe-Fenster („Fertig machen …“) mit der halben Wertung.
- Die neue Karte heißt „↻ Nachgearbeitet“ (bzw. „↻ Vokabeln nachgearbeitet“) und zeigt groß die Wertung, darunter „Bei Fristende X % · nach dem Nacharbeiten Y %“. Beide Werte sind durch das Prüfzeichen geschützt (Lehrerseite: Felder „bei Fristende“/„nach Nacharbeiten“ ausfüllen).
- Abgabe der nachgearbeiteten Karte: Screenshot **über Teams an Herrn Wallner** (Text in `CONFIG.lateSend`).
- **Schluss fürs Nacharbeiten: 1 Tag vor der Schularbeit, 20:00 Uhr.** Die Schularbeit trägst du auf der Lehrerseite unter **① Schularbeiten** ein und lädst die Datei `schularbeiten.js` hoch (siehe oben). Dann kennt jedes Gerät den Termin – bei neuen **und alten** Links. Welche Klasse ein Kind ist, nimmt das Programm aus seiner Eingabe.
  - Zusätzlich stehen Termin, Nummer und Units signiert in den neu kopierten Links (Reserve, falls die Datei fehlt). Gilt die Datei, hat sie Vorrang.
  - Die Kinder sehen „📅 2. Schularbeit Do., 17.12. – noch 14 Tage“ und „Nacharbeiten bis Mi., 16.12., 20:00 Uhr“.
  - Ohne bekannten Termin ist Nacharbeiten ohne Schlussdatum möglich; die Kinder sehen dann einfach kein Datum (nicht „ohne Schlussdatum“).
  - Wird die Schularbeit verschoben: Datum auf der Lehrerseite ändern und `schularbeiten.js` neu hochladen. Links musst du nicht neu verschicken.
  - Nach dem Schluss kann niemand mehr nacharbeiten; wer gerade dabei war, bekommt automatisch die Karte „↻ Nachgearbeitet“ mit dem erreichten Stand. Die Karte bleibt abrufbar.
- Gibst du einem Kind per neuem Link eine **Nachfrist**, zählt das wieder als pünktlich (keine Halbierung).

**„🎯 Fit für die Schularbeit“ (ab 10.7, neu gestaltet in 10.8):** Ein dunkelblaues Feld unter jeder Ergebniskarte – bewusst ganz anders als die Karte und **ohne Prozentzahl**, damit es niemand mit dem HÜ-Ergebnis verwechselt. Es zeigt **0 bis 3 Sterne** und eine Stufe: Am Anfang · Auf dem Weg · ⭐ Gut vorbereitet · ⭐⭐ Sehr gut vorbereitet · ⭐⭐⭐ Bestens vorbereitet, dazu einen Balken mit den drei Sternen, den Schularbeitstermin („noch 12 Tage“) und eine Abhak-Liste „So holst du dir alle 3 Sterne“ mit Knöpfen (z. B. „▶ Nacharbeiten“, „▶ Trainieren“, bei Vokabeln „▶ Üben“).
- Es bezieht sich nur auf den Stoff **dieser** HÜ (bzw. dieses Vokabeltrainings).
- Intern: zur Hälfte erledigte Aufgaben (Nachgearbeitetes zählt hier voll – es geht ums Können, nicht um die Note), zur Hälfte das Ergebnis der Lernkontrolle, das durch Fit-Training der unsicheren Wörter/Regeln steigt. Beim Vokabeltraining = Vokabelstand. Sterne ab 81, 91 und 100.
- Nur für die Kinder; die Ergebniskarte und das Prüfzeichen ändern sich dadurch nicht.

**Fortschritt bleibt erhalten:** Neue Versionen ändern nichts am gespeicherten Stand der Kinder (geprüft: Stand aus Version 10.6 → 10.14 und 10.14 → 10.15, begonnene HÜs, fertige Karten samt Prüfzeichen und Vokabeltraining unverändert). Alte Links ohne Schularbeitstermin bleiben gültig.

Hinweis: Die Frist wird mit der Uhr des Geräts geprüft. Datum und Uhrzeit auf der Karte sind durch das Prüfzeichen geschützt – eine verspätete Abgabe ist also sichtbar.

**Datenschutz:** Die Seite sendet nichts ins Internet. Fortschritt und Ergebnisse liegen nur im Browser des Kindes. Zu dir kommen sie ausschließlich als Screenshot über edhu.

---

## Teil 2: Eine neue Unit hinzufügen

1. **Fotografiere die Seiten der Unit**: Wortliste (Vocabulary), Grammatik-Kasten, wichtige Texte/Übungen.
2. Öffne einen neuen Chat mit Claude, lade **diese Anleitung**, **die Unit-4-Datei als Beispiel** und **die Fotos** hoch und schreibe:

   > Erstelle aus diesen Buchseiten eine neue Unit-Datei für meinen Englisch-Lerntrainer. Halte dich genau an das Format und die Qualitätsregeln in ANLEITUNG.md, Teil 3. Die Datei für Unit 4 (more2_unit4_animals.js) ist das Muster. Klasse: 2. Klasse Mittelschule, Buch: MORE! 2. Vier Hausübungen à ca. 15 Minuten, HÜ-Nummern ab hwStart: 8, Vokabeltraining mit spaced: [80, 100].

3. Die fertige Datei (z. B. `more2_unit5_food.js`) auf GitHub in den Ordner `units` hochladen.
4. In `index.html` ganz oben in der Liste `units:` eine Zeile ergänzen – **neueste Unit zuerst**:
   ```js
   units: [
     'units/more2_unit5_food.js',
     'units/more2_unit4_animals.js',
     'units/more2_unit3_halloween.js'
   ],
   ```
5. Lehrerseite (`?lehrer=1`) öffnen: Dort muss **✓ Datei in Ordnung** stehen. Dann jede HÜ einmal in der Vorschau durchklicken.

Steht dort ⚠, kopiere die Fehlermeldungen in den Chat und lass die Datei korrigieren.

---

## Teil 3: Format und Qualitätsregeln (für die KI, die die Unit erstellt)

### Grundgerüst

```js
registerUnit({
  id: 'more2-u4-food',            // eindeutig, nur a–z, 0–9, Bindestrich – NIE nachträglich ändern
  book: 'MORE! 2',
  title: 'Unit 4 – Food',
  normalize: [["\\bon your own\\b", "alone"]],   // optional: gleichwertige Formulierungen
  words: { … },
  errors: [ … ],
  readings: { … },
  scenes: { … },
  homeworks: [ {title, control, tasks:[…]}, … ],  // meist 4
  extras: [ … ]
});
```

Eingebaut (muss nicht angegeben werden): Groß-/Kleinschreibung, Satzzeichen am Ende, iPad-Apostroph (’) und Kurzformen wie *should not = shouldn't, do not = don't, cannot = can't* werden automatisch gleich behandelt.

### hwStart – HÜ-Nummern weiterzählen
`hwStart: 4` im Grundgerüst der Unit: Die HÜs dieser Unit heißen dann HÜ 4, HÜ 5, HÜ 6 … (überall: Startseite, Kopfzeile, Ergebniskarte, Lehrerseite). Ohne `hwStart` beginnt die Zählung bei 1. In der Unit-Datei selbst bleibt alles gleich (`minHw: 2` heißt weiterhin „ab der 2. HÜ dieser Unit“), und bereits verschickte Links funktionieren weiter.

### words – Wortschatz der Unit
```js
words: {
  costume: {en: 'costume', de: 'Kostüm'},
  sweets:  {en: 'sweets', de: 'Süßigkeiten', alt: ['candy']},   // alt = ebenfalls richtig
  wild:    {en: 'wild', de: 'wild', skipGen: true}             // skipGen: nicht automatisch abfragen (z. B. gleich auf Deutsch)
}
```
**Beispielsätze und Wortgruppen (wichtig für Wiederholungen, Zusatzrunde, Lernkontrolle und Fit-Training):**
```js
rhino:  {en: 'rhino', de: 'Nashorn', cat: 'animal', ex: ['The ___ is very heavy and has got a big horn on its nose.', 'A ___ is big, grey and strong. It can weigh more than two tons.']},
strong: {en: 'strong', de: 'stark', cat: 'adj', avoid: ['powerful', 'heavy'], ex: 'An elephant can lift a whole tree. It is very ___.'},
pigeon: {en: 'pigeon', de: 'Taube', cat: 'animal', ex: ['There are lots of grey ___ in the city park.', 'A ___ is a grey bird. …'], exAns: ['pigeons', 'pigeon']},
```
- `ex`: ein Satz oder (besser) **zwei Sätze** mit `___`. So sieht das Kind beim Wiederholen und in der Lernkontrolle einen neuen Satz statt desselben. Der Satz muss das Wort **eindeutig** machen. `exAns`, wenn in der Lücke eine andere Form steht (Mehrzahl, Großschreibung).
- `cat`: Wortgruppe (z. B. `animal`, `adj`, `noun`, `verb`, `other`). Auswahl-Wiederholungen nehmen die falschen Antworten **nur aus derselben Gruppe** – sonst erkennt man die Lösung an der Wortart. Ohne `cat` (oder mit weniger als 3 anderen Wörtern in der Gruppe) gibt es nur die Schreib-Variante.
- `avoid`: Wörter derselben Gruppe, die im Beispielsatz **auch passen würden** (strong/powerful, clever/smart) – sie werden nie als falsche Antwort angeboten.
- `noPl: true`: Wort hat keine sinnvolle Mehrzahl (luck).
- Ohne `ex` kann das Programm das Wort nur „nackt“ abfragen („Wie heißt das auf Englisch?“) – das soll nicht vorkommen.

Optional: `img` (Bild zum Wort) oder unit-weit `wordImg: 'units/bilder/u4-{id}.jpg'`; `noImg: true`, wenn es kein Bild gibt. Das Bild erscheint bei Schreib-Wiederholungen erst nach dem 1. Fehler als Hilfe.

Wörter, die in Aufgaben vorkommen, werden über `w: ['costume']` verknüpft. Das steuert Wiederholungen, Zusatzaufgaben und die Lernkontrolle. Abgefragt werden automatisch nur Wörter, die in dieser oder einer früheren HÜ schon vorkamen.

### errors – typische Fehler der Grammatik dieser Unit
Regulärer Ausdruck (auf die kleingeschriebene Antwort) + Hinweis auf Deutsch.
```js
errors: [
  {re: "\\bshould(n't)? to\\b", hint: 'Nach should / shouldn’t steht das Verb ohne „to“.'}
]
```

### readings – Lesetexte
```js
readings: {
  plan: {
    title: 'The Halloween Plan',
    text: `…`,                      // Absätze mit Leerzeile
    gloss: 'polite = höflich · sign = Schild',
    questions: [
      {q: 'Where does Mia look for her hat?', right: 'In her room …', wrong: ['…','…','…'], tip: 'Lies den ersten Absatz.'},
      {q: 'Leo thinks his costume is cute.', tf: false, tip: 'Leo findet sein Kostüm gruselig …'}
    ]
  }
}
```

### scenes – Bilder aus Emojis
`[Emoji, x in %, y in %, Größe, Ebene]`. Höhere Ebene = weiter vorne (für „in front of“).
```js
scenes: { house: {sky: 'linear-gradient(#1f2b52,#4f3f6e 75%)', ground: '#26372a', items: [['🏚️',50,44,30,1],['🎃',50,76,13,3]]} }
```

### Aufgabentypen
Jede Aufgabe hat `t` (Typ). Optional `topic` ('vocabulary' | 'grammar' | 'reading' | 'picture' | 'writing'), `w` (Wort-ids) und `rule` (Name der Grammatikregel, z. B. `rule: 'should / shouldn’t + Grundform'`).

**rule – Grammatikregeln:** Jede Grammatikaufgabe bekommt den Namen ihrer Regel, immer exakt gleich geschrieben. Damit:
- erscheint die Regel auf der Karte unter „Regel üben“, wenn der letzte Versuch dazu falsch war,
- kommt nach einem Fehler eine Wiederholung zu genau dieser Regel,
- können die Kinder die Regel nach der Abgabe nachüben.
**Regeln so fein wie die Erklär-Schritte:** Eine Regel ist ein Lernschritt, der an **einer** Stelle erklärt wird (z. B. „Komparativ: -er + than“, „Schreibweise: bigger, heavier“, „lange Adjektive: more / the most“, „good – better / bad – worse“). Keine Sammelregel wie „Steigerung“. Sonst holt eine Wiederholung nach einem Fehler bei „faster“ womöglich eine Aufgabe mit „more interesting“, das noch gar nicht erklärt wurde. Braucht eine Aufgabe mehrere Schritte, bekommt sie die Regel des **spätesten** Schritts (z. B. ein Lückentext mit bigger und better → good/bad-Regel).

Jede Regel braucht mindestens 4 Aufgaben vom Typ `gap`, `find`, `order` oder `sent` (in `extras` oder in den HÜs), damit das Fit-Training abwechslungsreich ist. Freie Schreibaufgaben (`open`, `pic` mit `multi`) bekommen keine `rule`.

| Typ | Felder | Hinweis |
|---|---|---|
| `intro` | `title`, `text` – oder `steps` (siehe „Erklärungen in kleinen Schritten“) | Text: **fett**, *kursiv*, ~~durchgestrichen~~, Listen mit „- “, Leerzeile = Absatz |
| `mc` | `q`, `right`, `wrong` (3), `why` | ein Versuch; Reihenfolge wird gemischt |
| `gap` | `q` (mit ___), `ans` (Liste), `tip`; bei Wörtern `first: true` statt deutschem Wort in Klammern; bei Grammatik darf die Grundform in Klammern stehen, z. B. „(fast)“ | Hilfen in Stufen |
| `match` | `words` (4–6 Wort-ids) | Englisch ↔ Deutsch zuordnen |
| `order` | `tiles` (richtige Reihenfolge) | wird gemischt; ein Versuch |
| `find` | `sentence` mit genau einem `*falschen*` Wort, `fix` (Liste), `why` | Fehler antippen, dann richtig schreiben |
| `reading` | `reading` (id) | Fragen kommen aus `readings` |
| `sent` | `q`, entweder `ans` (Liste) oder `accept` (Muster) oder nur `rules`; `model`; optional `hint2`, `else` | Satz schreiben |
| `pic` | wie `sent` + `scene`; `multi: true` für mehrere Sätze | Bildaufgabe |
| `open` | `q`, `rules`, `model` | freies Schreiben (mehrere Sätze) |
| `odd` | `items` (4), `odd` (das unpassende), `why` | **leicht** · Was passt nicht? Ein Versuch |
| `letters` | `word`, `de` | **leicht** · Buchstabensalat, 2 Versuche (Rechtschreibung) |
| `sort` | `q`, `groups` (2–3), `items: [[Text, Gruppennummer ab 0], …]`, `why` | **mittel** · in Gruppen sortieren, einmal geprüft |
| `cloze` | `title`, `text` mit Lücken `[richtig\|falsch\|falsch]` (Auswahl) oder `[[Antwort\|auch richtig]]` (schreiben), optional `why` | **mittel** (Auswahl) / **schwer** (schreiben) · Auswahl-Lücken: **ein** Versuch, danach Lösung + Erklärung (automatisch aus `errors`). Schreib-Lücken: 2. Versuch mit Anfangsbuchstaben. Gewertet wird pro Lücke. Zeilenumbruch mit `\n` |
| `dialog` | `lines` (richtige Reihenfolge, 4–6 Zeilen) | **mittel** · Gespräch ordnen, ein Versuch |
| `listen` | `say` (wird vorgelesen), optional `ans`, `de` | **mittel** · Hören und schreiben; ohne Sprachausgabe am Gerät wird die Aufgabe weggelassen |
| `transform` | `q` (z. B. „Mach den Satz verneinend.“), `from`, `ans`/`accept` | **schwer** · Satz umformen |
| `correct` | `sentence` (mit Fehlern, ohne Markierung), `n` (Anzahl Fehler), `mark` (die falschen Wörter – werden auf Hilfe-Stufe 2 markiert), `ans` | **schwer** · ganzen Satz verbessern |
| `coach` | `title`, `steps` (siehe „Lerncoach“), optional `goal`, `summary`, `map` | **mittel** · Lernweg: erklären, ausprobieren, Fehler sofort aufarbeiten, nachfragen |

**Bilder in Aufgaben:** Jede Aufgabe kann `img: 'units/bilder/u4-cheetah.jpg'` (ein Bild) oder `imgs: [ … , … ]` (zwei oder drei Bilder, z. B. zwei Tiere zum Vergleichen) haben – auch Lesetexte. Bilder werden nie abgeschnitten (Hoch- und Querformat gehen). Dateinamen mit Unit-Kürzel beginnen (`u4-…`), damit nichts mit älteren Units kollidiert. Die Lehrerseite prüft, ob alle Bilder hochgeladen sind („✓ Alle 65 Bilder gefunden“ bzw. Liste der fehlenden). Fehlt ein Bild, sehen die Kinder einfach kein Bild – kein kaputtes Symbol.

**Schwierigkeit:** Jeder Typ hat eine Standard-Schwierigkeit (leicht/mittel/schwer, siehe Tabelle; mc/match leicht, gap/order/find/sent mittel). Mit `lvl: 1|2|3` lässt sie sich pro Aufgabe ändern. Zusatzaufgaben passen sich an: Kinder mit vielen Treffern bekommen eher schwere, Kinder mit vielen Fehlern eher leichte.

**Hilfe-Treppe bei Sätzen** (`sent`, `pic`, `open`, `transform`, `correct`, `listen` mit Satz): automatisch aus `model`. Optional:
- `scaffold`: eigenes Satzgerüst statt dem automatischen, z. B. `'You ____ ____ to the ____.'` (bei `transform` bleibt automatisch nur das erste Wort stehen, damit die Lösung nicht verraten wird)
- `distract`: falsche Bausteine für diese Aufgabe, z. B. `['to', 'wears']`; oder für die ganze Unit oben: `distract: ['to', 'going', 'wears']`

**Wie Schreibaufgaben geprüft werden:**
- `ans`: Liste richtiger Lösungen (exakter Vergleich, siehe „eingebaut“).
- `accept`: Liste von regulären Ausdrücken auf die kleingeschriebene Antwort ohne Schlusspunkt, z. B. `"^you shouldn't go (to the )?party$"`.
- `rules`: Bedingungen. Gibt es weder `ans` noch `accept`, ist die Antwort richtig, wenn **alle** Regeln erfüllt sind (und kein `errors`-Treffer). Sonst liefern die Regeln nur die Hinweise.
  - `{type:'match', re, hint}` – muss vorkommen
  - `{type:'notMatch', re, hint}` – darf nicht vorkommen
  - `{type:'count', res:[…], n, hint}` – mindestens n der Muster (im Hinweis ersetzt `{found}` die Anzahl)
  - `{type:'sentences', min, hint}` · `{type:'words', min, hint}` · `{type:'wordsPerSentence', min, hint}`
  - `{type:'eachSentence', re, hint}` · `{type:'someSentence', re, hint}` · `{type:'differentStarts', words:2, hint}`
- `else`: Hinweis, wenn keine Regel greift. `hint2`: zweite Hilfestufe (sonst automatisch der Satzanfang von `model`). Nach dem 3. Fehlversuch wird `model` gezeigt.

### control – Lernkontrolle am Ende jeder HÜ
```js
control: {words: 3, nSentences: 2, sentences: [{de: 'Ihr solltet zusammenbleiben.', ans: ['You should stay together.']}]}
```
Wörter werden automatisch gewählt (zuerst die mit Fehlern). Ergebnis = Lernstand auf der Karte.

### extras – Zusatzaufgaben
Gleiche Aufgabentypen. `minHw: 2` = erst ab HÜ 2 (z. B. Grammatik, die erst in HÜ 2 eingeführt wird). Grammatik-Extras (`topic` grammar, `sent`, `find`, `order`) werden auch als Wiederholung nach Grammatikfehlern verwendet. Mindestens 20 Stück.

### vocab – Vokabeltraining (optional, ein eigener Link pro Unit)
```js
vocab: {
  title: 'Vokabeltraining Unit 4',
  items: [
    {en: 'knife', de: 'Messer', ex: 'Dad cuts the pumpkin with a big ___.', wrong: ['knives', 'dress', 'sticker'],
     avoid: ['knives'], trap: {knives: 'Fast! knives ist die Mehrzahl.'}},
    {forms: ['come', 'came', 'come'], de: 'kommen', ex: 'Yesterday ten friends ___ to my party.', target: 'came', wrong: ['come', 'comed', 'coming']}
  ]
}
```
- `en` = was das Kind schreibt. **Einfach halten:** keine Klammern, kein „/“, keine Zusätze. Aus „knife (pl knives)“ werden zwei Einträge, aus „to be proud (of)“ wird `be proud` = `stolz sein`. Ein vorangestelltes „to“ ist bei der Eingabe automatisch egal.
- Unregelmäßige Verben: `forms` mit genau 3 Formen. Das Kind schreibt sie mit Leerzeichen, Bindestrichen oder Kommas – alles wird akzeptiert.
- `ex` = Beispielsatz mit `___`; `target` = das Wort, das in die Lücke gehört (Standard: `en`, bei Verben die 2. Form); `wrong` = genau 3 falsche Auswahlmöglichkeiten, die eindeutig nicht passen.
- optional: `img: 'units/bilder/u4-knife.jpg'` (Bild auf der Lernkarte; ohne Schrift, ca. 400–500 px, Hoch- oder Querformat), `pic: true` (zusätzlich Bildfrage „Was ist das?“ – nur bei eindeutig zeichenbaren Wörtern), `alt` (ebenfalls richtig), `avoid` (beim Erkennen nicht gemeinsam anbieten, z. B. fear/scare), `trap` (typische falsche Eingabe → freundlicher Hinweis).
- Wertung je Wort: erkennen 25 % · im Satz 50 % · mit Hilfe schreiben 75 % · zweimal ohne Hilfe (mit anderen Wörtern dazwischen) 100 %. Fehler werfen höchstens eine Stufe zurück.
- Auf der Lehrerseite: eigener Link mit Frist, **Vorschau Vokabeln** und **Wortliste ansehen** zum Korrekturlesen.

### Vokabeltraining: verteiltes Lernen (`spaced`)
Ohne `spaced` gilt ein Wort als „sicher“ (100 %), sobald es zweimal ohne Hilfe geschrieben wurde – das geht an einem einzigen Tag. Mit `spaced` zählt ein Wort mehr, wenn das Kind es an **verschiedenen Tagen** gewusst hat:
```js
vocab: { title: '…', spaced: [80, 100], items: [...] }     // an 1 Tag sicher = 80 % · an einem zweiten Tag noch gewusst = 100 %
vocab: { title: '…', spaced: [70, 85, 100], items: [...] } // strenger: drei Tage
```
- „Sicher“ wird ein Wort wie bisher (zweimal ohne Hilfe, dazwischen mindestens 8 andere Aufgaben).
- An jedem späteren Kalendertag beginnt das Training mit „Weißt du es noch?“: Jedes sichere Wort wird einmal ohne Hilfe abgefragt. Gewusst → nächste Stufe. Vergessen → das Wort wird neu geübt; schafft es das Kind am selben Tag wieder bis „sicher“, zählt der Tag trotzdem.
- Wie lange oder wie oft geübt wird, ist egal. Es zählt nur, dass die Tage verschieden sind.
- Sind alle Wörter für heute erledigt, sagt das Programm das und nennt den Wert, der am nächsten Tag möglich ist. Ab Version 10.5: Der Bildschirm bietet „Ergebniskarte abgeben“, „Für heute aufhören“ und „Freiwillig weiterüben“. Wer freiwillig weiterübt, sieht oben dauerhaft „✓ Für heute bist du fertig – das erhöht deinen Stand heute nicht mehr“ (vorher wurde einfach weiter abgefragt, und Kinder übten lange, ohne dass der Wert stieg).
- Die Kinder können **mehrmals abgeben**; es zählt die neueste Karte. Auf der Karte steht, an wie vielen Tagen geübt wurde.
- Der Kalendertag wird auf dem Gerät des Kindes gezählt. Das Kind muss immer **dasselbe Gerät und denselben Browser** verwenden.
- In der Vorschau gibt es den Knopf „Nächsten Tag simulieren“.

### Fehler werden aufgearbeitet – verstehen, dann anwenden
- Nach einem Fehler kommen **zwei** Wiederholungen: zuerst **verstehen** (das Wort/die Regel im Satz erkennen, Auswahl), später **anwenden** (selbst in einen Satz schreiben). Je Fehler höchstens 2, pro HÜ höchstens 10.
- Wörter kommen dabei **in einem neuen Satz** wieder – aus den Zusatzaufgaben, aus früheren HÜs, aus den Beispielsätzen des Vokabeltrainings und aus dem Beispielsatz beim Wort selbst (siehe unten). Das gilt auch für die Lernkontrolle und das Fit-Training.
- **Darum bekommt jedes Wort in `words` einen eigenen Beispielsatz:** `ostrich: {en: 'ostrich', de: 'Strauß', ex: 'An ___ is a very big bird. It can’t fly, but it can run fast.', cat: 'animal'}`. Steht in der Lücke eine andere Form als `en`, dann `exAns: 'pigeons'`. `cat` ('animal', 'adj' …) sorgt dafür, dass die falschen Auswahlmöglichkeiten zur selben Wortart passen. Der Beispielsatz soll sich von den Sätzen in den HÜs und im Vokabeltraining unterscheiden.

### Schnellklick-Regel
Wird eine Auswahlaufgabe **schneller als lesbar** beantwortet (Auswahl unter 2,5 s, Zuordnen unter 6 s, Sortieren unter 4 s, Lückentext unter 3 s, Dialog unter 5 s) **und** ist die Antwort falsch, zählt sie **nicht** als erledigt. Das Kind sieht sofort „⚡ Zu schnell geklickt – diese Aufgabe zählt nicht“. Schnell und richtig zählt normal, langsam und falsch auch. Auf der Karte steht dann z. B. „21 von 23 Aufgaben gezählt · 2 zu schnell geklickt“, und der HÜ-Wert ist entsprechend niedriger.

### Lesetexte: erst lesen, dann suchen
1. Zuerst nur der Text; der Knopf „Ich habe den Text gelesen“ wird erst nach 0,25 Sekunden pro Wort aktiv (so schnell liest nur ein sehr schneller Leser).
2. Dann Fragen **aus dem Gedächtnis**, ohne Text (`gist` beim Lesetext, meist eine Frage: „Worum geht es?“ / „Welcher Titel passt?“).
3. Dann Detailfragen mit Text. Bei einer falschen Antwort wird die Stelle markiert (`ref` = genau der Satzteil aus dem Text).
```js
readings: { zoo: { title: '…', text: `…`, gloss: '…',
  gist: [{q: 'What is the text about?', right: '…', wrong: ['…','…','…'], tip: '…'}],
  questions: [{q: '…', right: '…', wrong: [...], tip: 'Lies den ersten Absatz.', ref: 'First, they visited the giraffes.'}] } }
```
Detailfragen **mit anderen Worten** formulieren als der Text, damit die Suche nach einem Stichwort allein nicht reicht. Die Lehrerseite prüft, ob jedes `ref` genau so im Text steht.

**Wort-Hilfe im Text (`glosses`):** Schwierige Wörter und Wendungen werden im Text gepunktet unterstrichen. Antippen (Handy, Tablet) oder mit der Maus darauf zeigen (Computer) zeigt die Übersetzung. Übersetzt wird **im Zusammenhang**, nicht Wort für Wort:
```js
glosses: {'took part': 'nahmen teil', 'had to stop': 'musste stehen bleiben', 'he didn’t care': 'es war ihm egal'}
```
- Der englische Teil muss **genau so** im Text stehen (Groß-/Kleinschreibung egal). Die Lehrerseite prüft das.
- **Unit-Wörter nicht übersetzen** – die sind das Lernziel. Die Lehrerseite warnt, wenn eines dabei ist.
- Ca. 12–20 Einträge pro Text, nur was über dem Niveau der Klasse liegt. Zu viele Unterstreichungen stören beim Lesen.
- Ältere Units mit `gloss: 'tall = groß · …'` funktionieren weiter.

**Keine Frage darf ohne den Text lösbar sein.** Die Kinder suchen sich den kürzesten Weg. Darum:
- Nichts fragen, was man aus dem **Allgemeinwissen** weiß („Ein Nashorn ist schwer“, „Ein Strauß kann nicht fliegen“). Gefragt wird, was **nur in diesem Text** steht: Namen, Zahlen, wer was gesagt hat, was zuerst passiert ist.
- Am besten Geschichten, in denen etwas **anders** kommt als erwartet (z. B. gewinnt der Strauß das Rennen, weil der Gepard müde wird). Dann führt Raten aus dem Allgemeinwissen sicher zur falschen Antwort.
- **Ablenker aus dem Text nehmen:** andere Zahlen, Tiere, Adjektive oder Personen, die im Text vorkommen, aber nicht zur Frage passen. Keine offensichtlich unsinnigen Antworten („Sie flogen nach Europa“), keine Moral-Fragen, deren Antwort man errät („Wir müssen Tiere schützen“).
- Gedächtnisfragen (`gist`) so stellen, dass die Überschrift sie nicht verrät, z. B. „Welches Tier kommt im Text NICHT vor?“ oder „Wer ist in den Zoo gegangen?“.

### Keine Abkürzungen in Satz-Aufgaben
In einem Satz, in dem ein Wort fehlt, steht **kein deutsches Wort in Klammern** – sonst übersetzt das Kind nur das Wort und liest den Satz gar nicht. Stattdessen `first: true`: Das Kind sieht den Anfangsbuchstaben und für jeden weiteren Buchstaben einen Strich (z. B. „d _ _ _ _ _ _ _ _“). Welches Wort es ist, ergibt sich erst aus dem Satz. Darum muss der Satz das Wort **eindeutig** machen (z. B. „Crocodiles can kill people. They are very d…“). Die Lehrerseite meldet Lücken mit deutschem Wort in Klammern. Die Hilfe-Stufen sind dann: 1. zurück zum Satz (und Bild, falls vorhanden) · 2. die ersten Buchstaben · 3. Lösung. Die automatischen Wiederholungen arbeiten genauso.

**Grammatik-Lücken, die das Lesen verlangen:** Statt „A cheetah is ___ than an antelope. (fast)“ besser zwei Adjektive anbieten: „… (fast or slow?)“ mit `else: 'Lies den Satz genau: Welches der beiden Adjektive passt?'`. So muss das Kind den Satz verstehen, bevor es die Form bildet.

**Freies Schreiben (`open`):** Immer eine Inhalts-Regel dazugeben (z. B. `{type: 'count', res: U4_ANIMALS, n: 2, hint: 'Vergleiche echte Tiere …'}`), sonst erfüllt „A a is bigger than a a.“ die Aufgabe. Buchstabensalat und Fantasiewörter erkennt das Programm zusätzlich selbst; sie zählen nicht als Versuch.

**Schreibtreppe – so wird freies Schreiben Schritt für Schritt aufgebaut:** Direkt vor jeder `open`-Aufgabe stehen 2–3 Stufen mit **genau einer Lösung** (Typ `sent` mit `stair: true`). Auf jeder Stufe fällt eine Hilfe weg:
```js
{t: 'sent', stair: true, lvl: 1, rule: '…', head: 'Schreibtreppe · Stufe 1 von 4', q: 'Schreib den Satz noch einmal – aber mit shark statt dolphin.', from: 'A whale is bigger than a dolphin.', ans: ['A whale is bigger than a shark.']},
{t: 'sent', stair: true, lvl: 2, rule: '…', head: 'Schreibtreppe · Stufe 2 von 4', q: 'Schreib einen ganzen Satz mit diesen Wörtern.', keys: ['giraffe', 'tall', 'horse'], show: 'A ___ is ___ than a ___.', ans: ['A giraffe is taller than a horse.', …]},
{t: 'sent', stair: true, lvl: 2, rule: '…', head: 'Schreibtreppe · Stufe 3 von 4', q: '… diesmal ohne Gerüst.', keys: ['mosquito', 'dangerous', 'pigeon'], ans: […]},
{t: 'open', head: 'Schreibtreppe · Stufe 4 von 4: deine eigenen Sätze', q: '…', plan: {…}, easy: {q: '… in EINEM Satz …', model: '…', rules: […]}, model: '…', rules: […]}
```
- Stufe 1 **Abschauen** (`from` = Mustersatz, ein Wort austauschen) · Stufe 2 **Stichwörter mit Gerüst** (`keys` + `show`) · Stufe 3 **Stichwörter ohne Gerüst** (`keys`) · letzte Stufe **eigene Wörter** (`open` mit `plan`).
- Stichwörter immer in der **Grundform** (tall, nicht taller). In `ans` alle sinnvollen Varianten (A/The, Mehrzahl). Fehlt ein Stichwort, sagt das Programm welches.
- `easy`: leichtere Form der freien Aufgabe (EIN Satz). Sie gilt automatisch für Kinder, die auf einer Stufe Hilfe gebraucht haben – das Gerüst mit den eigenen Wörtern steht dann sofort da. Wer alle Stufen auf Anhieb schafft, schreibt zwei Sätze.
- Stufen lösen keine Wiederholungen aus, und Wiederholungen werden nie mitten in die Treppe geschoben. Auf der Lehrerseite rechnet eine Stufe mit ca. 40 Sekunden.
- Die Stufen ersetzen Umform- und Übersetzungsaufgaben vor dem freien Schreiben (die wandern in `extras`).

**Schreib-Plan (`plan`) – Hilfe vor dem Schreiben:** Jede `open`-Aufgabe bekommt einen Plan. Das Kind sieht zuerst ein Beispiel mit **anderem Thema** (nicht abschreibbar), tippt dann die Wörter für seinen ersten Satz an und schreibt danach selbst – die gewählten Wörter stehen als Notiz daneben, die Form (bigger, the fastest) bildet es selbst. Starke Schreiber können den Plan überspringen.
```js
plan: {example: 'A plane is faster than a car. Football is more interesting than golf.', about: 'Du vergleichst gleich Tiere.',
       s1: 'Satz 1: Welche zwei Tiere vergleichst du – und mit welchem Adjektiv?',
       slots: [{name: 'Tier 1', from: ['whale', 'cheetah', …]}, {name: 'Adjektiv', from: ['big', 'fast', …]}, {name: 'Tier 2', from: […], not: 0}],
       frame: '{A0} is ____ than {a2}.', frame2: '… is ____ than …',
       bank: {label: 'Für Satz 2: andere Tiere und ein anderes Adjektiv', words: ['ostrich', 'tall', …]}}
```
- `slots`: was das Kind antippt (Grundformen, nie die fertige Lösung). `not: 0` = darf nicht dasselbe Wort sein wie in Slot 0.
- `frame`: Satzgerüst mit den **eigenen** Wörtern, erscheint erst als 2. Hilfe nach Fehlern. `{0}` = gewähltes Wort, `{a0}` = mit a/an, `{A0}` = mit A/An. `frame2` = Gerüst für den zweiten Satz.
- `bank`: Ideen für den zweiten Satz.
- Die Rückmeldung nennt bei mehreren Sätzen, welcher schon passt („Satz 1 passt ✓ …“). Auf der Lehrerseite rechnet ein Plan mit ca. 40 Sekunden.

Ausnahmen: Bei Übersetzungs-Aufgaben (`sent`, Buchstabensalat, Vokabeltrainer) ist das deutsche Wort die Aufgabe selbst. Bei Grammatik-Lücken darf die **englische Grundform** in Klammern stehen („(fast)“), weil das Bilden der Form die eigentliche Arbeit ist. Ab der HÜ, in der Komparativ und Superlativ gemischt vorkommen, muss das Kind den Satz lesen, um die richtige Form zu wählen.

### Lerncoach (`coach`) – beibringen statt abprüfen
Ein Lernweg aus kleinen Schritten, so wie ein Lehrer neben dem Kind sitzt. Jeder Schritt: (entdecken →) erklären → ausprobieren. Bei einem Fehler erklärt der Coach sofort, **warum** genau diese Antwort falsch ist, und gibt gleich eine ähnliche Aufgabe; die falsche Aufgabe kommt kurz danach noch einmal. Nach der ersten richtigen Antwort fragt er einmal „Warum?“ nach (verstanden oder geraten?). Ein Schritt ist geschafft nach `need` richtigen Antworten hintereinander (Standard 2). Starke Kinder sind schnell durch, schwache bekommen mehr Erklärung und Übung. Schafft ein Kind einen Schritt nicht, steht am Ende „üben wir noch“ und die Regel erscheint unter „Regel üben“.
```js
{t: 'coach', title: 'Den Weg beschreiben', map: 'town',
 goal: 'Hi! Heute lernst du …',                       // erster Bildschirm (optional)
 summary: '- **Go straight on.** = …',                // Zusammenfassung am Ende (optional)
 steps: [
  {title: 'Geradeaus, links, rechts', rule: 'directions: turn left / turn right / go straight on', need: 3,
   discover: {text: 'Schau dir die Pfeile an:', show: ['⬆️ Go straight on.', '⬅️ Turn left.'], q: 'Was bedeutet wohl „Turn left“?', right: 'Biege links ab.', wrong: ['…', '…'], why: '…'},
   explain: 'Mit diesen drei Sätzen beschreibst du einen Weg: …',   // kurz, 3–6 Zeilen, mit Merktrick
   items: [
     {q: '⬅️ Welcher Satz passt?', right: 'Turn left.', wrong: ['Turn right.', 'Go straight on.'], fix: {'Turn right.': 'right heißt rechts …'}},
     {q: 'Du willst zum Bahnhof 🚉. Was tust du an der Kreuzung?', mark: 'L', right: 'Turn left.', wrong: […], fix: {…}},   // mark = Ort auf der Karte hervorheben
     {q: 'Schreib auf Englisch: Biege rechts ab.', ans: ['Turn right.'], fix: {'turn left': '…'}, tips: [{re: 'go right', hint: '…'}], hint: '…'}
   ],
   why: [{q: 'Woran erkennst du auf der Karte, wo links ist?', right: '…', wrong: ['…', '…'], why: '…'}],
   remember: 'turn left = links abbiegen · …',   // erscheint nach Fehlern als „Merke“
   can: 'Du kannst sagen, wo jemand abbiegen soll.'}
 ]}
```
- **Jeder Schritt wird beim Start der HÜ eine eigene Aufgabe** – der Balken bewegt sich, und die Kinder können zwischen den Schritten pausieren. In der Unit-Datei bleibt es ein `coach` mit mehreren `steps`.
- `items`: 5–7 pro Schritt, gemischt Auswahl (`right`/`wrong`) und Schreiben (`ans`, optional `accept`). Von leicht nach schwer ordnen; der Coach nimmt sie der Reihe nach, bis der Schritt sitzt.
- **`fix` ist das Herz des Coaches:** Zu jeder falschen Auswahl und zu typischen falschen Eingaben eine Erklärung, die sagt, WARUM es falsch ist (nicht nur die Lösung). `tips` = Muster für Teile einer Eingabe. Ohne `fix` greifen `errors` der Unit, dann die automatische Wort-für-Wort-Rückmeldung (siehe unten), dann `hint`.
- `why`: Verständnisfragen, die man nicht durch Raten oder Abschreiben beantworten kann. Falsch beantwortet → Erklärung, und der Schritt braucht wieder richtige Antworten in Folge.
- `discover`: optional; das Kind errät aus Beispielen die Bedeutung, bevor die Regel kommt.
- `map`: Stadtplan aus `maps` (siehe unten). Die Karte erscheint bei der Erklärung und bei Fragen mit `mark` (Ort hervorgehoben) oder `map: true`. Bei anderen Fragen nicht – sie würde nur ablenken.
- Zusammenfassung erst am Ende des letzten Schritts, mit allen Schritten und ✓ bzw. „üben wir noch“.
- Merktricks prüfen: Sie müssen immer stimmen (z. B. „**l**inks = **l**eft, **r**echts = **r**ight“, nicht „die Hand, die ein L bildet“ – das hängt davon ab, wie man die Hand hält).
- Zu jeder `rule` eines Schritts genug Aufgaben in `extras` (mind. 4), damit Zusatzrunde, Wiederholungen und Fit-Training Material haben.
- Lehrerseite: rechnet ca. 80 Sekunden pro Schritt. Die Mindestzeit (15 Min.) und die Zusatzrunde gelten wie bei allen HÜs – in der **Vorschau** gibt es beides nicht.

**maps – Stadtplan für Wegbeschreibungen:**
```js
maps: { town: {dir: 'up', rows: ['K.L#M.N', '#######', '..A#B..', '..C#D..', '..E#F..', '...*...'],
               legend: {A: ['🏦', 'bank'], B: ['🏫', 'school'], …}} }
```
`#` Straße · `.` leer · `*` Standort des Kindes (Pfeil zeigt die Blickrichtung `dir`: up/down/left/right) · Buchstaben = Orte aus `legend` (Emoji + englisches Wort; lange Wörter mit `\u00ad` trennbar, z. B. `'super\u00admarket'`).

### Rückmeldungen bei Satzaufgaben (eingebaut)
- **Wort für Wort:** Das Programm vergleicht die Antwort mit der ähnlichsten richtigen Lösung und sagt, WO der Fehler ist: „Ein Wort ist falsch geschrieben: „bakn““ · „Es fehlt ein Wort nach „next““ · „Das Wort „near“ passt hier nicht“ · „Das Wort „please“ gehört nicht in den Satz“ · „Alle Wörter stimmen – nur die Reihenfolge noch nicht“. Beim ersten Fehler ohne Lösung, nach dem letzten Versuch mit Lösung und „Dein Fehler: bakn → bank“. Eigene Erklärungen (`fix`, `errors`) haben Vorrang.
- **Apostroph und Komma:** its statt it’s, dont statt don’t → richtig, mit Hinweis „Achte noch auf den Apostroph“. Gilt für alle Satz- und Lückenaufgaben.
- **Gleichwertige Formulierungen** über `normalize` in der Unit freischalten, z. B. für Wegbeschreibungen: `["\\bon your (left|right)\\b", "on the $1"]`, `["\\bon the (left|right)(-hand)? side\\b", "on the $1"]`, `["\\bit is\\b", "it's"]`. In `ans` dann nur noch eine Form nötig.

### Erklärungen in kleinen Schritten
Grammatik wird **nicht** als lange Textseite erklärt, sondern in kleinen Schritten, jeweils direkt vor den Aufgaben, die sie brauchen (z. B. HÜ 2: zuerst -er + than, später Schreibweise, dann lange Adjektive, zuletzt good/bad). Jeder Schritt: ein kurzer Gedanke mit Beispiel, dann eine Verständnisfrage. Ist sie falsch, kommt eine Erklärung und eine zweite, ähnliche Frage. Am Ende eine kurze „Merke“-Box. Die Schritte zählen nicht zur Wertung.
```js
{t: 'intro', title: 'Zwei Tiere vergleichen', steps: [
  {imgs: ['…cheetah.jpg', '…ostrich.jpg'], text: '**A cheetah is faster than an ostrich.**\n= Ein Gepard ist schneller als ein Strauß.',
   check:  {q: 'Welches Wort bedeutet „als“?', right: 'than', wrong: ['then', 'as', 'that'], why: 'than = als.'},
   check2: {q: 'Welcher Satz ist richtig?', right: 'A dog is faster than a cat.', wrong: ['A dog is faster then a cat.', 'A dog is faster as a cat.'], why: '…'}}],
 summary: 'Kurzes Adjektiv + **-er** + **than**'}
```
Pro Schritt höchstens 3–4 Zeilen. In `check`/`why` keine Sternchen-Formatierung (wird dort nicht umgewandelt).

### Schutz vor Abkürzungen (eingebaut, nichts zu tun)
- Die automatische Übersetzung des Browsers ist abgeschaltet; Lesetexte, Aufgaben und Lösungen lassen sich nicht markieren oder kopieren; Einfügen in Antwortfelder ist gesperrt.
- Schreibaufgaben: Dieselbe falsche Antwort noch einmal oder eine neue falsche Antwort innerhalb von 3 Sekunden nach dem Hinweis zählt nicht als Versuch – die Hilfen lassen sich nicht „durchklicken“.
- Verständnisfragen in Erklär-Schritten: schnell und falsch → „Nicht raten – lies zuerst die Erklärung“.
- Was sich **nicht** verhindern lässt: ein zweites Gerät mit Übersetzer oder KI, Hilfe von anderen, und der Blick in die öffentlichen Dateien auf GitHub (dort stehen alle Lösungen). Hinweise darauf geben die Werte „auf Anhieb richtig“ und der Lernstand auf der Karte.

### Grundregel: Kein Durchkommen durch Probieren – aber auch kein Steckenbleiben
- **Nach einem Fehler wird nie dieselbe Aufgabe mit weniger Möglichkeiten wiederholt.** Auswahlaufgaben (mc, odd, sort, dialog, order, match, Lückentext mit Auswahl) haben **einen** Versuch. Danach gibt es die Lösung mit Erklärung, und später kommt eine **neue** Aufgabe zur selben Regel bzw. zum selben Wort.
- Zweite Versuche gibt es nur, wo man selbst etwas bilden muss (Wörter oder Sätze schreiben, Buchstabensalat, Schreib-Lücken). Die Hilfen geben dort nur Hinweise zum Inhalt (Regel, Anfangsbuchstabe, Satzgerüst), nie „die ersten 3 Wörter stimmen“.
- Bausteine (Hilfe-Stufe 3): höchstens 2 Prüfungen pro Satz, danach wird der richtige Satz gezeigt.
- **Jede Aufgabe endet nach wenigen Versuchen** – spätestens mit der gezeigten Lösung und einer freundlichen Rückmeldung („Kein Problem – so heißt der Satz richtig“). Fehler kosten keine Prozente. So bleibt niemand stecken und gibt frustriert auf.
- Deshalb gilt für Unit-Dateien: Auswahl-Lücken und Auswahlaufgaben mit **3–4 plausiblen** Möglichkeiten (nicht 2), damit Raten selten zum Ziel führt. Zu jeder Regel genug Aufgaben in `extras`, damit die Wiederholung eine **neue** Aufgabe ist.

### Qualitätsregeln
1. **Aufbau jeder HÜ:** von leicht nach schwer – Intro → Erkennen (mc, match, odd, letters) → Lesen/Ordnen (reading, sort, dialog, cloze mit Auswahl) → selbst Schreiben (gap, find, listen, sent, cloze zum Schreiben) → Anwenden (transform, correct, pic, open). **Mindestens 6 verschiedene Aufgabentypen pro HÜ**, nie mehr als 3 Aufgaben gleichen Typs hintereinander. **16–18 Aufgaben**, damit ein durchschnittliches Kind in ca. 15 Minuten fertig ist (Erfahrung Unit 3: 21 Aufgaben dauerten 16–23 Minuten). Mit Erklär-Schritten entsprechend weniger (ca. 25 Sekunden pro Schritt) – maßgeblich ist die geschätzte Dauer auf der Lehrerseite (höchstens 18 Minuten).
2. **HÜ 1** Wortschatz, **HÜ 2** Grammatik einführen, **HÜ 3** Grammatik vertiefen und mit dem Wortschatz mischen, **HÜ 4** Lesen/Schreiben/Anwenden. Keine Aufgabe wortgleich in zwei HÜs.
3. **Ablenker (wrong)** müssen grammatisch passen und plausibel sein, aber eindeutig falsch. Keine Ablenker, die auch richtig sein könnten.
4. **Lesetexte selbst neu schreiben** (ca. 150–200 Wörter, Niveau der Unit). **Keine Texte aus dem Buch abschreiben** – die Seite ist öffentlich im Internet.
5. Jede Lesefrage hat einen `tip`, der sagt, *wo* im Text die Antwort steht. Keine Frage darf ohne den Text lösbar sein (siehe „Lesetexte“).
6. Schreibaufgaben: alle sinnvollen richtigen Varianten in `ans`/`accept` aufnehmen. `model` muss die eigene Prüfung bestehen.
7. Hinweise immer auf Deutsch, freundlich, ohne die Lösung direkt zu verraten.
8. Nur Wortschatz und Grammatik verwenden, die bis zu dieser Unit im Buch vorkommt.
9. Jede Grammatikaufgabe hat eine `rule` (siehe oben). In `extras` von jedem Schwierigkeitsgrad etwas, damit die Anpassung greifen kann (mind. 5 leichte, 8 mittlere, 6 schwere).
10. Unit-weit `distract` mit 3–5 typischen Fehlerwörtern der Grammatik angeben (z. B. `to`, `wears`, `going`).
11. Zum Schluss prüfen: Jede `w`-id existiert in `words`, jede `reading`- und `scene`-id existiert, Regex-Zeichen sind in JavaScript-Strings verdoppelt (`\\b`).
12. **Kein Wort abfragen, bevor es beigebracht wurde.** Neue Wörter stehen in jeder HÜ zuerst in einem Lerncoach (Wort mit Bild/Emoji und Bedeutung zeigen → am Bild oder im Satz erkennen → mit Hilfe selbst schreiben; `w` am Coach = alle Wörter dieser Schritte). Erst danach kommen Zuordnen, Lücken, Buchstabensalat usw. Muster: Unit 5, „Gebäude in der Stadt“.
13. **Beispielsätze nur mit Wörtern, die die Kinder kennen** (Grundwortschatz und Wörter dieser oder früherer Units). Ein Satz wie „I want to open an account at the ___“ scheitert nicht am gesuchten Wort, sondern an „account“ – das frustriert. Lieber kurz und einfach: „I need money. Let’s go to the ___.“ Die Lehrerseite listet verdächtige Wörter; bei Sätzen in `vocab` und `words` muss diese Liste leer sein. Der Satz muss das gesuchte Wort trotzdem eindeutig machen (keine der falschen Auswahlmöglichkeiten darf passen).
