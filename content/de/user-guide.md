# wörds – Benutzerhandbuch

wörds ist eine Karteikarten-App für das, was man in einer Sprache täglich üben muss: Verbformen und Wörter des
Alltags. Jede Karte zeigt eine Seite. Du antwortest im Kopf, drehst die Karte um und bewertest dich ehrlich – oder du
tippst die Antwort ein, und wörds prüft sie. wörds berechnet dann, wann du die Karte wiedersehen solltest.

wörds funktioniert offline, braucht kein Konto und zeigt keine Werbung. Mitgeliefert wird Italienisch für
Deutschsprachige (Verben A1 und 120 Wörter des Alltags); weitere Sprachpakete lassen sich aus einer Datei oder von
GitHub hinzufügen, und du kannst eigene erstellen, auch aus Fotos einer Wortliste.

Dieses Handbuch beschreibt wörds 2.7.0. Die Bildschirmfotos zeigen das Farbschema Terrakotta; deine App kann
andere Farben haben.

## Erste Schritte

Beim ersten Start installiert wörds die mitgelieferten Inhalte und zeigt, was du lernst; bei mehreren Sprachpaaren
wählst du eines. Tippe auf **Los geht's**. Weitere Sprachpaare kannst du später installieren und jederzeit wechseln.
Deine ersten drei Karten erklären, was zu tun ist: an die Antwort denken, aufdecken und ehrlich bewerten.

![Der Willkommensbildschirm](../../images/de/01-onboarding.png)

Die App hat drei Bereiche, die du immer über die Leiste unten erreichst (auf Tablets: an der Seite):

| Bereich | Wofür |
|---|---|
| **Bibliothek** | Inhalte ansehen und eine Sitzung starten |
| **Fortschritt** | Dein eigener Fortschritt: heutige Wiederholung, Gelerntes nach Lektionen, schwierige Wörter, Lernpläne |
| **Statistik** | Wie gut du die Karten kannst, pro Paket und Lektion, mit Diagrammen |

Die **Einstellungen** (Sprache, Farben, Aussprache, tägliche Wiederholung, Sprachpakete) liegen hinter dem Zahnrad
oben rechts in jedem Bereich.

## Die Bibliothek

Die Bibliothek zeigt alles, was du im aktuellen Sprachpaar lernen kannst. Mit den Chips oben wechselst du zwischen
den installierten Paketen, zum Beispiel *Wortschatz* (Vokabeln) und *Verben* (Konjugation); Pakete mit Vokabeln
stehen vorn, und die Bibliothek öffnet sich mit ihnen. Jedes Paket ist in
Lektionen gegliedert, jede Lektion in Einträge: ein Verb mit all seinen Formen oder ein Wort.

![Die Bibliothek mit der heutigen Wiederholung](../../images/de/08-library.png) ![Angehakte Nomen mit dem Knopf für ihre Artikel](../../images/de/09-library-articles.png)

- **Suchen** findet Wörter und Verbformen im ausgewählten Paket.
- Eine zweite Reihe Chips erscheint, wenn ein Paket mehrere Arten von Inhalten hat: *Wortschatz* und
  *Verbkonjugation*. Unter *Wortschatz* steht **Artikel üben** unter dem Hauptknopf, sobald das Paket mindestens fünf
  Nomen mit Artikel hat. Die Bibliothek merkt sich die letzte Wahl
  pro Paket, und beim nächsten Öffnen zeigt wörds das zuletzt genutzte Paket an der Stelle, an der du warst.
