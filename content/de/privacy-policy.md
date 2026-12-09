# Datenschutzerklärung für wörds

Stand: 2026-12-09

wörds ist eine Lernkarten-App zum Sprachenlernen, angeboten von anmx, anmx-dev _at_ pm _dot_ me („wir“).

## Kurz gesagt

wörds erhebt keine personenbezogenen Daten. Alles, was du in der App tust, bleibt auf deinem Gerät, es sei denn, du
erlaubst für die Abfrage per Sprache die Online-Spracherkennung, wählst eine Online-Stimme oder lädst ein Paket von einem Link oder einem
GitHub-Repository (siehe unten). Es gibt kein Konto, keine Werbung, keine
Analyse und keine Absturzberichte.

## Daten auf deinem Gerät

- Dein Lernfortschritt (deine Antworten und der daraus berechnete Wiederholungsplan), Lernsitzungen und Einstellungen
- Die Sprachpakete, die du installierst, mit ihren Bildern und Audiodateien
- Die Pakete, die du selbst erstellst oder bearbeitest, mit ihren Wörtern und Bildern
- Während du Wörter aus Fotos importierst: Kopien dieser Fotos, je eine kleinere Vorschau und der daraus gelesene Text
  (siehe unten)
- Die Adressen von Paketen, die du über einen Link oder QR-Code lädst; sie bleiben beim Paket, damit du nach Updates
  suchen und es teilen kannst
- Die GitHub-Quellen, die du hinzufügst, und bei privaten Repositorys dein Zugriffstoken. Das Token wird mit einem
  Schlüssel aus dem sicheren Speicher deines Geräts (Android Keystore) verschlüsselt. Angezeigt wird es nur, nachdem du
  mit deiner Displaysperre bestätigt hast, und es wird nie gesichert.

Du kannst diese Daten jederzeit löschen: den Lernfortschritt in den Einstellungen zurücksetzen, Quellen und Pakete
entfernen oder die App deinstallieren.

## Fotos von Wortlisten

Du kannst mit der Kamera-App deines Geräts ein Foto aufnehmen oder Fotos in der Fotoauswahl des Systems wählen;
wörds sieht nur die Fotos, die du auswählst, und braucht dafür keine eigene Kamera- oder Speicherberechtigung. Den Text liest eine
in die App eingebaute Texterkennung (Tesseract) auf deinem Gerät; die Fotos und ihr Text werden nie hochgeladen.
Solange ein Import offen ist, bewahrt wörds von jedem Foto eine Kopie, eine Vorschau und den gelesenen Text in seinem
privaten Speicher auf, der nicht gesichert wird. Sie werden gelöscht, wenn du den Import abschließt oder verwirfst,
oder nach einem Tag, wenn ein Import liegen bleibt. Nur die Wörter, die du importierst, bleiben in deinem Paket.

## Pakete teilen und exportieren

Wenn du ein selbst erstelltes Paket exportierst oder teilst, schreibt wörds eine Paketdatei und übergibt sie an den
Ort, den du wählst (einen Ordner oder eine App im Teilen-Menü). Was dort damit geschieht, liegt bei dir und dieser
App. Kopien zum Teilen werden nach einem Tag aus dem temporären Speicher der App gelöscht.

## Ein Paket mit jemandem in der Nähe tauschen

Diese experimentelle Funktion ist aus, bis du sie in den Einstellungen einschaltest und einwilligst; wörds fragt bei jedem
Einschalten erneut. Solange sie aus ist, nutzt wörds kein
Bluetooth.

Wenn du und jemand neben dir es möchtet, kann ein selbst erstelltes oder importiertes Paket über Bluetooth direkt von einem Handy zum
anderen gehen. Das geht nur bei geöffneter App, nachdem eine Person einen QR-Code auf dem Bildschirm der anderen
gescannt hat und ihr beide bestätigt. Die Übertragung ist Ende-zu-Ende-verschlüsselt und läuft über keinen Server,
wir erhalten also nichts. Die empfangende Person bekommt Text und Bilder des Pakets, nicht deinen Lernfortschritt und
nicht deinen Namen. Der Code wird auf dem Gerät aus dem Kamerabild gelesen, wie unten beschrieben. Dafür fragt wörds nach der
Berechtigung für Geräte in der Nähe, und erst, wenn ein Austausch beginnt; dein Standort wird nicht genutzt. Während ein
Code angezeigt wird, sendet das Handy ein Bluetooth-Signal mit einer Kennung, die jedes Mal neu ist und nichts über dich
verrät.

## QR-Codes mit der Kamera lesen

Um einen QR-Code zu lesen (einen Paket-Link, eine GitHub-Quelle oder den Code eines Austauschs in der Nähe), zeigt
wörds das Kamerabild in der App. Android fragt nach der Kameraberechtigung, wenn du zum ersten Mal einen Scanner
öffnest, nicht vorher; wörds nutzt die Kamera nur, solange ein Scanner auf dem Bildschirm ist. Das Bild wird auf deinem
Gerät nach dem Code durchsucht. Es wird nie gespeichert, aufgezeichnet oder irgendwohin gesendet. Auf Geräten ohne
Kamera kannst du stattdessen einen Link einfügen.

