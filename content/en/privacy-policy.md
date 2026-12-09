# Privacy policy for wörds

Last updated: 2026-12-09

wörds is a flashcard app for learning languages, provided by anmx, anmx-dev _at_ pm _dot_ me ("we").

## In short

wörds does not collect personal data. Everything you do in the app stays on your device, unless you allow online
speech recognition for being quizzed by voice, pick an online voice, or load a pack from a link or a GitHub repository (see below). There is no account, no advertising, no analytics and no
crash reporting.

## Data stored on your device

- Your learning progress (your answers and the review schedule derived from them), study sessions and settings
- The language packs you install, including their pictures and audio
- The packs you make or edit yourself, with their words and pictures
- While you import words from photos: copies of those photos, a smaller preview of each and the text read from them
  (see below)
- The addresses of packs you load from a link or QR code, kept with the pack to check for updates and to share it
- The GitHub sources you add and, for private repositories, your access token. The token is encrypted with a key
  held in your device's secure hardware (Android Keystore). It is shown again only after you confirm with your
  screen lock, and it is never included in backups.

You can delete this data at any time: reset your learning progress in the settings, remove sources and packs, or
uninstall the app.

## Photos of word lists

You can take a photo with your device's camera app or choose photos in the system photo picker; wörds sees only the
photos you choose. For this it needs no camera or storage permission of its own. The text is read on your device by a text recognition
engine built into the app (Tesseract); the photos and their text are never uploaded. While an import is open, wörds
keeps a copy of each photo, a preview and the text read from it in its private storage, which is excluded from
backups. They are deleted when you finish or discard the import, or after a day if an import is left unfinished.
Only the words you import stay, in your pack.

## Sharing and exporting packs

When you export or share a pack you made, wörds writes a pack file and hands it to the place you pick (a folder, or
an app in the share menu). What happens to it there is up to you and that app. Copies made for sharing are deleted
from the app's temporary storage after a day.

## Exchanging a pack with someone nearby

This experimental feature is off unless you turn it on in the settings and agree; wörds asks each time you turn it on. While it is off, wörds does not use Bluetooth.

If you and someone next to you choose to, a pack you made or imported can go directly from one phone to the other over Bluetooth.
It works only while the app is open, after one of you scans a QR code on the other's screen and both of you
confirm. The transfer is end-to-end encrypted and no server is involved, so we receive nothing. The person receiving
gets the pack's text and pictures, not your learning progress or your name. The code is read from the camera picture on
the device, as described below. For this, wörds asks for the permission for nearby devices, and only when an exchange
starts; it does not use your location. While a code is shown, the phone sends out a Bluetooth signal with an identifier
that is new every time and tells nothing about you.

## Reading QR codes with the camera

To read a QR code (a pack link, a GitHub source, or the code of an exchange nearby), wörds shows the camera picture
in the app. Android asks for the camera permission the first time you open a scanner, not before; wörds uses the
camera only while a scanner is on the screen. The picture is analyzed on your device to find the code. It is never
stored, recorded or sent anywhere. Devices without a camera can paste a link instead.

## Loading packs from a link

When you scan a QR code with a link to a pack, or paste such a link, wörds first shows the server it leads to and
connects only after you tap Load. That server, run by whoever published the pack, then receives the technical data of
the request, such as your IP address, the time, and "woerds-android" as the app name; no account, no cookies and
nothing about your learning. Its operator's privacy policy applies to that data; we receive none of it. When you check
a pack from a link for an update, wörds asks the same server again. It never does so in the background.

## Connections to GitHub

Apart from links you load, wörds connects to the internet only to read language packs from GitHub repositories that
you add yourself. The app
then sends requests to GitHub (api.github.com), with your access token for private repositories. GitHub receives the
technical data of these requests, such as your IP address. Its handling is governed by the GitHub Privacy Statement
(<https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement>). We receive none of this data.
If you add no GitHub source and load no pack from a link, the app makes no internet connections at all.

## Backup

If backup is enabled on your device, Android includes your learning progress, settings and the packs you made
(with their pictures) in your device backup. Access tokens, the media of installed packs and photos of an open
import are excluded. The addresses of packs loaded from links are part of the backup. Backups are managed by your device and your Google account, not by us.

## Being quizzed by voice

When you choose to answer by speaking, wörds uses your device's microphone, and only while a voice round runs on the
screen; it stops listening as soon as you pause or leave the app. Android asks for the microphone permission first.

- The speech recognition of your device turns your answer into text. By default it runs on the device, so the audio
  does not leave it.
- wörds does not record or store the audio. The recognized text is compared with the solution and kept in memory
  only until the next card; it is not saved, not even in your learning history, which notes only whether the answer
  was right.
- Some devices can recognize a language only online. Then wörds asks you first and names the recognition service
  your device uses (for example, Google's). Only if you allow it does the audio of your answers go to that service,
  under its own privacy policy; we receive nothing. You can take this back at any time in Settings › Pronunciation. In kid
  mode the online recognition is never used.

## Pronunciation and biometrics

The pronunciation uses your device's speech output. By default the voice you set in Android speaks, and no text leaves
the device. In Settings › Pronunciation you can pick another voice per language. If you pick an online voice, your
device's speech output (for example Google's) sends the text read aloud – words and sentences of your cards, the
phrases of the voice quiz – to its service on the internet, under its own privacy policy; we receive nothing. The app
asks once before the first online voice. You can go back to a voice on the device or "As set in Android" at any time.
In kid mode online voices are never used. Confirming access to a saved token uses your
device's screen lock or biometric prompt. The app never receives biometric data.

## Children

wörds is not directed at children under 13.

## Changes

If this policy changes, the new version will be published here with a new date.

## Contact

anmx, anmx-dev _at_ pm _dot_ me