- Der **Knopf unter den Chips** folgt dieser Wahl: **… fortsetzen**, solange eine Sitzung davon offen ist (sie geht
  genau dort weiter, wo du aufgehört hast), sonst **Heute lernen**: die fälligen Wiederholungen und neue Karten bis zu
  deinem Tageslimit (mit einem [Lernplan](#lernpläne) dessen Portion), oder **Artikel üben** (siehe
  [Artikel üben](#artikel-üben)). Bringt die heutige Wiederholung keine neuen Karten mehr, erscheint darunter **20
  weitere neue Karten lernen**; ist das Tageslimit erreicht, sagt wörds vorher, dass mehr neue Karten mehr
  Wiederholungen in den nächsten Tagen bedeuten. Das **Stopp**-Quadrat neben **… fortsetzen** verwirft die offene Sitzung, nachdem du bestätigt hast: Sie lässt sich nicht mehr fortsetzen, und deine bisherigen Antworten bleiben gespeichert.
- **Heutige Wiederholung** hat nur dann eine eigene Karte, wenn eine Lektionssitzung des Chips offen ist, denn der
  Knopf setzt dann diese Sitzung fort (siehe [Heutige Wiederholung](#heutige-wiederholung)).
- Lektionen sind anfangs **zugeklappt**: Tippe auf den Namen einer Lektion, um sie auf- oder zuzuklappen. wörds merkt
  sich, welche Lektionen du offen gelassen hast. Eine Suche klappt alle Lektionen mit Treffern auf.
- Die **▶-Taste** neben einer Lektion startet die ganze Lektion, ob auf- oder zugeklappt, mit der zuletzt gewählten
  Einrichtung. Halte sie gedrückt, um vorher zu wählen (**Mit Optionen starten**); beim allerersten Mal öffnet sich die
  Einrichtung ohnehin.
- **Lernplan erstellen** unter dem Knopf plant das gewählte Paket und den Chip über die nächsten Wochen; siehe
  [Lernpläne](#lernpläne).
- Sind zwei oder mehr Sprachpaare installiert, tippst du auf das Sprachpaar unter dem Titel, um zu wechseln.
- Das **Paket-Symbol** oben rechts öffnet die [Sprachpakete](#sprachpakete).

Willst du nur einige Einträge lernen, hakst du sie an. **Alle auswählen** hakt eine ganze Lektion an;
**Leeren** oben hebt die Auswahl auf. Die Taste unten zeigt, wie viele Einträge du gewählt hast, und startet sie mit
deiner letzten Einrichtung; die kleine Taste daneben startet sie mit Optionen.

Pro Paket und Art bleibt eine Sitzung offen. Startest du eine Lektion, während davon noch eine Sitzung offen ist, fragt
wörds zuerst: die offene **Fortsetzen**, **Neu beginnen** (bei einer anderen Lektion **Trotzdem starten**) oder
**Abbrechen**. Deine bisherigen Antworten sind so oder so gespeichert.

![Zwei Verben ausgewählt](../../images/de/02-library-selection.png) ![Sprachpaar wechseln](../../images/de/15-pair-switcher.png)

## Lernpläne

Ein Lernplan verteilt ein Paket über die Wochen, sodass jeder Tag eine Portion hat, die du schaffen kannst. Es gibt einen
Plan pro Paket und Chip (*Wortschatz*, *Verbkonjugation*); mehrere können nebeneinander laufen. Artikel haben keinen Plan.

Tippe in der Bibliothek auf **Lernplan erstellen** oder bei den Karten einer Lektion auf **Plan**:

1. **Was**: Wähle die Lektionen und ihre Reihenfolge. Eine Karte ist eine Frage, ein Wort in beide Richtungen sind also
   zwei Karten.
2. **Wie schnell**: Wähle deine Zeit pro Tag, die Karten pro Tag oder ein Datum, bis zu dem du fertig sein willst, und
   deine Lerntage.
3. **Dein Plan**: wörds zeigt, wann du fertig bist, wie lange der vollste Tag jeder Woche dauert und wann welche Lektion
   beginnt, und nennt den Plan **Realistisch**, **Sportlich** oder **Zu viel**. Dabei zählt deine Zeit und auch, wie viele
   neue Karten du durchhalten kannst, denn jede neue Karte kommt immer wieder. Das sind Schätzungen: Wie viel du behältst,
   verändert die Wiederholungen.

Brauchen deine Pläne zusammen mehr als dein Tageslimit für neue Karten, bietet der letzte Schritt an, es anzuheben. Der Schalter ist zunächst aus: Ohne ihn bekommt der Plan nur, was das Limit erlaubt, und die Vorschau zeigt das spätere Enddatum.

Mit einem Plan zeigt der Knopf in der Bibliothek, was heute dran ist:

- **Heute lernen**: die neuen Karten und Wiederholungen von heute in einer Sitzung.
- **Heute frei**: An einem Tag, der kein Lerntag ist, kommen keine neuen Karten; Wiederholungen bleiben möglich, wenn du
  möchtest.
- **Du hast das Tagesziel erreicht!**: Die Tagesportion ist erledigt. Mit **Heutige neue Wörter nochmal üben** gehst du die heute neu gelernten Karten noch einmal durch.

Lässt du einen Tag aus, staut sich nichts: Die Portion bleibt gleich, das Enddatum rückt nach hinten. Ist ein gewähltes
Datum nicht mehr erreichbar, sagt der Plan das, und du entscheidest, ob du schneller lernst oder ein neues Datum wählst.
Karten, die du in einer Lektion lernst, zählen für den Plan mit.

Tippe auf die Zeile unter dem Knopf oder auf den Plan im Fortschritt, um ihn zu ändern, zu pausieren oder zu löschen.
Pausieren stoppt neue Karten, Wiederholungen laufen weiter; beim Löschen bleibt, was du gelernt hast.

## Eine Sitzung starten

Beim ersten Mal und immer, wenn du mit Optionen startest, legst du in einem Blatt fest, wie du üben willst. wörds merkt
sich deine Wahl pro Sprachpaar und startet die nächsten Lektionen damit:

![Sitzung einrichten](../../images/de/03-session-setup.png)

- **Richtung**: von deiner Sprache in die Lernsprache (*Deutsch → Italienisch*: du siehst „ich bin" und sagst
  „io sono"), umgekehrt oder **Beide**.
- **Reihenfolge** (nur bei *Beide*, unter **Weitere Optionen**): **nacheinander** fragt erst alle Karten in der einen Richtung ab, dann alle in der
  anderen. **abwechselnd** fragt jede Karte gleich danach in der anderen Richtung ab.
- **Zeiten** (nur bei Verben): welche Zeitformen du üben willst.
- **Antwort**: die Karte **Umdrehen** und dich selbst bewerten, oder die Antwort **Eintippen** (siehe
  [Die Antwort eintippen](#die-antwort-eintippen)). wörds merkt sich deine Wahl für jedes Sprachpaar.

- **Gefestigte Karten auch abfragen** erscheint, wenn einige der gewählten Karten *gefestigt* sind: Du weißt sie seit
  Wochen sicher oder hast sie mit **Kann ich** markiert. Eine Sitzung aus der Bibliothek lässt sie aus, bis auf
  wenige, die ab und an drankommen; die heutige Wiederholung fragt sie weiter ab, wenn sie fällig sind. Mit dem
  Schalter übst du dieses eine Mal alle. Wie viele ausgelassen werden, legst du unter
  [Einstellungen](#erweitert) → **Gefestigte Karten in Lektionen** fest.

Das Blatt zeigt, wie viele Karten das sind und wie lange es ungefähr dauert. Tippe auf **Starten**.

## Mit einer Karte lernen

Eine Karte zeigt eine Aufgabe. Sag oder denk die Antwort, dann tippe auf die Karte, um sie umzudrehen.

![Die Vorderseite einer Karte](../../images/de/04-card-front.png) ![Die Antwort](../../images/de/05-card-answer.png)

Unter der Karte steht **Antwort zeigen** (ein Tipp auf die Karte dreht sie genauso um). Die umgedrehte Karte zeigt
die Frage klein über der Antwort, damit du vergleichen kannst. An derselben Stelle wie **Antwort zeigen** erscheinen
dann die Bewertungen; nichts auf dem Bildschirm verrutscht:

- **Nicht gewusst** – oder die Karte nach links wischen.
- **Gewusst** – oder die Karte nach rechts wischen.
- **Kann ich – seltener abfragen**, der kleinere Knopf darüber – oder die Karte nach oben wischen. Damit sagst du
  wörds, dass du die Karte sicher kannst: Sie kommt ab jetzt nur noch ab und an. Einen Moment lang zeigt die nächste
  Karte **Als gekonnt markiert** mit **Rückgängig** statt **Antwort zeigen**, falls es ein Versehen war.

Sei ehrlich: wörds plant deine Wiederholungen nach diesen Antworten. Deshalb kannst du erst bewerten, wenn die
Antwort zu sehen ist. Die Karte gleitet danach in die Richtung der Bewertung hinaus: grün nach rechts, rot nach
links, nach oben bei **Kann ich**. Im Kindermodus gibt es nur **Nicht gewusst** und **Gewusst**.

Außerdem auf dem Kartenbildschirm:

- **Oben** stehen die Lektion und die wievielte Karte der ganzen Sitzung gerade dran ist, zum Beispiel *Karte 12 von
  47*. Eine lange Lektion wird in Runden zu 20 Karten abgefragt; oben steht trotzdem nur ihr Name. Der Balken darunter zeigt, wie viele du schon bewertet hast.
- Der **Lautsprecher** spielt die Aussprache mit der Sprachausgabe deines Geräts ab. Fehlt die Stimme für die
  Sprache, bietet wörds an, sie zu installieren.
- **Rückgängig** (der Pfeil oben rechts) nimmt die letzte Antwort zurück. Nach jeder Bewertung pulsiert er kurz,
  damit du ihn findest; mit TalkBack hörst du die Bewertung und den Hinweis darauf.
- Die **Pfeile** an den Seiten der Karte führen zu früheren Karten und wieder vor; siehe
  [Zurückblättern und korrigieren](#zurückblättern-und-korrigieren).
- Das Schild oben links zeigt die Richtung, zum Beispiel *DE → IT*.
- **✕** schließt die Sitzung. Sie bleibt offen, und du kannst sie später in der Bibliothek fortsetzen.

**Vokabelkarten** zeigen das Wort und auf der Antwortseite Artikel, Plural und, wenn das Paket einen hat, einen
Beispielsatz. Viele Wörter des mitgelieferten Italienisch-Pakets haben außerdem ein Bild ihrer Bedeutung. In den
Einstellungen kannst du die Bilder ausschalten.

![Eine Vokabelkarte mit Bild](../../images/de/10-vocabulary-front.png) ![Ihre Antwortseite](../../images/de/11-vocabulary-answer.png)

## Zurückblättern und korrigieren

Jede Karte hat links einen Pfeil: **zurück**. Damit schaust du dir die Frage der gerade umgedrehten Karte an, oder
die Karten davor. Bist du zurückgegangen, führt ein Pfeil rechts wieder **vor**, bis zu der Karte, die als Nächstes
dran ist. Eine Karte, die du noch nicht beantwortet hast, zeigt nie den Pfeil nach vorn.

![Eine frühere Karte mit ihrer Bewertung](../../images/de/17-browse-earlier.png) ![Eine eingetippte Antwort korrigieren](../../images/de/18-browse-typed.png)

- Normalerweise blättern die Pfeile **Seite für Seite**: die Antwort, dann die Frage, dann die Antwort der Karte davor
  und so weiter. In den [Einstellungen](#lernen) kannst du stattdessen **Karte für Karte** wählen;
  dann zeigt jeder Tipp die Frage einer früheren Karte, und ein Tipp auf die Karte dreht sie um.
- Ein Tipp auf eine umgedrehte Karte zeigt auch wieder ihre Frage.
- Oben steht die Nummer der früheren Karte in der Sitzung, auf der Karte, wie du sie bewertet hast. **Falsch bewertet?** Tippe auf die
  andere Bewertung (bei eingetippten Antworten: *Falsch*, *Fast* oder *Richtig*). wörds korrigiert sie in deinem
  Fortschritt; die Sitzung bleibt, wo sie ist.
- Zurückblättern ändert nichts an der Karte, die dran ist: Hast du *Nicht gewusst* gesagt, bleibt das so, und schon
  eingetippter Text bleibt stehen.
- Nach einer Gruppe und am Ende einer Sitzung geht **Letzte Karte ansehen** ebenfalls zurück.
- Mit einer Tastatur machen die Pfeiltasten links und rechts dasselbe.

Im **Kindermodus** lassen sich frühere Karten ansehen, aber nicht ändern. **Rückgängig** nimmt die letzte Antwort
weiterhin zurück, macht aber aus *Nicht gewusst* kein *Gewusst*: Wer die Antwort schon gesehen hat, kann für die Karte
nur dieselbe oder eine schlechtere Bewertung geben.

## Die Antwort eintippen

Mit **Antwort: Eintippen** nimmt ein Feld deine Antwort in der Sprache der Kartenrückseite entgegen, und die Tastatur
wechselt nach Möglichkeit in diese Sprache. Tasten über der Tastatur fügen Buchstaben ein, die ihr fehlen können,
etwa *à* oder *è*. Tippe auf **Prüfen** (oder drücke die Eingabetaste).

![Eine Antwort eintippen](../../images/de/23-typed-question.png) ![Die Prüfung](../../images/de/24-typed-verdict.png)

wörds vergleicht deine Antwort mit der Lösung und sagt, was es gefunden hat:

- **Richtig** zählt als gewusst.
- **Fast** – ein Buchstabe falsch in einem längeren Wort, nur die Akzente (wenn akzeptiert), der falsche Artikel
  oder kein Artikel (wenn akzeptiert) – zählt als *fast gewusst*: Die Karte kommt früher wieder als eine gewusste,
  aber später als eine vergessene.
- **Nicht ganz** zählt als nicht gewusst.

Groß- und Kleinschreibung, zusätzliche Leerzeichen und Satzzeichen spielen nie eine Rolle. Bietet eine Lösung
Alternativen an (*lui/lei è*), ist jede davon richtig, und ein Subjektpronomen, mit dem die Lösung beginnt, darf fehlen
(*sono* für *io sono*). Unter dem Ergebnis zeigt die Lösung, was gefehlt hat oder anders war, und deine Eingabe, was
falsch war.

Liegt wörds daneben, tippe auf **Ich hatte recht**, dann zählt die Antwort als gewusst. Nach einer richtigen Antwort
steht an derselben Stelle **Kann ich**: Damit markierst du die Karte als sicher gewusst. **Lösung zeigen** gibt eine
Karte auf; sie zählt dann als nicht gewusst. Was du eintippst, wird nie gespeichert.

Eintippen geht in beiden Richtungen. Für die heutige Wiederholung schaltest du es unter **Einstellungen → Lernen → Antworten eintippen** ein.

## Per Sprache abfragen lassen (experimentell)

Die Sprachabfrage ist experimentell und anfangs aus: Schalte sie unter **Einstellungen → Experimentell →
Sprachabfrage** ein. Erst dann bietet der Start einer Sitzung **Sprechen** an; eine damit begonnene Sitzung geht nach
dem Ausschalten mit Umdrehen weiter.

Mit **Antwort: Sprechen** fragt dich wörds ab wie eine andere Person: Die App liest die Karte vor, hört deine Antwort,
sagt dir, ob sie stimmt, und macht von selbst mit der nächsten Karte weiter. Bei Verben liest sie die Zeit mit vor
(*„ich mache, tue. Präsens“*).

- Ein kurzer Ton zeigt an, dass wörds zuhört. Sag die Antwort mit Artikel, wie du sie eintippen würdest.
- **Richtig** bestätigt ein heller Ton. Bei einer falschen Antwort sagt wörds die Lösung.
- Hat wörds dich womöglich falsch verstanden, sagt es die Lösung und fragt: *„Hattest du das?“* Antworte mit **ja**
  oder **nein**.
- Das Gehörte und die Lösung stehen auch auf dem Bildschirm. **Ich hatte recht** zählt eine abgelehnte Antwort als
  gewusst.
- Befehle kannst du sagen oder tippen: **Weiß nicht**, **Nochmal**, **Pause** und **Weiter**. Während du antwortest,
  versteht wörds sie in der Lernsprache (etwa *„non lo so“*, *„ripeti“*, *„pausa“*); die Wörter stehen auf dem
  Bildschirm.
- Antwortest du zweimal nicht, macht wörds eine Pause. Verlässt du die App, hört es sofort auf zuzuhören.

Sobald eine Sprechrunde laufen kann, fragt wörds beim ersten Mal nach dem Mikrofon. Es nimmt nichts auf und speichert nichts; was es verstanden hat, bleibt
nur bis zur nächsten Karte im Speicher. Die Erkennung läuft auf dem Gerät. Fehlt das Sprachpaket der Lernsprache,
bietet wörds an, es zu laden (Android lädt etwa 60 MB). Kann dein Gerät die Sprache nur online erkennen, fragt wörds
vorher und nennt den Dienst, der das Audio dann bekäme; im Kindermodus gibt es das nie. Geht Sprechen nicht oder
möchtest du etwas nicht erlauben, beantwortest du mit **Stattdessen umdrehen** den Rest der Sitzung durch Umdrehen.

Die Abfrage per Sprache gibt es für Lektionen und eigene Auswahlen; die heutige Wiederholung fragt weiter mit Umdrehen
oder Eintippen ab.

## Ende einer Sitzung

Jede Sitzung fragt ihre Karten in gemischter Reihenfolge ab, damit du ein Wort nicht vom vorigen ableiten kannst. Fragt
eine Sitzung beide Richtungen ab – etwa die heutige Wiederholung –, kommt erst jede Karte aus deiner Sprache, dann jede
in der anderen Richtung, jede Runde für sich gemischt. Eine Sitzung, die du fortsetzt, behält ihre Reihenfolge. Die Karten kommen in Runden zu 20; jede Karte zeigt, zu welcher
Lektion oder welchem Verb und welcher Zeit sie gehört. Nach jeder Runde zeigt wörds, wie es lief und was als Nächstes
kommt. Am Ende siehst du, wie viele Wörter du wusstest und wie viele noch nicht (ein Wort in beiden Richtungen zählt als
gewusst, wenn du es in beide Richtungen wusstest), aufgeteilt nach Lektion oder Verb und Zeit, wenn es mehrere waren.
Hat eine andere Inhaltsart heute noch Karten zur Wiederholung, bietet die Zusammenfassung sie als nächsten Schritt an.

![Eine Gruppe ist geschafft](../../images/de/06-group-done.png) ![Die Zusammenfassung der Sitzung](../../images/de/07-session-complete.png)

***n* Wörter nochmal üben** startet eine kurze Sitzung nur mit den Wörtern, die du nicht wusstest, in den Richtungen,
in denen du sie nicht wusstest. **Fertig** führt zurück in die Bibliothek.

## Heutige Wiederholung

wörds arbeitet mit *verteilter Wiederholung*: Eine Karte, die du gut kannst, kommt erst nach langer Pause wieder,
eine schwierige bald. Dahinter steckt FSRS, ein modernes Planungsverfahren, das für jede Karte schätzt, wie
wahrscheinlich du sie noch weißt.

Jeden Tag stellt wörds die **heutige Wiederholung** zusammen:

- fällige Karten, zuerst die, die du am ehesten vergisst, und
- einige **neue Karten** aus Paketen, mit denen du schon angefangen hast (20 am Tag, wenn du nichts änderst).

Du startest eine Wiederholung in der Bibliothek, für das gewählte Paket und den Chip, oder im Bereich **Fortschritt**,
für eine Art von Inhalt über alle Pakete, etwa *Wortschatz* oder *Verbkonjugation*. Wiederholungen verschiedener Arten
können nebeneinander offen bleiben, und die Tagesgrenzen gelten für alle zusammen. Das Artikeltraining hat keine eigene
Wiederholung. Eine Zahl am Bereich Fortschritt zeigt, wie viele Karten insgesamt warten. Lange Wiederholungen sind in Runden zu 20 Karten aufgeteilt. Eine
unterbrochene Wiederholung kannst du am selben Tag fortsetzen. Ein Lerntag beginnt um 4 Uhr morgens, damit eine
Sitzung spät am Abend noch zu diesem Tag zählt.

Jede Antwort fließt in deinen Plan ein: in einer normalen Sitzung genauso wie in der Wiederholung.

## Erinnerung und Widget

**Einstellungen → Lernen → Tägliche Erinnerung** schickt zur gewählten Uhrzeit eine Benachrichtigung
(19:00 Uhr, wenn du nichts änderst), aber nur an Tagen, an denen die heutige Wiederholung noch Karten für dich hat.
Beim Einschalten fragt sie nach der Erlaubnis für Benachrichtigungen; die Benachrichtigung nennt keine Wörter.

Das Widget **Heutige Wiederholung** für den Startbildschirm zeigt, wie viele Karten über alle Arten warten, und startet
eine Wiederholung davon mit einem Tipp. Wenn du für heute fertig bist, sagt es das und öffnet den Fortschritt. Es übernimmt die
Farben der App.

![Einstellungen mit der Erinnerung](../../images/de/25-settings-reminder.png)

## Fortschritt

Der Bereich **Fortschritt** dreht sich um dich: was heute ansteht und woran du gerade arbeitest. Er zeigt die heutige
Wiederholung, je eine Zeile mit eigenem Knopf für jede Art von Inhalt mit wartenden Karten; an einem Tag, an dem
nichts wartet und du noch nicht gelernt hast, führt **Zur Bibliothek** zu den Inhalten.

![Fortschritt](../../images/de/12-progress.png)

Unter der Wiederholung zeigt der Fortschritt:

- **Offene Übung**, solange eine nicht beendet ist: wie viele Karten sie noch hat, **Fortsetzen**, um weiterzumachen,
  und **Beenden**, um sie zu schließen. Es ist immer nur eine Übung offen: Startest du eine andere (Schwachstellen, die
  heutigen neuen Wörter noch einmal), fragt wörds, ob du die offene fortsetzen oder an ihrer Stelle die neue beginnen
  willst.
- **Gelernt nach Lektionen**: was du schon gelernt hast, zum Üben (siehe [Gelernt nach Lektionen](#gelernt-nach-lektionen)).
- **Artikel üben**, wenn deine Pakete Nomen haben (siehe [Artikel üben](#artikel-üben)).
- **Schwierige Wörter**: Wörter, die du dreimal oder öfter vergessen hast, nachdem du sie schon konntest. Tippe auf
  die Karte, um sie zu sehen. Im Menü (⋮) eines Worts kannst du es **bearbeiten** (ein Wort eines installierten Pakets
  bearbeitest du in einer Kopie des Pakets, die deinen Fortschritt übernimmt) oder seinen **Fortschritt zurücksetzen**, um es von vorn
  zu lernen. Ein Wort verschwindet aus der Liste, sobald du es drei Wochen lang behältst. In der Bibliothek, im Editor
  und auf der Antwortseite einer Karte sind diese Wörter als **Schwierig** markiert.
- **Coins**, im Kindermodus (siehe [Kindermodus und Coins](#kindermodus-und-coins)).
- **Lernpläne**, wenn du welche hast: wie viele neue Karten jeder noch hat und wann er fertig ist. Ein Tipp öffnet den
  Plan (siehe [Lernpläne](#lernpläne)).

![Schwierige Wörter](../../images/de/26-difficult-words.png)

## Gelernt nach Lektionen

Im Bereich **Fortschritt** steht unter der heutigen Wiederholung **Gelernt nach Lektionen**: alles, was du schon
gelernt hast, Lektion für Lektion, damit du es ohne Lernplan üben kannst. Die Liste entsteht von selbst: Ein
Wort gilt als gelernt, sobald du es einmal beantwortet hast, egal wie du es bewertet hast. Lektionen, in denen du noch
nichts gelernt hast, fehlen, ebenso die Wörter einer Lektion, die du noch nicht gelernt hast.

- **Welches Paket.** Es gilt das Paket und die Art von Inhalt, die in der Bibliothek gewählt sind; bei mehreren
  wechseln die Chips oben, und die Bibliothek wechselt mit.
- **Was du gelernt hast.** Zum Beispiel *38 Wörter gelernt, von 120 im Paket*, mit einem Balken ihrer
  [Stufen](#statistik).
- **Alles üben** fragt alles Gelernte ab, in Runden zu 40 Karten, die unsichersten zuerst. Für die nächste
  Runde tippst du danach wieder darauf.
- **Lektionen.** Jede sagt, wie viel du von ihr gelernt hast (*12 von 15 gelernt*). Hake mehrere an, um sie zusammen
  zu üben: Die Leiste unten nennt, wie viele Lektionen und Wörter angehakt sind, **Üben** startet, **✕**
  hebt die Auswahl auf. Ein Tipp auf die Lektion selbst öffnet sie.

Vor dem Start zeigt wörds, wie viele Wörter und Karten drankommen und wie lange es etwa dauert. Du wählst die Richtung
(oder beide) und ob du umdrehst oder tippst. Eine Karte, die du bisher nur in der anderen Richtung beantwortet hast,
kommt auch in dieser dran; solche Karten zählen zu den neuen Karten von heute, und wörds sagt vorher, wie viele es
sind. Die Antworten zählen wie bei jeder Übung für deine Wiederholungen; es ist immer nur eine Übung offen (siehe
[Fortschritt](#fortschritt)).

![Gelernt nach Lektionen mit zwei angehakten Lektionen](../../images/de/66-my-progress.png) ![Gelerntes üben](../../images/de/68-go-over.png)

**Die Seite einer Lektion** hat zwei Tabs, wenn die Lektion gelernte Verben hat, die ein Verbpaket des Sprachpaars
konjugiert; sonst nur den ersten:

- **Wörter** zeigt alle gelernten Wörter der Lektion, auch die Verben, mit ihrer Stufe in jeder Richtung; ein Tipp
  öffnet die Details. Darüber fragt **Lektion üben** sie alle ab, in jeder Richtung, und **Artikel üben** übt
  nur die gelernten Nomen der Lektion (siehe [Artikel üben](#artikel-üben)).
- **Verben** zeigt die gelernten Verben. Ein Tipp auf ein Verb zeigt alle seine Formen; **Formen üben** startet eine
  Sitzung mit diesen Verben im Verbpaket. Willst du nur einige üben, hake sie an: Unten erscheint eine Leiste, deren
  **Diese üben** nur die angehakten Verben übt. Unter **Reihenfolge** listest du die Verben wie in der Lektion, von
  A bis Z oder von Z bis A; wörds merkt sich deine Wahl für alle Lektionen.

Jeder Tab behält seine Stelle in der Liste, auch wenn du ein Wort oder ein Verb öffnest und zurückgehst.

![Die Seite einer Lektion](../../images/de/67-learned-lesson.png)

Im Kindermodus gibt es beim Wiederholen des Gelernten nur für die Karten Coins, die zu Beginn fällig oder wackelig
waren; sichere Wörter immer wieder abzufragen bringt also nichts ein.

## Statistik

Der Bereich **Statistik** zeigt die Zahlen:

- **Deine Woche**: ab dem ersten Tag einer Woche ein Rückblick auf die Woche davor – wie viele Antworten du gegeben
  hast, wie viele davon richtig waren im Vergleich zur Woche davor und wie viele Karten gefestigt wurden. **✕** blendet
  ihn bis zur nächsten Woche aus.
- **Lernstand im Detail**: alle Karten des Sprachpaars danach, wie gut du sie kannst; ein Tipp öffnet die
  ausführliche Statistik weiter unten.
- **Die nächsten 7 Tage**: wie viele Karten an jedem Tag fällig sind; überfällige zählen für heute.
- **Die letzten 12 Wochen**: ein Kalender der Tage, an denen du gelernt hast; je dunkler ein Tag, desto mehr Antworten.
  **Als Liste zeigen** schreibt beide Diagramme als Tabelle aus.
- **Pakete**: für jedes Paket, wie weit du bist. Tippe auf ein Paket, um dieselben Zahlen pro Lektion zu sehen;
  innerhalb einer Lektion kannst du die Details einblenden. Mit den Tasten unter **Richtung** über den Paketen siehst
  du die Zahlen für eine Richtung oder für beide.

![Ausblick und Kalender](../../images/de/14-progress-insights.png) ![Fortschritt eines Pakets](../../images/de/13-progress-pack.png)

| Angabe | Bedeutung |
|---|---|
| **gelernt** | Karten, die du mindestens einmal beantwortet hast |
| **3 Wochen sicher** | Karten, die du auch nach drei Wochen oder mehr noch wüsstest |
| **Fällig** | Karten, die jetzt zur Wiederholung anstehen |
| **Trefferquote** | Anteil der Antworten mit *Gewusst* |

Die ausführliche Statistik zeigt, wie gut du die Karten des aktuellen Sprachpaars kannst und wo sich Üben lohnt. Jede Karte zählt
einmal pro Richtung, denn *la casa* zu erkennen ist etwas anderes, als es selbst zu sagen. Eine Karte steht auf einer
dieser Stufen:

| Stufe | Bedeutung |
|---|---|
| **neu** | Noch nicht abgefragt |
| **lernend** | Abgefragt, aber noch keine Woche sicher |
| **wackelig** | Zuletzt nicht gewusst oder inzwischen wohl vergessen |
| **sicher** | Seit einer Woche oder länger sicher |
| **gefestigt** | Seit drei Wochen oder länger sicher und dreimal hintereinander gewusst, oder mit **Kann ich** markiert; die selbst markierten Karten werden eigens genannt („davon 4 selbst markiert“) |

Die ausführliche Statistik hat drei Reiter:

- **Lernstand**: alle Karten als ein Balken der Stufen, darunter jedes Paket mit seinen Lektionen. Ein Paket sagt
  auch, wann bei deinem Tageslimit alle neuen Karten eingeführt sind. Unter den Paketen vergleicht **Erkennen und
  selbst sagen** die beiden Richtungen, und **Fehler beim Eintippen** zeigt, was bei getippten Antworten der letzten
  90 Tage nicht stimmte: falsch, Tippfehler, Akzente oder Artikel.
- **Konjugation** (mit Verb-Paketen): ein Raster aus Zeiten und Personen. Jedes Feld zeigt, wie oft diese Form
  richtig war; je blasser es ist, desto mehr lohnt sich Üben. Darunter die Verben, die am häufigsten falsch waren.
- **Verlauf**: richtige Antworten pro Woche, gefestigte Karten im Lauf der Zeit, der Kalender der Lerntage und der
  Ausblick auf die nächsten sieben Tage.

![Lernstand](../../images/de/60-statistics.png) ![Zeiten und Personen](../../images/de/61-statistics-conjugation.png)

![Verlauf](../../images/de/62-statistics-history.png)

Jedes Diagramm hat **Als Liste zeigen**, um seine Zahlen als Tabelle zu lesen; Screenreader hören eine Zusammenfassung.

Ein Tipp auf eine **Lektion** zeigt ihre Karten mit der Stufe in jeder Richtung. Ein Tipp auf eine Karte zeigt ihre
Details: wann sie wieder drankommt, wie wahrscheinlich du sie heute noch weißt, wie lange sie sitzt, eine
**Vergessenskurve** für die nächsten zwei Monate und jede Antwort, die sie bekommen hat. Dort kannst du sie mit
**Kann ich – seltener abfragen** markieren, ihre **Antworten vergessen**, um sie neu zu lernen, oder sie
**bearbeiten**, wenn sie eins deiner eigenen Wörter ist.

![Die Karten einer Lektion](../../images/de/64-lesson-cards.png) ![Die Details einer Karte](../../images/de/65-card-detail.png)

Bei den Karten einer Lektion öffnet **Im Fortschritt üben** diese Lektion unter
[Gelernt nach Lektionen](#gelernt-nach-lektionen), und **Plan** beginnt einen [Lernplan](#lernpläne) mit ihr. Ein Lektionsziel aus einer
früheren Version ist zu so einem Plan geworden.

## Schwachstellen üben

**Schwachstellen üben** startet eine Sitzung nur mit den Karten, die es nötig haben. Du öffnest es mit dem Knopf unten
in der Statistik, mit **Diese üben** bei den schwierigen Wörtern
oder mit einem Tipp auf ein Verb, eine Fehlerart oder **Schwächste Formen üben** in der Statistik.

![Schwachstellen üben](../../images/de/63-practise-weak-spots.png)

Wähle, woher die Karten kommen – jeweils mit der Zahl der Karten:

- **Wackelig**: zuletzt nicht gewusst oder inzwischen wohl vergessen.
- **Zuletzt falsch**: in den letzten sieben Tagen falsch beantwortet.
- **Schwierig**: die [schwierigen Wörter](#fortschritt).
- **Zögerlich**: gewusst, aber im Schnitt erst nach acht Sekunden oder mehr.
- Die Quelle, für die du es geöffnet hast: ein Verb, eine Fehlerart oder die schwächsten Formen des
  Konjugationsrasters.

Jede Richtung eines Wortes zählt als eigene Karte. Ein Wort, das in beiden Richtungen schwierig ist, sind also zwei
Karten. Ist **Schwierig** gewählt, stehen beide Zahlen darunter, zum Beispiel „28 Wörter · 32 Karten“.

Dann wählst du, wie viele Karten höchstens (10, 20 oder 40), die Richtung und ob du umdrehst oder eintippst. Die Karten,
die du am ehesten vergessen hast, kommen zuerst. Die Sitzung läuft wie jede andere, und ihre Antworten zählen für deine
Wiederholungen.

## Artikel üben

**Artikel üben** fragt nur nach dem Artikel von Nomen: *casa* – heißt es *il*, *lo*, *la* oder *l'*? Du findest es in
der Bibliothek unter *Wortschatz* (**Artikel üben** unter dem Hauptknopf, für das gewählte Paket) und im Fortschritt
(für alle Pakete des Sprachpaars), sobald es mindestens fünf Nomen mit ihrem Artikel gibt. Willst du nur einige Nomen
üben, hake sie an: Der kleine Knopf mit dem Hut neben **Lernen** fragt nur die angehakten Nomen und überspringt andere
Wörter.

![Artikel üben](../../images/de/27-articles.png) ![Ein falscher Artikel](../../images/de/28-articles-wrong.png)

Eine Runde hat bis zu 20 Nomen. Nach einer richtigen Antwort folgt das nächste Nomen von selbst; nach einer falschen
zeigt wörds den richtigen Artikel, bis du auf **Weiter** tippst, und fragt das Nomen am Ende der Runde noch einmal. Die
Nomen einer Runde kommen in gemischter Reihenfolge, und die nächste Runde enthält die Nomen, die falsch waren.

Das Artikeltraining ändert weder deinen Plan noch die heutige Wiederholung, aber seine Antworten zählen im Kalender.

## Kindermodus und Coins

Der Kindermodus macht wörds für Schulkinder motivierender. Er ist aus, bis du ihn unter
[Einstellungen](#kindermodus) → **Kindermodus** einschaltest.

![Der Kindermodus in den Einstellungen](../../images/de/50-kid-settings.png) ![Jubel fürs Üben](../../images/de/51-kid-cheer.png)

- **Verspieltes Aussehen**: rundere Formen, kräftigere Farben, größere Knöpfe und Wörter, freundlichere Texte.
- **Jubel**: Alle paar geübten Karten (5, sofern du nicht 3, 10, 15 oder 20 wählst) feiert eine kurze Animation das:
  Konfettiregen, ein wachsendes Herz, ein Faustgruß, ein Daumen hoch, ein Stern, ein Muskel oder eine Konfettikanone.
  Ob ein Wort gewusst war, spielt keine Rolle: Beim Umdrehen bewertet sich ein Kind selbst, also darf ein ehrliches
  „Nicht gewusst“ nichts kosten. Die nächste Karte lässt sich sofort beantworten. Mit reduzierten Animationen blendet
  das Bild nur ein und aus.
- **Coins**: Jeder Jubel bringt einen Coin, und die geschaffte heutige Wiederholung einmal am Tag einen Bonus-Coin.
  Eingetippte Antworten und das Artikeltraining zählen mit. Wird eine Antwort rückgängig gemacht, ist auch ihr Coin
  wieder weg, und frühere Karten lassen sich nicht korrigieren. Coins werden pro Sprachpaar gezählt; die obere Leiste
  zeigt sie.
- **Coins einlösen**: Macht vorher mit deinem Kind aus, was Coins wert sind (zum Beispiel 20 Coins für einen Besuch in
  der Eisdiele). Im Fortschritt zeigt die Karte **Coins**, wie viele Coins zum Einlösen da sind und wie viele an jedem
  Tag dazukamen. Tippe auf **Coins einlösen**; ein Elternteil bestätigt mit Displaysperre oder Fingerabdruck (ohne Displaysperre öffnet
  es sich direkt). Dann wähle die Anzahl und bestätige. Eingelöste Coins bleiben im Diagramm
  sichtbar, aber grau, die ältesten zuerst; die große Zahl zeigt immer, was noch übrig ist.

![Das Ende einer Lerneinheit im Kindermodus](../../images/de/52-kid-summary.png) ![Coins im Fortschritt](../../images/de/53-kid-coins.png)

![Coins einlösen](../../images/de/54-kid-redeem.png) ![Den Kindermodus ausschalten](../../images/de/55-kid-off.png)

Manche Teile von wörds sind für Eltern und bleiben im Kindermodus verborgen: die Liste der schwierigen Wörter, GitHub-Quellen, Pakete anlegen und
ändern (Editor und Foto-Import), Pakete löschen und [Lernpläne](#lernpläne) anlegen oder ändern (Pläne wirken weiter).
Auch die ausführliche [Statistik](#statistik) bleibt verborgen, außer du schaltest **Statistik zeigen** ein; dann zeigt
sie, was dein Kind schon kann, als eine große Zahl und Sterne für jede Lektion; Fehler, das Konjugationsraster und
**Kann ich** bleiben weg.

Wenn du den Kindermodus ausschaltest, fragt wörds, was mit den Coins passieren soll: **Coins und Statistik
behalten** (sie sind wieder da, wenn der Modus wieder eingeschaltet wird) oder **Coins und Statistik löschen** für alle
Sprachpaare. Den Lernfortschritt zurückzusetzen behält die Coins.

## Sprachpakete

Alle Inhalte kommen in Sprachpaketen. Du öffnest sie über das Paket-Symbol in der Bibliothek oder über
**Einstellungen → Sprachpakete**.

![Installierte Pakete](../../images/de/30-packs-installed.png) ![GitHub-Quellen](../../images/de/31-packs-github.png)

**Installiert** listet deine Pakete nach Sprachpaar, mit Version (eigene Pakete haben keine, in der Nähe empfangene zeigen die Version der anderen Seite, bis du sie änderst) und Herkunft (*Mitgeliefert*, *Importierte Datei*
oder *GitHub*).

- **Datei importieren** installiert oder aktualisiert ein Paket aus einer `.linguapack`-Datei, zum Beispiel aus
  deinen Downloads.
- **Ausblenden** im Menü eines Pakets (⋮) nimmt es aus der Bibliothek, der heutigen Wiederholung, dem Fortschritt und
  dem Artikel-Üben, zum Beispiel eine mitgelieferte Sprache, die du nicht lernen willst. Das Paket bleibt in dieser
  Liste, markiert als *Ausgeblendet*; **Einblenden** holt es mit deinem Fortschritt zurück. Ein ausgeblendetes Paket
  bleibt ausgeblendet, wenn wörds oder das Paket aktualisiert wird.
- **Entfernen** im Menü löscht ein importiertes Paket. Dein Lernfortschritt bleibt erhalten und ist wieder da, wenn du
  das Paket erneut installierst. Mitgelieferte Pakete lassen sich nicht entfernen, weil jedes App-Update sie
  zurückbringt; blende sie stattdessen aus.

**GitHub** installiert Pakete aus GitHub-Repositorys, die ein Paketverzeichnis (`lingua-index.json`)
veröffentlichen:

1. Tippe auf **Quelle hinzufügen** und gib Inhaber und Namen des Repositorys ein. Du kannst auch einen GitHub-Link
   in das Feld Inhaber einfügen. Branch und Ordner sind optional.
2. Für ein **privates** Repository fügst du ein Fine-grained-Zugriffstoken hinzu, das nur Lesezugriff auf die
   Inhalte dieses Repositorys hat. wörds speichert es verschlüsselt, mit einem Schlüssel, der dein Gerät nie
   verlässt. Ein gespeichertes Token anzeigen, ersetzen oder löschen geht nur mit Fingerabdruck, Gesicht oder
   Displaysperre.
3. Speichere. wörds zeigt die Pakete, die das Repository anbietet. Tippe auf **Installieren**.

![Eine GitHub-Quelle hinzufügen](../../images/de/32-source-editor.png) ![Die Pakete einer Quelle](../../images/de/33-source-index.png)

Einmal am Tag prüft wörds im WLAN, ob deine Quellen neue Versionen haben, und zeigt dann **Aktualisieren** an.
Große Downloads laufen mit einer Benachrichtigung im Hintergrund weiter.

**Jedes Paket wird geprüft, bevor etwas gespeichert wird.** Eine beschädigte Datei, ein Paket, das nicht zu seiner
Prüfsumme passt, oder Inhalt, der gegen die Regeln verstößt, wird abgelehnt, und wörds sagt dir, warum. Auf
deinem Gerät ändert sich dann nichts.

![Ein manipuliertes Paket wird abgelehnt](../../images/de/34-pack-rejected.png)

## Eigene Pakete

Erstelle ein Paket mit deinen eigenen Wörtern, zum Beispiel den Vokabeln deines Lehrbuchs, und lerne damit wie mit
jedem anderen Paket.

![Der Paket-Editor](../../images/de/40-editor.png) ![Ein Wort hinzufügen](../../images/de/41-word.png)

**Ein Paket erstellen.** Tippe in den **Sprachpaketen** auf die Plus-Taste und wähle **Neues Paket** (oder **Neues
Paket aus Foto**, siehe [Wörter aus Fotos](#wörter-aus-fotos)). Gib einen Titel ein, die Sprache, die du kannst, und
die, die du lernst, in welche Richtungen die Karten gelernt werden können (**Beide**, **Erkennen** oder **Bilden**)
und eine Lizenz, dann tippe auf **Erstellen**. Der Editor öffnet sich. Mit **Paket-Einstellungen** im Menü (⋮) oben im Editor
änderst du das alles später; die Sprachen stehen fest, sobald das Paket Wörter enthält.

**Wörter hinzufügen.** Tippe unten auf die Plus-Taste und wähle **Wort hinzufügen**. Ein Wort und seine Übersetzung
genügen. **Speichern und nächstes** lässt die Tastatur offen, so tippst du eine ganze Liste ab. **Mehr Angaben**
ergänzt Wortart, Genus, Plural, einen Beispielsatz und ein Bild; gib dem Bild eine Beschreibung, die Screenreader
vorlesen. wörds weist dich auf ein Wort hin, das schon im Paket ist. Alles wird laufend gespeichert, und du kannst
das Paket sofort lernen.

**Lektionen** gruppieren die Wörter wie die Kapitel eines Lehrbuchs. Du kannst eine Lektion allein lernen, und ihre
Reihenfolge bestimmt, welche neuen Wörter in deiner täglichen Wiederholung zuerst kommen. Mit **Lektionen** oben im
Editor legst du sie an, benennst sie um, sortierst und löschst sie; **Lektion hinzufügen** im Menü der Plus-Taste
unten legt ebenfalls eine an, und die Plus-Taste im Kopf einer Lektion fügt direkt dort ein Wort hinzu.

**Wörter ändern.** Tippe auf ein Wort, um es zu bearbeiten; sein Lernfortschritt bleibt erhalten. **Weitere Optionen
→ Fortschritt zurücksetzen** lässt dich es von vorn lernen, **Wort löschen** entfernt es. Ziehe ein Wort am Griff, um
es umzusortieren, oder über den Kopf einer Lektion hinweg, um es in diese Lektion zu verschieben. Halte ein Wort
gedrückt, um mehrere auszuwählen; die Leiste unten verschiebt sie dann in eine andere Lektion (**In Lektion
verschieben**) oder in eine neue (**Neue Lektion**) oder löscht sie (**Löschen**). Mit TalkBack findest du dieselben
Aktionen im Aktionsmenü jedes Worts und jeder Lektion.

![Ausgewählte Wörter](../../images/de/44-editor-selection.png)

**Ein installiertes Paket bearbeiten.** Installierte Pakete lassen sich nicht ändern. Ihr Menü (⋮) bietet **Zum
Bearbeiten duplizieren**: wörds legt eine bearbeitbare Kopie an, die deinen Lernfortschritt behält, und blendet das
Original aus (*Ausgeblendet*). **Einblenden** holt es zurück. Deine eigenen Pakete sind als *Bearbeitbar*
markiert; ihr Menü hat **Bearbeiten**, **Als Datei exportieren**, **Teilen**, **In der Nähe teilen (experimentell)**, **Duplizieren**, **Ausblenden** und **Löschen**. Importierte Pakete haben außerdem **In der Nähe teilen (experimentell)**, wenn sie Wörter enthalten.

**Exportieren und teilen.** **Als Datei exportieren** speichert dein Paket als `.linguapack`-Datei in einem Ordner
deiner Wahl, **Teilen** schickt es an eine App, und **Alle deine Pakete exportieren** (oben in den Sprachpaketen)
schreibt alle in einen Ordner. Die Lizenz, die du gewählt hast, geht mit der Datei. Wer wörds hat, öffnet die Datei
mit **Datei importieren**; sie kommt als bearbeitbares Paket an. Ist das Paket schon da, wähle **Ersetzen** (Wörter,
die in beiden sind, behalten ihren Lernstand) oder **Beide behalten**.

**Mit jemandem neben dir teilen (experimentell).** Das ist anfangs ausgeschaltet. Beide schalten es unter **Einstellungen →
Experimentell → Pakete in der Nähe teilen** ein und willigen dabei ein: Das Gerät kann dann Verbindungen mit anderen
Geräten aufbauen, und die damit verbundenen Risiken liegen allein bei dir. wörds fragt bei jedem Einschalten erneut. Ist es aus, gibt es keinen Zugang dazu, und wörds nutzt kein Bluetooth.
Du kannst ein selbst erstelltes oder importiertes Paket direkt an jemanden weitergeben, der neben dir
steht, ohne Internet und ohne Konto. Beide Handys brauchen Android 12 oder neuer und eine geöffnete wörds-App. Im
Kindermodus gibt es das nicht.

1. Die empfangende Person öffnet die Sprachpakete, tippt auf **+** und wählt **In der Nähe empfangen (experimentell)**. Ein QR-Code
   erscheint für eine Minute. wörds fragt nach der Berechtigung für Geräte in der Nähe und, falls nötig, danach,
   Bluetooth einzuschalten.
2. Die teilende Person öffnet das Menü (⋮) des Pakets, wählt **In der Nähe teilen (experimentell)**, prüft, was gesendet würde, und tippt
   auf **Code fotografieren**. Die Kamera-App öffnet sich: den Code auf dem anderen Bildschirm fotografieren und das Foto
   bestätigen.
3. Die Handys verbinden sich. Die empfangende Person sieht, was das andere Handy anbietet. Jede tippt auf **Senden** oder
   **Empfangen**; vom Paket fließt nichts, bevor beide das getan haben.
4. Die empfangende Person sieht, was wirklich angekommen ist, und wählt **Paket behalten** oder **Verwerfen**. Ein
   behaltenes Paket ist immer ein neues, bearbeitbares Paket: Es ersetzt keines, das du hast, und dasselbe Paket zweimal
   zu empfangen ergibt zwei Kopien.

Zeige den Code nur der Person, von der du ein Paket möchtest. Er funktioniert einmal. Dein Lernfortschritt und dein Name
bleiben auf deinem Handy. Verlässt du den Bildschirm oder die App, endet der Austausch, und nichts wird behalten. Lässt
sich ein Foto nicht lesen, vermeide Spiegelungen und versuche es noch einmal. Der Austausch läuft direkt von Handy zu
Handy und Ende-zu-Ende-verschlüsselt; so lassen sich eigene und importierte Pakete teilen, keine mitgelieferten. Nur die Wörter eines Pakets gehen mit, und sie kommen als neues, bearbeitbares Paket an; gib ein Paket nur weiter, wenn seine Lizenz das erlaubt. Ein Paket darf höchstens 20 MB
groß sein. Größere Pakete dauern einige Minuten.

Bluetooth nutzt wörds nur auf diesen beiden Bildschirmen, und auf der teilenden Seite erst, wenn das Foto gelesen ist.
Sonst sucht die App nicht und ist auch nicht auffindbar. Hast du Bluetooth dafür eingeschaltet, bleibt es danach an, bis
du es selbst ausschaltest, denn Android lässt Apps das nicht selbst tun.

## Wörter aus Fotos

wörds kann eine gedruckte Wortliste aus Fotos lesen, damit du sie nicht abtippen musst. Der Text wird auf deinem
Gerät gelesen; deine Fotos werden nie hochgeladen.

![Fotos einer Wortliste](../../images/de/42-import-pages.png) ![Die Wörter prüfen](../../images/de/43-import-review.png)

1. Tippe im Editor auf die Plus-Taste und wähle **Aus Foto importieren**. Oder beginne ein Paket mit **Neues Paket
   aus Foto** in den **Sprachpaketen**.
2. **Foto aufnehmen** öffnet deine Kamera-App, **Fotos auswählen** die Fotoauswahl, in der du mehrere Seiten wählen
   kannst. wörds sieht nur die Fotos, die du wählst, und fragt nach keiner Berechtigung. Nimm eine Seite pro Foto
   auf, so gerade und scharf wie möglich.
3. Jede Seite wird gelesen, während du weitermachst; ein seitlich aufgenommenes Foto dreht wörds selbst. Liest sich
   eine Seite schlecht, bietet ihr Menü **Drehen und zuschneiden**: drehe sie und ziehe die Ecken an die Wortliste.
4. Tippe auf ***n* Wörter prüfen**, um sie durchzusehen. Das Foto zeigt einen Rahmen um jedes gefundene Paar; tippe auf
   einen Rahmen, um seine Zeile zu finden, oder auf eine Zeile, um zu sehen, wo sie gelesen wurde. Zeilen mit
   **Schreibweise prüfen** waren schwer zu lesen, und Wörter, die schon im Paket sind, bleiben abgewählt. Tippe auf
   den Stift, um eine Zeile zu berichtigen, wähle ab, was du nicht willst, und tausche mit **Spalten dieser Seite
   tauschen**, wenn Wort und Übersetzung vertauscht sind. Überschriften auf der Seite werden zu Lektionen; **In
   Lektion verschieben …** legt Zeilen in eine andere oder neue.
5. Tippe auf ***n* Wörter importieren**, um die ausgewählten Wörter hinzuzufügen. Die Zusammenfassung zeigt, wie viele Wörter in
   welche Lektionen gingen. **Rückgängig** entfernt sie wieder und bringt dich zurück zur Prüfung.

Du kannst einen Import verlassen und später weitermachen; er wartet, wo du aufgehört hast. **Verwerfen** löscht die
Fotos und alles, was daraus gelesen wurde. Ein Import, der einen Tag liegen bleibt, wird gelöscht.

## Einstellungen

Das Zahnrad oben rechts in Bibliothek, Fortschritt und Statistik öffnet die Einstellungen; der Pfeil zurück führt
dorthin, wo du warst. Die Einstellungen öffnen mit einer Übersicht: Jede Zeile zeigt, wie ein Bereich gerade eingestellt ist, und öffnet ihn
mit einem Tipp. Auf einem Tablet oder aufgeklappten Foldable steht der geöffnete Bereich neben der Übersicht. Alle
Einstellungen gelten für jedes Sprachpaar.

![Einstellungen: die Übersicht](../../images/de/20-settings.png) ![Einstellungen: Lernen](../../images/de/21-settings-learning.png)

### Darstellung und Sprache

- **App-Sprache**: wie im System, oder immer Deutsch oder Englisch.
- **Design**: hell, dunkel oder wie auf deinem Gerät eingestellt.
- **Farbschema**: die Farben deines Hintergrundbilds (ab Android 12), eines von sechs Farbschemata oder eine eigene
  Farbe. Die Farben folgen der Kontrasteinstellung des Systems (ab Android 14).
- **Bilder auf Karten anzeigen** schaltet die Bilder auf Vokabelkarten ein oder aus.
- **Animationen**: wie auf deinem Gerät eingestellt, reduziert oder vollständig.

**Eigene Farbe**: Wähle Farbton und Farbigkeit (oder gib einen Hex-Code ein) und einen Stil. Die Vorschau zeigt das
Ergebnis hell und dunkel.

![Eine eigene Farbe](../../images/de/22-custom-color.png) ![Dunkles Design](../../images/de/16-library-dark.png)

### Lernen

Die Seite hat drei Abschnitte: Antworten, Tägliche Wiederholung und Erweitert.

- **Antworten eintippen**: In der täglichen Wiederholung und beim [Üben von Schwachstellen](#schwachstellen-üben)
  tippst du jede Antwort ein, statt die Karte umzudrehen. Lektionen fragen das beim Start.
- **Fehlende Akzente akzeptieren** lässt eine Antwort, die sich nur in Akzenten unterscheidet, als fast richtig
  gelten; ausgeschaltet ist sie falsch.
- **Fehlenden Artikel akzeptieren** lässt ein Nomen ohne Artikel als fast richtig gelten; ausgeschaltet ist es falsch.

#### Tägliche Wiederholung

- **Wie gründlich**: wie sicher du eine Karte noch können sollst, wenn sie wiederkommt: **Entspannt** (85 %),
  **Normal** (90 %, voreingestellt) oder **Gründlich** (95 %). Gründlicher heißt häufiger wiederholen. Einen genauen
  Wert stellst du unter [Erweitert](#erweitert) ein.
- **Neue Karten pro Tag** und **Höchstens Wiederholungen pro Tag** begrenzen, wie viel die tägliche Wiederholung
  enthält.
- **Tägliche Erinnerung** und ihre **Uhrzeit**: siehe [Erinnerung und Widget](#erinnerung-und-widget).

#### Erweitert

Feineinstellungen, die die meisten nie brauchen.

- **Behalten**: der genaue Wert, 80 bis 97 %; der Abschnitt Tägliche Wiederholung bietet ihn in drei Stufen an.
- **Pfeile zurück und vor**: ob die Pfeile auf einer Karte **Seite für Seite** oder **Karte für Karte** blättern; siehe
  [Zurückblättern und korrigieren](#zurückblättern-und-korrigieren).
- **Gefestigte Karten in Lektionen**: ob eine Sitzung aus der Bibliothek gefestigte Karten **Immer**, als
  **Stichprobe** von einem Fünftel (normal) oder **Nie** abfragt. Die heutige Wiederholung betrifft das nicht; siehe
  [Eine Sitzung starten](#eine-sitzung-starten).

Ganz unten, abgesetzt und rot: **Lernfortschritt zurücksetzen** löscht alle Antworten und Sitzungen, auch die des
Artikeltrainings. Installierte Pakete und die Coins des Kindermodus bleiben. wörds fragt vorher; es lässt sich nicht
rückgängig machen.

### Aussprache

- **Automatisch abspielen** spricht die Antwort, sobald eine Karte umgedreht wird.
- **Lernsprache beim Anzeigen abspielen** spricht die Lernsprache, sobald eine Karte sie auf der Vorderseite zeigt.
- **Sprechtempo** macht die Stimme langsamer oder schneller.
- **Online-Spracherkennung** erscheint nur, wenn du sie für die Abfrage per Sprache erlaubt hast, mit dem Dienst und
  **Zurücknehmen**.

### Kindermodus

- **Kindermodus** schaltet das verspielte Aussehen, den Jubel und die Coins ein oder aus; siehe
  [Kindermodus und Coins](#kindermodus-und-coins).
- **Coin und Jubel alle … Karten**: 3, 5, 10, 15 oder 20 (normalerweise 5).
- **Statistik zeigen**: die ausführliche Statistik im Kindermodus, geöffnet über den Statistik-Tab (normalerweise aus).

### Sprachpakete

Diese Zeile öffnet direkt die [Paketverwaltung](#sprachpakete).

### Experimentell

**Sprachabfrage** bietet beim Start einer Sitzung **Sprechen** als Antwortart an (siehe
[Per Sprache abfragen lassen](#per-sprache-abfragen-lassen-experimentell)). Sie ist anfangs aus.

**Pakete in der Nähe teilen** schaltet das [Teilen mit jemandem neben dir](#eigene-pakete) ein. Es ist anfangs aus. Beim
Einschalten sagt wörds, was das bedeutet: Dein Gerät kann dann über Bluetooth Verbindungen mit anderen Geräten aufbauen,
und die damit verbundenen Risiken liegen allein bei dir. Eingeschaltet wird es nur, wenn du einwilligst, und nach jedem
Ausschalten fragt wörds beim Einschalten erneut.

**Automatisch ausschalten nach** legt fest, wann sich das Teilen von selbst ausschaltet: nach **10**, **30** oder **60
Minuten** (voreingestellt sind 10) oder **Nie**. Die Zeit läuft ab dem Einschalten und beginnt neu, wenn du sie änderst.
Ein laufender Austausch wird noch beendet.

![Einstellungen: die Seite Experimentell](../../images/de/70-settings-experimental.png) ![Die Frage vor dem Einschalten](../../images/de/71-nearby-consent.png)

### Infos

- **Über dieses Projekt** sagt, was wörds ist: ein Hobbyprojekt mit offenem Quellcode unter der Apache-Lizenz 2.0, ohne
  Gewähr und auf eigene Verantwortung. Siehe [Über dieses Projekt](#über-dieses-projekt).
- **Open-Source-Lizenzen** listet die Bibliotheken, mit denen wörds gebaut ist; tippe auf eine, um ihre Lizenz zu
  lesen.
- **Version** zeigt, welche Version von wörds installiert ist.

![Einstellungen: die Seite Infos](../../images/de/72-settings-about.png)

## Tablets und Foldables

Auf großen Bildschirmen wandert die Navigation an die Seite. Die Bibliothek zeigt links die Lektionen und rechts die
Wörter der Lektion, die du antippst. Die GitHub-Quellen zeigen die Liste der Quellen
und die Pakete der gewählten Quelle nebeneinander. Der Paket-Editor zeigt die Wortliste und das Wort, das du
bearbeitest, nebeneinander, die Prüfung eines Foto-Imports die Zeilen und das Foto. Auf einem halb geöffneten Foldable (Tischmodus) liegt die Karte
über dem Knick und die Bewertungstasten darunter – so kannst du mit dem Gerät auf dem Tisch lernen. Solange die
Bildschirmtastatur für eine eingetippte Antwort offen ist, rückt alles über den Knick.

![Die Bibliothek auf einem Tablet](../../images/tablet/de_1_library.png)

## Barrierefreiheit und Datenschutz

- wörds funktioniert mit **TalkBack**, großer Schrift, hohem Kontrast, reduzierten Animationen, Tastatur und
  D-Pad. Auf einer Hardwaretastatur geht **Esc** zurück.
- wörds braucht **kein Konto** und funktioniert **offline**. Ins Internet geht es nur, um mit GitHub zu sprechen,
  und nur, wenn du GitHub-Quellen nutzt. Es gibt keine Werbung und kein Tracking. Fotos von Wortlisten werden auf
  deinem Gerät gelesen und nie hochgeladen.
- Dein Fortschritt, deine Einstellungen und deine eigenen Pakete sind Teil der Sicherung deines Geräts.
  Zugriffstokens nicht: Nach einer Wiederherstellung fragt wörds erneut danach.

## Fragen und Probleme

**Eine Karte hat keinen Ton.** Deinem Gerät fehlt die Stimme der Sprachausgabe für diese Sprache. Tippe in der
Meldung auf der Karte auf **Installieren** oder füge die Stimme in den Sprachausgabe-Einstellungen deines Geräts
hinzu.

**Ein Paket wurde nicht installiert.** Die Meldung sagt, was damit nicht stimmt. Auf deinem Gerät wurde nichts
geändert. Bitte den Autor des Pakets um eine korrigierte Fassung.

**GitHub meldet einen Fehler.** Prüfe deine Verbindung. Bei einem privaten Repository prüfe, ob das Zugriffstoken
noch gültig ist und Lesezugriff auf die Inhalte des Repositorys hat. Ist das Anfragelimit von GitHub erreicht,
sagt die Meldung, wann du es wieder versuchen kannst.

**Wörter aus einem Foto kommen falsch an.** Fotografiere die Seite noch einmal bei gutem Licht, flach und
bildfüllend, oder schneide mit **Drehen und zuschneiden** nur die Wortliste aus. Jede Zeile lässt sich in der
Prüfung berichtigen, bevor etwas importiert wird.

**Ich will kein Italienisch lernen.** Blende die mitgelieferten Italienisch-Pakete aus: **Sprachpakete → ⋮ →
Ausblenden**. Sind alle Pakete ausgeblendet, sagt die Bibliothek das; importiere oder erstelle ein Paket oder blende
eins wieder ein.

**Mir kommen Wörter, die ich sicher kann.** Tippe in einer Sitzung aus der Bibliothek über den Bewertungen auf **Kann
ich – seltener abfragen**; die Karte kommt dann nur noch ab und an. Karten, die du seit Wochen sicher weißt, lassen
Lektionssitzungen ohnehin bis auf wenige aus; **Einstellungen → Lernen → Gefestigte Karten in Lektionen** ändert das.

**Ich will von vorn anfangen.** **Einstellungen → Lernen → Lernfortschritt zurücksetzen** löscht alle Antworten; die Pakete
bleiben installiert.

## Über dieses Projekt

wörds ist ein Hobbyprojekt mit offenem Quellcode unter der Apache-Lizenz 2.0. Es wird ohne Gewähr angeboten: Es gibt keine Zusage, dass die App
fehlerfrei, sicher oder dauerhaft verfügbar ist, und ihre Sicherheit wurde nicht unabhängig geprüft, auch nicht der
Austausch von Paketen in der Nähe. Die Nutzung und die damit verbundenen Risiken liegen in deiner alleinigen
Verantwortung; das gilt auch für Pakete, die du aus Dateien, von GitHub oder von anderen Personen annimmst. Rechte,
die gesetzlich nicht ausgeschlossen werden können, bleiben unberührt.