## Pakete von einem Link laden

Wenn du einen QR-Code mit dem Link zu einem Paket scannst oder einen solchen Link einfügst, zeigt wörds zuerst den
Server, zu dem er führt, und verbindet sich erst, wenn du auf „Laden“ tippst. Dieser Server, betrieben von dem, der das
Paket veröffentlicht hat, erhält dann die technischen Daten der Anfrage, etwa deine IP-Adresse, die Uhrzeit und
„woerds-android“ als App-Namen; kein Konto, keine Cookies und nichts über dein Lernen. Für diese Daten gilt die
Datenschutzerklärung seines Betreibers; wir erhalten sie nicht. Wenn du bei einem Paket von einem Link nach einem
Update suchst, fragt wörds denselben Server erneut. Im Hintergrund geschieht das nie.

## Verbindungen zu GitHub

Abgesehen von Links, die du lädst, verbindet sich wörds nur mit dem Internet, um Sprachpakete aus GitHub-Repositorys
zu lesen, die du selbst hinzufügst. Die App sendet dann Anfragen an GitHub (api.github.com), bei privaten Repositorys mit deinem
Zugriffstoken. GitHub erhält dabei die technischen Daten dieser Anfragen, etwa deine IP-Adresse. Für deren
Verarbeitung gilt das GitHub Privacy Statement
(https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Wir erhalten diese Daten
nicht. Wenn du keine GitHub-Quelle hinzufügst und kein Paket von einem Link lädst, baut die App keine
Internetverbindungen auf.

## Sicherung

Wenn die Sicherung auf deinem Gerät eingeschaltet ist, nimmt Android deinen Lernfortschritt, deine Einstellungen und
deine selbst erstellten Pakete (mit ihren Bildern) in die Gerätesicherung auf. Zugriffstoken, die Medien installierter
Pakete und die Fotos eines offenen Imports sind davon ausgenommen. Die Adressen von Paketen, die du über Links geladen
hast, sind Teil der Sicherung. Sicherungen verwaltet dein Gerät bzw. dein
Google-Konto, nicht wir.

## Abfrage per Sprache

Wenn du dich per Sprache abfragen lässt, nutzt wörds das Mikrofon deines Geräts, und nur, solange eine Sprechrunde auf
dem Bildschirm läuft; sobald du pausierst oder die App verlässt, hört es auf zuzuhören. Android fragt vorher nach der
Mikrofon-Berechtigung.

- Die Spracherkennung deines Geräts macht aus deiner Antwort Text. Standardmäßig läuft sie auf dem Gerät, das Audio
  verlässt es also nicht.
- wörds nimmt das Audio weder auf noch speichert es es. Der erkannte Text wird mit der Lösung verglichen und nur bis zur
  nächsten Karte im Arbeitsspeicher gehalten; er wird nicht gespeichert, auch nicht in deinem Lernverlauf, der nur
  festhält, ob die Antwort richtig war.
- Manche Geräte können eine Sprache nur online erkennen. Dann fragt wörds dich vorher und nennt den Erkennungsdienst,
  den dein Gerät verwendet (zum Beispiel den von Google). Nur wenn du zustimmst, geht das Audio deiner Antworten an
  diesen Dienst, nach dessen eigener Datenschutzerklärung; wir erhalten nichts. Du kannst das jederzeit unter
  Einstellungen › Aussprache zurücknehmen. Im Schulkind-Modus wird die Online-Erkennung nie genutzt.

## Aussprache und Biometrie

Die Aussprache nutzt die Sprachausgabe deines Geräts. Standardmäßig spricht die Stimme, die du in Android eingestellt
hast, und kein Text verlässt das Gerät. In Einstellungen › Aussprache kannst du je Sprache eine andere Stimme wählen.
Wählst du eine Online-Stimme, schickt die Sprachausgabe deines Geräts (zum Beispiel die von Google) den vorgelesenen
Text – Wörter und Sätze deiner Karten, die Sätze der Abfrage per Sprache – an ihren Dienst im Internet. Dafür gilt
deren Datenschutzerklärung; wir erhalten nichts. Vor der ersten Online-Stimme fragt die App einmal nach. Du kannst
jederzeit wieder eine Stimme auf dem Gerät oder „Wie in Android eingestellt“ wählen. Im Schulkind-Modus werden
Online-Stimmen nie genutzt. Den Zugriff auf ein gespeichertes Token bestätigst
du über die Displaysperre oder die biometrische Abfrage deines Geräts; die App erhält dabei keine biometrischen
Daten.

## Kinder

wörds richtet sich nicht an Kinder unter 13 Jahren.

## Änderungen

Wenn sich diese Erklärung ändert, wird die neue Fassung hier mit neuem Datum veröffentlicht.

## Kontakt

anmx, anmx-dev _at_ pm _dot_ me
