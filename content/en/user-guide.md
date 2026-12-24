# wörds user guide

wörds is a flashcard app for the parts of a language that need daily practice: verb forms and everyday words.
Each card shows one side. You answer in your head, flip the card and grade yourself honestly – or you type the answer
and wörds checks it. wörds then works out when you should see the card again.

wörds works offline, needs no account and shows no ads. It comes with Italian for German speakers (A1 verbs and
120 everyday words); more language packs can be added from a file or from GitHub, and you can make your own,
also from photos of a word list.

This guide describes wörds 3.10.1. The screenshots show the Ocean color scheme, which wörds starts with after
installing; your app may use other colors.

## Getting started

On first start wörds installs its built-in content and shows what you will learn; with several language pairs you
choose one. Tap **Let's go**. You can install more pairs later and switch between them at any time. wörds opens on
**Today**, which offers your first lesson: tap **Study lesson** to begin. Your first three cards explain what to do:
think of the answer, reveal it, and grade yourself honestly.

![The welcome screen](../../images/en/01-onboarding.png) ![Today before your first lesson](../../images/en/35-today-first.png)

The app has three tabs, always reachable from the bar at the bottom (on tablets: at the side):

| Tab | What it is for |
|---|---|
| **Today** | What to do now: sessions left open, today's review, targeted practice and your study plans |
| **Library** | All content of the language pair: packs, lessons and their words; start a lesson here |
| **Progress** | How your learning goes: last week, the stages of your cards, the next days, the detailed statistics |

The app always starts on Today. **Back** from the Library or Progress returns to Today. The tab **Today** shows a number
with the words waiting for today. The **settings** (language, colors, pronunciation, learning, language packs) sit
behind the gear at the top right of each tab.

**Words and forms.** Wherever you decide how much to study, wörds counts in **words**; for verbs it counts each
**form** (a person in a tense), since every form is asked on its own. A word studied in both directions is still one
word. Only the [detailed statistics](#detailed-statistics) count cards, one per direction, and they say so.

## Today

Today answers one question: what should I do now? It shows, from top to bottom:

![Today with today's review](../../images/en/36-today.png) ![Done for today, with the practise-again menu](../../images/en/37-today-done.png)

- **Open sessions.** Each session you left before its last card has a row: *Open session* above its name (a lesson's
  pack, *Today's review* or *Practice*), how many words it has (left), **Continue** and **✕**. **✕** discards it after
  you confirm: it can no longer be continued, and your answers so far stay saved. One session per pack and kind of
  content stays open, and one practice; Today lists them all. A session that does not flip names its answer mode, such
  as *12 words left · Speak*.
- **Today's review.** The card shows how many words and forms wait today (for example *12 words and forms*), how many
  are due for review and how many are new, and about how long it takes. **Study today** starts it; once it is started,
  the button reads **Continue today's review**. See [How today's review works](#how-todays-review-works).
  - With [Speak](#speaking-the-answers-experimental) turned on, **Answer: …** under the button shows the answer mode
    the next session starts in: **Flip**, **Type** or **Speak**. It is the same choice as **Settings → Learning →
    Answer mode**.
  - With more than one kind of content, a row for each one sits above the button, such as **Vocabulary only** and
    **Verb conjugation only**, with *To review: 8 · up to 4 new*. Tap a row to study that kind alone. The rows are
    choices, not parts of the total: as the line under them says, new words and forms share your daily limit. A kind
    you finished today keeps its row, marked *Done for today*, so you still see which kind is left. Once the new words
    of the day are used up, a row says *daily limit for new ones reached*.
  - **+ 10 more new words** (your daily limit) starts a practice with that many new words beyond today's review. Past
    your daily limit, wörds asks first: more new words today mean more reviews in the next days. **Study 10 more**
    goes ahead, **Cancel** lets them wait until tomorrow.
- **Done for today**, once nothing waits and you have studied today, with how many words (and forms) you practised.
  **Practise new again** goes once more through the words you first studied today, across all packs. If you also
  reviewed today, the arrow on the right of the button opens a menu: **Only the 18 new ones**, **All 59 from today** and,
  if you got some wrong today, **The 7 missed today**. If you only reviewed today, the button says **Practise all
  again**. These sessions count for your reviews like any other answer: forgetting a word you already knew moves it
  closer to *difficult*. **+ 10 more new words** is here too.
- **Nothing due right now**, on a day when nothing is due and nothing studied yet. **To the library** leads to new
  content.
- **Get started**, before you have learned anything in the language pair: the first lesson with its pack, how many
  words it brings (as many as your daily limit) and about how long it takes. **Study lesson** starts it right away;
  **Choose another lesson** opens the library.
- **Targeted practice**: **Difficult words**, **Articles**, **Verb forms**, **Numbers** and **Choose what to
  practise**; see [Targeted practice](#targeted-practice) and [Practising numbers](#practising-numbers). A row appears
  only when it has something: difficult words once there are some, articles once the packs have at least five nouns
  with their article, verb forms once you have answered some. **Numbers** is there even before the first lesson.
- **Study plans**: each plan with how many new words it has left and when it will be done, or *Paused* (with a date:
  *Paused · new words from Jan 7*). When a paused plan runs again on its date, *Study plan running again* says so with
  **OK**, even if you open wörds only days later. Tap one to
  change, pause or delete it. **Make a study plan** plans the first pack and kind of content that has no plan yet; it
  is not offered once each has one. See [Study plans](#study-plans).
- **Coins**, in kid mode, with **Trade in** (see [Kid mode and coins](#kid-mode-and-coins)).

On a wide screen Today has two columns: the open sessions and today's review on the left, targeted practice and the
study plans on the right.

If you start a practice while another practice is open, wörds asks first: **Continue the open one**, **Start the new
one** in its place, or **Cancel** to leave both as they are. Your answers so far stay saved either way.

## How today's review works

wörds uses *spaced repetition*: a card you know well comes back after a long break, a card you struggle with comes
back soon. Behind this is FSRS, a modern scheduling method that estimates for each card how likely you are to still
remember it.

Every day wörds puts together **today's review** for the whole language pair:

- words that are due, the ones you are most likely to forget first, and
- a few **new words** from packs you have already started: 10 a day unless you change it under
  [Settings](#learning) → **New words per day**. For verbs each form counts. A new word comes in every direction its
  pack asks.

With a [study plan](#study-plans), the plan decides which new words come and how many. Long reviews are split into
rounds of 20 cards. A review you interrupt waits on Today and can be continued the same day. A review day starts at
4:00 in the morning, so a late evening session still counts for that day. Practising articles and numbers has no
review of its own.

Every answer counts towards your schedule: in a lesson, in a practice and in the review alike.

## Study plans

A study plan spreads a pack over the weeks, so that every day has a portion you can manage. There is one plan per pack
and kind of content (*Vocabulary*, *Verb conjugation*); several can run side by side. Articles have no plan.

Make one with **Make a study plan** on Today or in the library (for the pack and kind of content selected there), or
with **Make a study plan from this lesson** when you start a lesson with options. The plan has three steps:

1. **What do you want to learn?** Choose the lessons and their order. The step says what is counted: words, or each
   form of a verb, and whether each comes in both directions. If everything in the chosen lessons was studied already,
   it says so.
2. **How fast?** Choose the **Time a day**, the **Words a day** or a date to finish by (**Finish by**), and your
   **Study days**.
3. **Your plan**: wörds shows when you will be done, how long the busiest day of each week takes and when each lesson
   starts, and calls the plan **Realistic**, **Ambitious** or **Too much**. It looks at your time and at how many new
   words you can keep up with, because every new word keeps coming back for months. When your time is enough for now
   but the reviews will grow past it later, the plan says so. These are estimates: how much you remember changes the
   reviews. **Save plan** starts it.

![A study plan before it is saved](../../images/en/46-plan-preview.png)

If the plans together need more than your daily limit of new words, the last step offers to raise it. The switch
starts off: without it the plan gets only what the limit allows, and the preview shows the later end date.

With a plan, today's review brings the plan's portion of new words. On a day that is not a study day no new words
come; reviews stay available. If you miss a day, nothing piles up: the portion stays the same and the end date moves.
If a date you chose can no longer be reached, the plan says so, and you decide whether to go faster or pick a new
date. Words you learn in a lesson count towards the plan.

Tap a plan on Today, or the plan line in the library, to **Change plan**, **Pause** or **Delete plan**. Deleting a plan
keeps what you have learned.

**Pause** stops this plan's new words, reviews go on, and the end date moves. Choose **Until I resume** or **Resume on
…** with a date, at the earliest the next review day – for school holidays, say. From that date (from 4 in the morning,
like every review day) the plan brings new words again by itself; the reminder and the widget count them without you
opening wörds. The plan then shows *Paused · new words from Jan 7 · reviews go on*. **Resume** ends the pause at once.

## Targeted practice

**Targeted practice** starts a session with just the words that need it. Open it from Today (**Difficult words**,
**Verb forms** or **Choose what to practise**), with **Targeted practice** at the bottom of the detailed statistics,
with **Practise these** on the list of difficult words, or by tapping a verb, a kind of typing mistake or **Practise
the weakest forms** in the detailed statistics.

![Targeted practice](../../images/en/63-targeted-practice.png) ![Difficult words](../../images/en/26-difficult-words.png)

Under **Words**, choose where they come from – each with its number of words:

- **Shaky**: missed the last time, or probably forgotten by now.
- **Wrong lately**: answered wrong in the last seven days.
- **Difficult**: words you forgot three times or more after you had known them.
- **Slow to answer**: known, but only after eight seconds or more on average.
- **Weakest forms**: the verb forms you get right least often (with verb packs).
- **Learned, not due**: words you have learned, to go over them before they are due.
- The source you opened it for: a verb or a kind of mistake (*Typos*, *Accents*, *Articles*, *Typed wrong*).

Then choose how many words at most (**At most** 10, 20 or 40), the **Direction** (one of the two, or **Mixed**) and
the **Answer**: **Flip**, **Type** or, when turned on, **Speak**. The sheet shows how many words that makes and about how long it takes; tap
**Start**. The words you are least likely to remember come first. The session works like any other, and its answers
count for your reviews. When the words bring more cards because they come both ways, the sheet names both, such as
*20 words · 24 cards · about 3 min*.

**The difficult words.** With **Difficult** chosen, **See the list of difficult words** opens them. From a word's menu
(⋮) you can **Edit** it (a word of an installed pack is [corrected](#correcting-a-word) in place, with your progress),
**Reset progress** to learn it from scratch, or [hide](#hiding-a-word) it (**Hide word**). A word leaves the list once you remember it for three weeks. In the
library, the editor and on the answer side of a card, these words are marked **Difficult**.

At the top, the list says how many difficult words you have and what moved this week, such as *This week: 2 new,
1 back, 3 mastered* (*back* means: mastered once and difficult again). **Over time** shows how many there were in each of the
last eight weeks. Each word shows, per direction, about how long you remember it, such as *lasts about 5 of 21 days*,
with a bar up to the three weeks from which it is no longer difficult. A correct answer helps most when the word is due;
a mistake counts in extra practice too. For the course, wörds goes through your answers: words of hidden packs do not
count, a hidden word leaves the list on the day you hid it, and after **Reset progress** a word starts again.

## Practising articles

**Practise articles** asks only for the article of nouns: *casa* – is it *il*, *lo*, *la* or *l'*? Start it with
**Articles** on Today (all packs of the language pair), with **Practise articles** in the library under *Vocabulary*
(the selected pack), or on a lesson's page (that lesson's nouns), once there are at least five nouns with their
article. To practise only some nouns, choose them in the library: the small button with the article sign asks just
the selected nouns and skips other words.

![Practising articles](../../images/en/27-articles.png)

A round has up to 20 nouns. After a right answer the next noun follows by itself, after 2 seconds or as long as you set under
**Settings › Learning › Show a right answer**; after a wrong one, wörds shows the
right article until you tap **Continue**, and asks that noun once more at the end of the round. The nouns of a round come
in mixed order, and the next round includes the nouns you got wrong.

Practising articles does not change your schedule or today's review, but its answers count in the calendar.

## Practising numbers

**Practise numbers** trains numbers in the language you are learning: hearing them, reading them and forming them
yourself. Open it with **Numbers** on Today under **Targeted practice**. The row is there as soon as wörds knows the
language's number words (Italian so far) – even before your first lesson. Until you finish a round it is marked
**New**; after that it shows what you practised last.

![Setting up numbers practice](../../images/en/70-numbers-setup.png) ![A swapped digit pointed out](../../images/en/71-numbers-round.png)

In the sheet you choose:

- **Direction**: **Listen** – you hear the number and type the digits; **Read** – you read the number word and type
  the digits; **Form** – you see the digits and form the number word. When forming, choose the **Answer**: **Flip**
  (say it aloud, flip the card, grade yourself with **Right** or **Wrong**) or **Type**. Listening needs a voice for
  the language; without one, Read is chosen, and **Install voice** opens the phone's settings.
- **Range**: 0–20, 0–100, 0–1,000, 0–10,000, 0–1,000,000 or **Custom** with **From** and **To** (up to 1,000,000, at
  least five numbers), for example the years from 1900 to 2100.
- **Step**: 1, 10, 100, 1,000, 10,000 or 100,000 – for example only the hundreds (100, 200 … 1,000). A step can be
  chosen when the range holds at least five such numbers; 0 is left out for steps above 1.

The sheet shows how many numbers the round has, about how long it takes and two examples. **Start** begins the round,
and wörds remembers your choice for next time.

A round has 20 numbers (fewer when the range is smaller). Small and large numbers come mixed, along with numbers that
are easily confused, such as 13 and 30 or 16 and 60. When listening, the number plays by itself; **Play** repeats it
and **Slowly** says it more slowly. Type the digits, then tap **Check**. You may group thousands with a period
or a comma (*1.000* or *1,000*). Anywhere else, as in *1.5*, a hint says that only whole numbers are asked for; that does
not count as a mistake.

- The verdict is in the card itself: it turns green, yellow or red, with an icon and title at the top, then the answer
  and your input struck through. The input field is hidden meanwhile; the keyboard stays open. **Check** and
  **Continue** stay above the keyboard.
- Right digits move on by themselves after 2 seconds. Under **Settings › Learning › Show a right answer** you choose 1,
  2 or 3 seconds or **Until “Continue”**: then a right answer also stays until you tap.
- After wrong ones, wörds shows the answer until you tap **Continue** (or ✓ on the keyboard); when the digits are right
  but in another order, it points out the swap.
- A typed number word that only lacks an accent (*ventitre* for *ventitré*) or is written apart counts as **almost
  right**, which counts as right. The **é** button above the buttons inserts the accent.
- **Show answer** gives the number up; it then counts as wrong.

Whatever was not right the first time comes once more at the end of the round. At the end you see how many numbers
were right the first time, and the numbers **Worth another look**. **Another round** goes on with the same choice. If
the voice goes missing during a listening round, **Continue with reading** goes on with the same numbers.

Practising numbers is optional and a category of its own: it does not change your schedule or today's review, and it
does not count towards the daily limit, streak, reminder, widget, study days or the statistics of your words. Its
rounds have their own **Numbers** card in the history of the [detailed statistics](#detailed-statistics). In kid mode
the ranges are 0–20 and 0–100, and numbers earn coins like practising articles.

## Practising dialogues

**Practise dialogues** shows short dialogues for the lessons of a pack that brings some – so far the Italian verb pack,
with three dialogues per lesson. Each dialogue uses only the words and forms of its lesson and earlier lessons; the
lesson's forms are bold. Dialogues are off until you switch them on: in **Settings → Learning → Show dialogues**, or
once with **Switch on** on the **New: practise dialogues** card on Today. **No thanks** hides the card for good.

Once on, open them with **Dialogues** on Today under **Targeted practice** (the row names the next dialogue and says
**New** while a new dialogue of a well-learned lesson waits), with **Practise dialogues** in the library, or with the
**Practise dialogues** card on a lesson's page. The **Dialogues** page lists them by lesson, those whose forms you know
well first. A lesson of which you have learned less than 80 % says **Best after this lesson**; all are open anyway. A
practised dialogue shows when you last practised it.

![The Dialogues page](../../images/en/72-dialogues.png) ![Filling the gaps](../../images/en/73-dialogue-gaps.png)

A dialogue has three stages:

- **Listen**: **Play** reads the dialogue line by line. If the pack says who is a woman and who is a man (as the
  built-in Italian pack does), wörds uses a female and a male voice; if your device has no such voice, the woman speaks
  a little higher and the man a little lower. You pick these voices in Settings › [Pronunciation](#pronunciation) ›
  Voices. Otherwise the second person speaks a little lower. **Translation** shows
  the lines in your language. Afterwards, **Did you get it?** asks one or two things about it. Without a voice
  for the language, the stage is called **Read**, and you tap **Done reading**.
- **Gaps**: some forms of the lesson are missing. The first time, you pick one of three forms; **Hint** shows verb and
  person. **Another round: type the gaps** then has you type them; an answer missing only an accent counts as right. The
  verdict is in the line's bubble: it takes the verdict's color and shows title, answer and your input.
- **Role**: you play one of the two people. The other's last line stands above the task, your line in your language
  below it. **Type** checks your sentence (punctuation, capitals and one typo don't count), **Flip** shows it, and you
  grade yourself with **Right** or **Wrong**. Once checked, the task takes the verdict's color and shows it with the
  answer.

Tap a line or use **Explain words**: a sheet lists all its words with their meaning and where they come from. What you
are looking for in a gap or the role stays **still open** there.

At the end, **Round done** shows how many gaps and lines you knew, and the forms you missed. **Practise these forms**
starts targeted practice with exactly these cards. **Swap roles** plays the dialogue as the other person. Dialogues
change neither your plan nor today's review and don't count for the daily limit, streak or learning days. In kid mode
there is listening, gaps to choose and the role as a choice of three lines, and dialogues earn coins like the article
drill.

## Reminder and widget

**Settings → Learning → Reminder → Daily reminder** sends a notification at the **Reminder time** you choose (19:00 unless you change it),
but only on days when today's review still has words for you. It asks for permission to show notifications when you
turn it on; the notification names no words. Tapping it starts today's review.

The **Today's review** widget for your home screen shows how many words wait in today's review and starts it with one
tap. When you are done for the day, it says so and opens Today. It follows the app's colors.

## The library

The library shows everything you can learn in the current language pair. Each pack is divided into lessons, and each
lesson into entries: a word, or a verb with all its forms.

![The library](../../images/en/08-library.png) ![Choosing entries](../../images/en/02-library-selection.png)

- **Search** finds words and verb forms in the selected pack.
- The **chips** at the top switch between the installed packs, for example *Wortschatz* and *Verben*; a name all
  packs share is left out. Packs with vocabulary come first. A second row of chips appears when a pack holds more than
  one kind of content: *Vocabulary* and *Verb conjugation*. The library remembers the last choice per pack, and shows
  the pack you used last, scrolled to where you were.
- **Practise articles** with the number of nouns stands under the chips for vocabulary (see
  [Practising articles](#practising-articles)).
- The **plan line** under it says **Make a study plan**, or how the plan of the selected pack and chip stands
  (*Study plan: 40 new words left, done by …*). See [Study plans](#study-plans).
- **Lessons** start collapsed: tap a lesson's name to open or close it. wörds remembers which lessons you left open.
  A search opens every lesson with a match. Under the name stands how many words (or verbs) the lesson has.
- Each lesson has a split button. **Study** starts the whole lesson, open or not, with the setup you chose last time;
  the smaller half beside it lets you choose the setup first. The very first time, the setup opens anyway.
- Once you have answered something in a lesson, a line such as *3 of 20 words learned* stands under its name, with a
  bar of the words' [stages](#progress). For verbs it counts forms (*12 of 96 forms learned*). Tap the line for the
  [lesson's page](#the-lesson-page).
- [Hidden words](#hiding-a-word) stay dimmed and marked **Hidden** in their lesson and do not count; a tap tells you
  where to show them again.
- With two or more language pairs installed, tap the pair under the title to switch between them.
- The **package icon** at the top right opens the [language packs](#language-packs).

**Choosing entries.** To study only some entries, tap **Select** at the top, or touch and hold an entry. Ticks appear,
the top bar shows how many you have chosen, and **Select all** in a lesson's header ticks the whole lesson. The button
at the bottom (*Study 3 words*) starts them with your last setup; the small button beside it starts them with options.
**✕** in the top bar, or Back, ends choosing and clears the ticks.

One session per pack and kind of content stays open. If you start a lesson while another session of it is open, wörds
asks first: **Continue** the open one, **Start again** (or **Start anyway** for another lesson), or **Cancel**. Your
answers so far are saved either way.

### The lesson page

A lesson's page shows what you have learned in it: *Learned: 12 words*. **Study lesson** opens the setup for the whole
lesson, as the split button's options do. **Practise articles** practises the lesson's nouns. Below them, each learned
word stands with its stage in each direction; tap one for its [details](#a-cards-details).

![A lesson's page](../../images/en/67-learned-lesson.png)

## Starting a session

The first time, and whenever you start with options, a sheet lets you decide how to practise. wörds remembers your
choice per language pair and starts the next lessons with it:

![The session setup](../../images/en/03-session-setup.png)

- **Direction**: from your language to the learned one (*DE → IT*: you are shown "ich bin" and say "io sono"), the
  other way round, or **Both**.
- **Order** (only with *Both*, under **More options**): **One after the other** asks all cards in one direction first,
  then all in the other. **Alternating** asks each card in the other direction right after it.
- **Tenses** (verbs only): choose which tenses to practise.
- **Answer**: **Flip** the card and grade yourself, or **Type** the answer (see [Typing the answer](#typing-the-answer)).
  wörds remembers your choice for each language pair.
- **Include consolidated cards** appears when some of the chosen cards are *consolidated*: you have known them for
  weeks, or marked them **I know this**. A lesson session leaves them out, apart from a few that come up now and then;
  today's review still asks for them when they are due. Turn the switch on to practise all of them this once. How many
  are left out is set in [Settings](#advanced) → **Consolidated cards in lessons**.

The sheet shows how many words (or verbs) that makes and roughly how long it takes. Tap **Start**. Started from a lesson, the
sheet also offers **Make a study plan from this lesson**.

## Studying a card

A card shows a prompt. Say or think the answer, then tap the card to flip it.

![The front of a card](../../images/en/04-card-front.png) ![The answer](../../images/en/05-card-answer.png)

Below the card is **Reveal answer** (tapping the card turns it just the same). The flipped card shows the question
small above the answer, so you can compare. The grades then appear where **Reveal answer** was; nothing on the screen
moves:

- **Didn't know it**, or swipe the card to the left.
- **Knew it**, or swipe the card to the right.
- **I know this – ask rarely**, the smaller button above them, or swipe the card up. It tells wörds that you know this
  card well: it comes up only now and then from now on. For a moment the next card shows **Marked as known** with
  **Undo** in place of **Reveal answer**, in case it was a slip.

Be honest: wörds plans your reviews from these answers. That is also why you can grade only once the answer is
visible. The card then leaves the way it was graded: green to the right, red to the left, up for **I know this**. In
kid mode there are only **Didn't know it** and **Knew it**.

More on the card screen:

- The **top** shows the lesson and which card of the whole session you are on, for example *Card 12 of 47*. A long
  lesson is asked in rounds of 20 cards; the top still shows only its name. The bar
  below it shows how many you have graded.
- The **speaker** plays the pronunciation with your device's text-to-speech voice, the one you picked for the
  language in Settings › Pronunciation › Voices or in Android. If the voice for the language is missing, wörds offers to install it.
- **Undo** (the arrow at the top right) takes back the last answer. It pulses briefly after each grade so you find
  it; with TalkBack you hear the grade and a hint to it.
- The **pencil** next to **Undo** corrects a mistake in a vocabulary card's word; see
  [Correcting a word](#correcting-a-word).
- The **crossed-out eye** left of the pencil hides a word you do not need; see [Hiding a word](#hiding-a-word).
- The **arrows** at the card's sides go back to earlier cards and forward again; see
  [Looking back and correcting](#looking-back-and-correcting).
- The tag at the top left shows the direction, for example *DE → IT*.
- **✕** closes the session. It stays open, and you can continue it later on Today.

**Vocabulary cards** show the word, and on the answer side its article, plural and an example sentence where the
pack has one. Many words of the built-in Italian pack also have a picture of their meaning. You can turn pictures
off in the settings.

![A vocabulary card with a picture](../../images/en/11-vocabulary-answer.png)

## Looking back and correcting

Every card has an arrow on its left: **back**. With it you can look at the question of the card you just turned, or
at the cards before it. Once you have gone back, an arrow on the right goes **forward** again, up to the card that is
next. A card you have not answered yet never shows the forward arrow.

![An earlier card with its grade](../../images/en/17-browse-earlier.png)

- Normally the arrows go **one side at a time**: the answer, then the question, then the answer of the card before,
  and so on. In [Settings](#advanced) you can choose **one card at a time** instead; then each tap shows an
  earlier card's question, and tapping the card turns it.
- A tap on a turned card also shows its question again.
- The top shows the number the earlier card had in the session, the card how you graded it. **Graded it wrong?** Tap the other
  grade (for typed answers: *Wrong*, *Almost* or *Right*). wörds corrects it in your progress; the session stays where
  it is.
- Looking back does not change the card that is next: if you said *Didn't know it*, that stays, and text you started
  typing is kept.
- After a round and at the end of a session, **Look at the last card** goes back as well.
- With a keyboard, the left and right arrow keys do the same.

In **kid mode** earlier cards can be looked at, but not changed. **Undo** still takes the last answer back, but it
cannot turn *Didn't know it* into *Knew it*: once the answer has been seen, a card can only get the same or a lower
grade again.

## Correcting a word

Found a mistake in a pack, a wrong translation or a typo? Tap the **pencil** (*Correct word*) at the top of a
vocabulary card. The word opens on a page of its own with all its text: the word, the translation, hints, part of
speech, gender, plural and the example sentence. Change what is wrong and tap **Save**; the session goes on with the
same card, now with your text. Your progress stays.

![Correcting a word](../../images/en/76-correct-word.png)

- The correction is yours: it replaces the pack's text on this device and **stays when the pack is updated**. When an
  update already has your text, or no longer has the word, wörds drops your correction by itself.
- **More options → Restore original** brings the pack's text back.
- You can also correct a word from the [list of difficult words](#targeted-practice) and from a
  [card's details](#a-cards-details) (**Edit**). Words of your own packs open in the [editor](#your-own-packs).

**Send your corrections to the pack's author.** A pack with corrections has **Merge N corrections into the pack** in
its menu (⋮) under [Language packs](#language-packs). wörds makes a copy of the pack with your corrections and a
higher version, which you choose (the next one is suggested), and opens the share menu, for example to send it to
the author. The pack installed on your device stays as it is, with your corrections. A pack you imported from a file,
a link or GitHub before wörds 3.6.0 needs to be imported once more first; wörds tells you.

![Merging corrections into the pack](../../images/en/77-merge-corrections.png)

## Hiding a word

Some words you do not need, for example an article on its own or a word you will never use. Tap the **crossed-out
eye** (*Hide word*) at the top of a vocabulary card and confirm with **Hide**. wörds then no longer asks the word, in
any direction or session, and leaves it out of every count: your progress, today's portion and your study plan. The
session goes on with the next card.

![Hiding a word](../../images/en/78-hide-word.png) ![Hidden words](../../images/en/79-hidden-words.png)

- **I know this or hide?** A word you already know well is better marked **I know this – ask rarely**: it then comes
  back only rarely and counts as consolidated. Hiding is for words you do not want to learn at all.
- What you did stays: your answers so far, your streak, the coins and your progress with the word. If you already
  answered the word in the running session, the answer stays but can no longer be taken back with **Undo**.
- You can also hide a word from the [list of difficult words](#targeted-practice) and from a
  [card's details](#a-cards-details).
- In the [library](#the-library) a hidden word stays in its lesson, dimmed and marked **Hidden**; it cannot be
  selected. When all words of a lesson are hidden, it says *All words hidden* instead of **Study**.
- A hidden word stays hidden when the pack is updated, when you install it again and when you reset your progress.

**Showing a word again.** Only **Settings › Learning › Hidden words** brings a word back. The page lists the words by
pack; **Show again** brings one back (with **Undo** in the message after it), **⋮ → Show all again** all of them. The
word goes on with the progress it had.

In **kid mode** there is no eye; the list can only be looked at, and only an adult can show words again.

## Typing the answer

With **Answer: Type**, a field takes your answer in the language of the back of the card, and the keyboard switches to
that language where it can. Buttons above the keyboard insert letters it may lack, such as *à* or *è*. Tap **Check**
(or press Enter).

![The check of a typed answer](../../images/en/24-typed-verdict.png)

wörds compares your answer with the solution and says what it found:

- **Correct** counts as known.
- **Almost** – one letter off in a longer word, only the accents (when accepted), the wrong article, or no article
  (when accepted) – counts as *almost known*: the card comes back sooner than a known one, but later than a
  forgotten one.
- **Not quite** counts as not known.

Capital letters, extra spaces and punctuation never matter. Where a solution offers alternatives (*lui/lei è*), each
of them is right, and a subject pronoun the solution starts with may be left out (*sono* for *io sono*). Under the
verdict, the solution shows what was missing or different, and your answer shows what was wrong. All of it is on the
card itself, which turns green, yellow or red with the verdict; the field stays readable, and **Continue** stays above
the keyboard.

If wörds got it wrong, tap **I was right** to count the answer as known. After a right answer, **I know this** in the
same place marks the card as known well. **Show answer** gives up on a card; it then
counts as not known. What you type is never stored.

Typing works in both directions. To start every session that way, choose **Type** under **Settings → Learning → Answer
mode**.

## Speaking the answers (experimental)

Speaking is experimental and off by default: turn it on under **Settings → Experimental → Speak answers**. Only then
can you choose the answer mode **Speak**: under **Settings → Learning → Answer mode** for every session, on Today under
**Study today**, and when you start a lesson or practice for that one. Kid mode has no speaking. A session you started
with it goes on by flipping once you turn it off.

With **Answer: Speak**, wörds quizzes you like another person would: it reads the card aloud, listens to your answer,
tells you whether it is right and moves on to the next card by itself. For verbs it reads the tense too (a German
prompt *"ich mache / tue"* in the present tense is read *"ich mache, tue. Präsens"*).

- At the start wörds says how many questions come (*"Here we go – 20 questions."*), before the last ten and five
  *"10 to go."* and *"5 to go."*, and at the end how many you knew.
- When wörds listens, the phone gives a light vibration and the screen says *Listening – say the answer*. wörds itself
  plays no tones. Say the answer with its article, as you would type it.
- A right answer gets praise (*"Exactly."*, *"Right!"*, *"That's it."*) and wörds moves straight on. After an almost
  right or wrong answer, or *"non lo so"*, wörds says *"Almost"*, *"Not quite"* or *"No problem"* and then the
  solution.
- If wörds may have misheard you, it asks: *"I heard: … Did you mean: …?"* Answer **yes** or **no**.
- What it heard and the solution are on the screen too. **I was right** counts a rejected answer as known.
- You can say or tap the commands **I don't know**, **Again**, **Pause** and **Continue**. While you answer, wörds
  understands them in the language you are learning (such as *"non lo so"*, *"ripeti"*, *"pausa"*); the words are on
  the screen.
- **Flip instead of speaking** under the commands answers the rest of the session by flipping.
- If you do not answer twice, wörds pauses. When you leave the app, it stops listening at once.

Some devices play a short sound of their own when speech recognition starts; that comes from Android, not from wörds.

The first time a round can run, wörds asks for the microphone. If you refused it for good, **Allow the microphone in
the settings** takes you straight to Android's settings. wörds records nothing and stores nothing; what it understood
stays in memory only until the next card. Recognition runs on the device. If the speech model of the language is
missing, wörds offers to download it (Android downloads about 60 MB). If your device can recognize the language only
online, wörds asks first and names the service that would then receive the audio; in kid mode this never happens. If
speaking is not possible, or you would rather not allow something, **Flip instead** answers the rest of the session by
flipping. If your device cannot recognize the language at all, **Always flip** also sets the answer mode of all later
sessions to flip.

## End of a session

Every session asks its cards in mixed order, so you cannot guess a word from the one before it. Where a session asks
both directions – today's review, for example – it first asks every card from your language, then every card the other
way round, each round mixed on its own. A session you continue keeps its order. The cards come in rounds of 20 (a last round under 10
cards joins the one before, so a round has up to 29); each card shows the lesson or verb and tense it belongs to. After each round wörds shows how it went and what comes next. At
the end you see how many words (for verbs, forms) you practised, how many you knew and how many not yet (a word asked in
both directions counts as known when you knew it both ways), per lesson or verb and tense when there was more than one.
If another kind of content still has words for today's review, the summary offers it as the next step.

![The session summary](../../images/en/07-session-complete.png)

**Practise *n* words again** (for verbs, *forms*) starts a short session with just what you did not know, in the
directions you did not know them. **Done** returns to where you started the session.

## Progress

The **Progress** tab shows how your learning goes, for the whole language pair:

![Progress](../../images/en/12-progress.png) ![Outlook and calendar](../../images/en/14-progress-insights.png)

- **Your week**: from the first day of a week, a recap of the week before – how many answers you gave, how many were
  right compared with the week before that, and how many cards became consolidated. **✕** puts it away until next
  week.
- **Detailed statistics**: all cards of the language pair as one bar of [stages](#detailed-statistics), with a legend,
  and with several packs a thin bar per pack that says what is left in it (*12 new · 3 shaky*). Tap it for the
  detailed statistics.
- **See the lessons in the library**: the lessons, with how much of each you have learned, are in the library.
- **Next 7 days**: how many words and forms are due each day. **Today** also holds the words still
  open from earlier days; a line then says how many (*Today: 19 from earlier days, 12 from today*). The Today tab may
  show fewer, because your daily review limit applies there. What today leaves over and new words are not counted in
  the later days.
- **Last 12 weeks**: a calendar of the days you studied; the darker a day, the more answers you gave.

Every chart has **Show as list** to read its figures as a table; screen readers hear a summary.

### Detailed statistics

The detailed statistics show how well you know the cards of the current language pair, and where it pays to practise.
Each card counts once per direction, since knowing *la casa* when you see it is not the same as saying it yourself. A
card is in one of these stages:

| Stage | Meaning |
|---|---|
| **new** | Not answered yet |
| **learning** | Answered, but not remembered for a week yet |
| **shaky** | Missed the last time, or probably forgotten by now |
| **secure** | Remembered for a week or longer |
| **consolidated** | Remembered for three weeks or longer and known three times in a row, or marked **I know this**; the cards you marked yourself are named apart ("4 of them marked by you") |

A word counts as **learned** once you have answered it, however you graded it.

The detailed statistics have three tabs:

- **Learning state**: all cards as one bar of stages, then each pack with its lessons. A pack also says when all its
  new words will have been introduced at your daily limit. Tap a lesson to open its
  [page](#the-lesson-page) in the library. Under the packs, **Recognizing and producing** compares the two
  directions, and **Mistakes when typing** shows what went wrong in typed answers of the last 90 days: wrong, typos,
  accents or articles.
- **Conjugation** (with verb packs): a grid of tenses and persons. Each cell shows how often that form was right; the
  paler it is, the more it is worth practising. Below it, the verbs answered wrong most often.
- **History**: right answers per week, consolidated cards over time, the calendar of study days and the outlook for
  the next seven days. If you have [practised numbers](#practising-numbers), the **Numbers** card comes last: the
  rounds, the numbers right the first time per direction and the last round. Numbers do not count towards your study
  days.

Tap a verb, a kind of mistake or **Practise the weakest forms** to practise just that; **Targeted practice** at the
bottom opens the [sheet](#targeted-practice) with every source.

![Learning state](../../images/en/60-statistics.png) ![Tenses and persons](../../images/en/61-statistics-conjugation.png)

### A card's details

Tap a card on a lesson's page or in the list of difficult words for its details: when it comes up next, how likely
you still know it today, how long it stays remembered, a **forgetting curve** for the coming two months and every
answer it got. There you can mark it **I know this – ask rarely**, **Forget answers** to learn it from scratch,
**Edit** it ([correct](#correcting-a-word) a word of an installed pack) or [hide](#hiding-a-word) the word.

![A card's details](../../images/en/65-card-detail.png)

## Kid mode and coins

Kid mode makes wörds more motivating for school children. It is off until you turn it on in
[Settings](#kid-mode) → **Kid mode**.

![A cheer for practising](../../images/en/51-kid-cheer.png) ![Progress in kid mode](../../images/en/53-kid-coins.png)

- **A playful look**: rounder shapes, brighter colors, larger buttons and words, friendlier texts.
- **Cheers**: every few cards your child practises (5 unless you choose 3, 10, 15 or 20), a short animation
  celebrates it: confetti rain, a growing heart, a fist bump, a thumbs up, a star, a flexed arm or a party popper.
  Whether a word was known does not matter: a child grades themselves when flipping, so an honest "didn't know it"
  must not cost anything. The next card can be answered right away. With reduced animations the picture only fades in
  and out.
- **Coins**: every cheer earns a coin, and finishing today's review earns a bonus coin once a day. Typed answers,
  practising articles and practising numbers count too. Undoing an answer takes its coin back, and earlier cards cannot be corrected. Coins
  are counted per language pair; the top bar shows them.
- **What your child knows**: the Progress tab starts with the coins, then shows one big number – the words your child
  knows well in every direction answered – and stars for each lesson.
- **Trading coins in**: agree with your child beforehand what coins are worth (for example 20 coins for a trip to
  the ice cream parlour). On Today, **Trade in** next to the coins opens Progress, where the **Coins** card shows the
  coins to trade in and the coins per day. Tap **Trade in coins**; a parent confirms with the screen lock or
  fingerprint (without a screen lock it opens directly). Then choose how many and confirm. Coins already traded in stay
  in the chart, greyed out, the oldest ones first; the big number always shows what is left. Without coins there is
  nothing to trade in, and the button waits.

Some parts of wörds are for parents and stay hidden in kid mode: the difficult words, GitHub sources, making and changing
packs (the editor and photo import), correcting words, deleting packs, and making or changing [study plans](#study-plans) (plans keep
working, and Today shows them). The [detailed statistics](#detailed-statistics) are hidden too, unless you turn on
**Show the statistics**; then they show what your child knows already as one big number, and stars for each lesson;
mistakes, the conjugation grid and **I know this** are left out.

When you turn kid mode off, wörds asks what should happen to the coins: **Keep coins and statistics** (they come back
when kid mode is turned on again) or **Delete coins and statistics** for every language pair. Resetting the learning
progress keeps the coins.

## Language packs

All content comes in language packs. Open them from the package icon in the library, or via **Settings → Language
packs**.

![Installed packs](../../images/en/30-packs-installed.png)

**Installed** lists your packs by language pair, with version (your own packs have none; one received nearby shows the other side's version until you change it) and origin (*Built in*, *Imported file*,
*GitHub* or *Link*).

- **Import file** installs or updates a pack from a `.linguapack` file, for example from your downloads.
- **Scan QR code** and **Paste link** load a pack from a web address; see below.
- **Hide** in a pack's menu (⋮) takes it out of the library, Today, the progress and the article practice,
  for example a built-in language you do not want to learn. The pack stays in this list, marked *Hidden*; **Show**
  brings it back with your progress. A hidden pack stays hidden when wörds or the pack is updated.
- **Remove** in the menu deletes an imported pack. Your learning progress is kept and comes back if you install the
  pack again. Built-in packs cannot be removed, since every app update brings them back; hide them instead.

### Packs from a QR code or link

A pack can live anywhere on the web, for example on a course's site or in a GitHub repository. Whoever recommends it
shows you its QR code or sends you the link.

1. In Language packs, tap **+** and choose **Scan QR code**. The first time, wörds asks for the camera; the picture
   stays on your phone and is not stored. Hold the code inside the frame. If you have a link, for example from a chat,
   choose **Paste link** instead.
2. wörds shows which address the pack comes from and asks: **Load** or **Cancel**. Only now does the app connect to
   that server, which sees your IP address while it does, as any website does.
3. You see what the pack holds: title, languages, number of words, license and a few examples. Tap **Install** or
   **Discard**.

The pack then has the origin *Link*. The **QR code icon** in its row shows the code again, so others can load it too,
or lets you copy and share the link. While the sheet is open the screen is fully bright, so the code scans easily.
**Check for update** in the menu asks the server whether there is a newer version; then **Update** appears, and your
progress stays. wörds never asks on its own.

Good to know:

- wörds loads only from `https://` addresses of public servers, not from your home network and not from addresses with
  a user name or password.
- A link can only add a new pack or update the pack that came from this very link. It never replaces a built-in pack,
  one installed another way, or one of your own.
- A pack someone made in wörds becomes a new pack of yours that you can edit.
- If you scan a shared code with your normal camera app, the browser opens and only downloads the file. Then use
  **Import file** in wörds, or scan the code in wörds, so the link stays for updates.
- If a link ends with `#sha256=…`, wörds checks that the file is exactly that one.

**GitHub** installs packs from GitHub repositories that publish a pack index (`lingua-index.json`):

1. Tap **Add source** and enter the owner and name of the repository. You can also paste a GitHub link into the
   owner field. Branch and folder are optional.
2. For a **private** repository, add a fine-grained access token with read-only access to that repository's
   contents. wörds stores it encrypted, with a key that never leaves your device. Showing, replacing or deleting
   a saved token requires your fingerprint, face or screen lock.
3. Save. wörds shows the packs the repository offers. Tap **Install**.

wörds checks once a day, on Wi-Fi, whether your sources have new versions, and shows **Update** where one is
available. Large downloads continue in the background with a notification.

Share a source from its menu (⋮) with **Share as QR code**: whoever scans the code in wörds gets **Add source** with
the fields filled in. Share a single pack of a public source from the pack's menu with **Share as QR code**; it arrives
as a link pack. For private repositories the source is always shared, never your token: whoever scans needs access
and a token of their own. Kid mode has neither scanner nor sharing.

**Every pack is checked before anything is stored.** A damaged file, a pack that does not match its checksum or
content that breaks the rules is rejected, and wörds tells you why. Nothing on your device changes in that case.

## Your own packs

Make a pack of your own words, for example the vocabulary of your textbook, and study it like any other pack.

![The pack editor](../../images/en/40-editor.png)

**Create a pack.** In **Language packs**, tap the add button and choose **New pack** (or **New pack from photo**, see
[Words from photos](#words-from-photos)). Enter a title, the language you know and the one you are learning, which
way the cards can be studied (**Both**, **Recognize** or **Produce**) and a license, then tap **Create**. The editor
opens. **Pack settings** in the menu (⋮) of the editor's top bar changes all of this later; the languages are fixed once the pack has
words.

**Add words.** Tap the add button at the bottom and choose **Add word**. A word and its translation are enough. **Save
and add next** keeps the keyboard open, so you can type a whole list. **More details** adds the part of speech,
gender, plural, an example sentence and a picture; give the picture a description, which screen readers read aloud.
A word with a picture shows it as a small thumbnail in the list. wörds points out a word that is already in the pack.
Everything is saved as you go, and the pack can be studied at once.

**Lessons** group the words like the chapters of a textbook. You can study one lesson at a time, and their order
decides which new words come first in your daily review. **Lessons** in the top bar adds, renames, reorders and
deletes them; **Add lesson** in the add button's menu at the bottom adds one too, and the add button on a lesson's
header adds a word right there.

**Change words.** Tap a word to edit it; it keeps its learning progress. **More options → Reset progress** lets you
learn it from the start, **Delete word** removes it. Drag a word by its handle to reorder it, or past a lesson's
header to move it into that lesson. Touch and hold a word to select several; the bar at the bottom then moves them
to another lesson (**Move to lesson**), into a new one (**New lesson**), or deletes them (**Delete**). With
TalkBack, the same actions are in the actions menu of each word and lesson.

**Edit an installed pack.** Installed packs cannot be changed. You correct a wrong word with the pencil while
studying and hide an unneeded one with the eye; both keep the pack with its study plan, dialogues and updates. To
make an own pack from it, choose **Duplicate** in its menu (⋮): wörds makes an editable copy without learning
progress, and the original stays as it is. If an earlier version hid the original when duplicating, deleting the copy
shows it again. Your own packs are marked *Editable*; their menu has **Edit**, **Export to file**, **Share**, **Share nearby (experimental)**,
**Duplicate**, **Hide** and **Delete**. Imported packs also have **Share nearby (experimental)** if they contain words.

**Export and share.** **Export to file** saves your pack as a `.linguapack` file in a folder you choose, **Share**
sends it to an app, and **Export all your packs** (top bar of the language packs) writes all of them into one folder.
The license you chose goes with the file. Anyone with wörds can open the file with **Import file**; it arrives as an
editable pack. If that pack is already there, choose **Replace** (words in both keep their progress) or **Keep both**.

**Share with someone next to you (experimental).** This is off at first. You both turn it on under **Settings → Experimental → Share packs nearby** and agree: your device can then make connections with other devices,
and the risks that come with that are yours alone. wörds asks each time you turn it on. While it is off, there is
no way to it and wörds does not use Bluetooth. You can pass a pack you made or imported directly to someone standing next to you, without
internet or an account. Both phones need Android 12 or later and wörds open. The kid mode does not offer this.

1. The person receiving opens the language packs, taps **+** and chooses **Receive nearby (experimental)**. A QR code appears for one
   minute. wörds asks for the permission for nearby devices and to turn on Bluetooth if needed.
2. The person sharing opens the menu (⋮) of the pack, chooses **Share nearby (experimental)**, checks what would be sent and taps
   **Scan code**. The scanner opens (the first time, wörds asks for the camera): hold the code on the other screen
   inside the frame.
3. Both phones connect. The person receiving sees what the other phone says it offers. Each of you taps **Send** or
   **Receive**; nothing of the pack moves until both have.
4. The person receiving sees what really arrived and chooses **Keep pack** or **Discard**. A kept pack is always a new
   editable pack: it never replaces one you have, and receiving the same pack twice gives two copies.

Show the code only to the person you want a pack from. It works once. Your learning progress and your name stay on your
phone. Leaving the screen or the app ends the exchange, and nothing is kept. If a code is not recognized, avoid reflections,
hold the phone a little further away or turn on the scanner's light. The exchange goes directly from phone to phone, end-to-end encrypted; your own and imported packs can be shared
this way, not built-in ones. Only the words of a pack go along, and they arrive as a new, editable pack; pass a pack on only if its license allows that. A pack can have at most 20 MB. Larger packs take several minutes.

wörds uses Bluetooth only on these two screens, and on the sharing side only once the code has been read. Otherwise
the app neither searches nor can be found. If you turned Bluetooth on for this, it stays on until you turn it off,
because Android does not let apps do that themselves.

## Words from photos

wörds can read a printed word list from photos, so you don't have to type it. The text is read on your device; your
photos are never uploaded.

![Checking the words](../../images/en/43-import-review.png)

1. In the editor, tap the add button and choose **Import from photo**. Or start a pack with **New pack from photo**
   in **Language packs**.
2. **Take photo** opens your camera app; **Choose photos** opens the photo picker, where you can pick several pages.
   wörds sees only the photos you choose and asks for no permission. Take one page per photo, as straight and
   sharp as you can.
3. Each page is read while you go on: a photo that came sideways is turned by itself. If a page reads badly, its
   menu offers **Rotate and crop**: turn it and drag the corners to the word list.
4. Tap **Review *n* words** to check them. The photo shows a frame around each pair found; tap a frame to find its row,
   or a row to see where it was read. Rows marked **Check the spelling** were hard to read, and words already in the
   pack are left unchecked. Tap the pencil to correct a row, uncheck what you don't want, and use **Swap the columns
   of this page** if word and translation came out the wrong way round. Headings found on the page become lessons;
   **Move to lesson…** puts rows into another or a new one.
5. Tap **Import *n* words** to add the checked words. The summary says how many words went into which lessons. **Undo**
   removes them again and takes you back to the review.

You can leave an import and come back later; it waits where you left it. **Discard** deletes the photos and
everything read from them. An import left for a day is deleted.

## Settings

The gear at the top right of Today, the library and Progress opens the settings; the back arrow returns to where you
were. The settings open on an overview: each row shows how an area is set and opens it with a tap. On a tablet or an
unfolded foldable, the open area shows next to the overview. Every setting applies to all language pairs.

![Settings: the overview](../../images/en/20-settings.png) ![Settings: learning](../../images/en/21-settings-learning.png)

### Appearance and language

- **App language** (Android 13 and later): follow the system, or always German, English, Spanish, French,
  Italian, Dutch, Polish, Portuguese (Brazil), Turkish or Ukrainian.
  This is about the menus; what you learn is up to the language pack. This guide comes in German and English.
- **Theme**: light, dark, or as set on your device.
- **Color scheme**: the colors of your wallpaper (Android 12 and later), one of six schemes, or a color of your
  own. Colors follow the system's contrast setting (Android 14 and later). A new install starts with Ocean, the blue
  of the app icon.
- **Show pictures on cards** turns the pictures on vocabulary cards on or off.
- **Animations**: as set on your device, reduced, or full.

**Custom color**: pick a hue and colorfulness (or enter a hex code) and a style. The preview shows the result in
light and dark.

### Learning

The page has six sections: Answers, Dialogues, Daily review, Reminder, Words and Advanced.

- **Answer mode**: **Flip**, **Type** or **Speak** for every session: today's review, study plans,
  [targeted practice](#targeted-practice) and lessons. Lessons and targeted practice can change it for one session
  when they start. **Speak** is greyed out while it is off under Experimental or kid mode is on.
- **Accept missing accents** counts an answer that differs only in accents as almost right; turned off, it is wrong.
- **Accept a missing article** counts a noun without its article as almost right; turned off, it is wrong.
- **Show a right answer** sets how long numbers and articles show a right answer before moving on by themselves: **1**,
  **2** (default) or **3 seconds**, or **Until “Continue”**. After a mistake, the card always waits until you tap
  **Continue**.
- **Show dialogues** switches on [practising dialogues](#practising-dialogues); turned off, dialogues show nowhere.

#### Daily review

- **How thoroughly**: how sure you want to be that you still know a card when it comes back: **Relaxed** (85 %),
  **Normal** (90 %, the default) or **Thorough** (95 %). More thorough means more frequent reviews. An exact value can be
  set under [Advanced](#advanced).
- **New words per day** (10 unless you change it; for verbs each form counts) limits how many new words each day's
  review contains. "+ more new words" on Today brings as many as this limit.

#### Reminder

- **Daily reminder** and, while it is on, the **Reminder time**: see [Reminder and widget](#reminder-and-widget).

#### Words

- **Hidden words** with their number opens the list of words you hid; show them again there. See
  [Hiding a word](#hiding-a-word).

#### Advanced

Fine tuning most learners never need.

- **Remember**: the exact retention, 80 to 97 %; the Daily review section offers it in three steps.
- **Maximum reviews per day**: 50, 100, 200 (the default), 500 or **Unlimited**. With a limit, due words beyond it come
  the next day; with **Unlimited**, all due words come the same day, also after days without studying.
- **Back and forward arrows**: whether the arrows on a card go **one side at a time** or **one card at a time**; see
  [Looking back and correcting](#looking-back-and-correcting).
- **Consolidated cards in lessons**: whether a lesson session asks consolidated cards **Always**, a **Sample** of a
  fifth of them (normally), or **Never**. Today's review is not affected; see
  [Starting a session](#starting-a-session).

At the very bottom, set apart and in red: **Reset learning progress** deletes all answers and sessions, including those
of practising articles and numbers. Installed packs and kid mode coins stay. wörds asks first; it cannot be undone.

### Pronunciation

- **Play automatically** speaks the answer when a card is flipped.
- **Play the learned language when shown** speaks it as soon as a card appears with it on the front.
- **Speech rate** makes the voice slower or faster.
- **Voices** opens the voices of every language of your packs, see below.
- **Online speech recognition** appears only once you allowed it for speaking your answers, with the service and
  **Withdraw**.

**Voices** shows every language of your installed packs, learned and known languages, whichever language pair is
active: the active pair's languages at the top, the others in alphabetical order. If you learn Italian and Spanish,
you pick both voices here without switching the pair. Each choice applies to every pack in that language, in every
language pair. Hidden packs do not count; their choices stay stored and apply again when you bring the pack back.

- **Voice** opens the voices of the speech output for the language. Every row has a sample (▶); tap a voice to use it
  from the next word on, and it plays the sample sentence. **As set in Android** goes back to the voice of the Android
  settings. Voices marked **online** often sound more natural but send the text read aloud to the speech output's
  service; wörds asks once before the first one. Kid mode offers no online voices.
- **Female voice in dialogues** and **Male voice in dialogues** are there for every language a pack teaches, also
  while dialogues are not shown. They pick the voices that read [dialogues](#practising-dialogues) aloud, with the same
  list and samples. **Automatic** uses a fitting voice of your device when wörds knows one (the list names it in
  brackets), otherwise the language's voice, a little higher or lower.

![Settings: pronunciation](../../images/en/74-settings-pronunciation.png) ![Settings: the voices of every language](../../images/en/75-settings-voices.png)

### Kid mode

- **Kid mode** turns the playful look, the cheers and the coins on or off; see [Kid mode and coins](#kid-mode-and-coins).
- **A coin and a cheer every … cards**: 3, 5, 10, 15 or 20 (normally 5).
- **Show the statistics**: the detailed statistics in kid mode, opened from the Progress tab (normally off).

### Language packs

This row opens the [pack management](#language-packs) directly.

### Experimental

These features are still being tried out and may change. The page has two groups.

**Speaking**: **Speak answers** lets you choose **Speak** as the answer mode (see
[Speaking the answers](#speaking-the-answers-experimental)). It is off by default.

**Sharing nearby**: **Share packs nearby** (over Bluetooth and a QR code, not independently reviewed, at your own risk)
turns on [sharing a pack with someone next to you](#your-own-packs). It is off by default. Turning
it on shows what that means: your device can then make connections with other devices over Bluetooth, and the risks that
come with it are yours alone. It only turns on if you agree, and wörds asks again each time you turn it on after turning
it off. The feature needs Android 12 or newer; on older devices the switch is greyed out. While it is off, wörds does
not use Bluetooth. In kid mode the group is greyed out.

**Turn off automatically after** sets when sharing turns itself off: after **10**, **30** or **60 minutes** (10 by
default) or **Never**. The time counts from turning it on and starts again when you change it. An exchange in progress
finishes first.

### About

- **About this project** says what wörds is: an open-source hobby project under the Apache License 2.0, provided without
  warranty, used at your own risk. See [About this project](#about-this-project).
- **Open-source licenses** lists the libraries wörds is built with; tap one to read its license.
- **Version** shows which version of wörds is installed.

## Tablets and foldables

On large screens the navigation moves to the side. Today shows today's review on the left and targeted practice and
the study plans on the right. The library shows the lessons on the left and the words of the lesson you tap on the
right. The GitHub sources show the list of sources and the packs of the selected source side by side. The pack editor
shows the word list and the word you edit side by side, and the review of a photo import the rows and the photo. On a
half-folded foldable (tabletop posture), the card sits above the fold and the grade buttons below it, so you can study
with the device standing on a table. While the on-screen keyboard is open for a typed answer, everything moves above
the fold.

![Library on a tablet](../../images/tablet/en_1_library.png)

## Accessibility and privacy

- wörds works with **TalkBack**, large text, high contrast, reduced motion, keyboards and D-pads. On a hardware
  keyboard, **Esc** goes back.
- wörds needs **no account** and works **offline**. It only goes online to talk to GitHub, and only when you use
  GitHub sources. There are no ads and no tracking. Photos of word lists are read on your device and never
  uploaded.
- Your progress, settings and own packs are part of your device's backup. Access tokens are not: after a restore,
  wörds asks for them again.

## Questions and problems

**Where did the Statistics tab go?** Since 3.0.0 its figures are on the **Progress** tab, and the detailed statistics
open from there. What to study today, targeted practice and the study plans are on **Today**; a lesson's page opens
from the library. Your learning progress, plans, coins and open sessions stay as they were.

**Why are there fewer new words a day than before?** Since 3.0.0 the daily limit counts words, for verbs each form,
no longer each direction of a card. An update halved your limit once, so a day brings the same amount as before.

**A card has no sound.** Your device lacks the text-to-speech voice for the language. Tap **Install** in the message
on the card, or add the voice in your device's speech settings.

**The pronunciation sounds different than expected.** Pick another voice under **Voice** for the language in
Settings › Pronunciation › Voices and listen to it first. Without a choice of your own, wörds speaks with the voice chosen for the language
in your device's text-to-speech settings (usually Settings → Accessibility → Text-to-speech, the gear next to the engine,
then **Install voice data** and the language). Choose another voice there; wörds uses it from the next word on.

**A pack was not installed.** The message says what is wrong with it. Nothing has been changed on your device. Ask
the author of the pack for a corrected version.

**GitHub reports an error.** Check your connection. For a private repository, check that the access token has not
expired and grants read access to the repository's contents. If GitHub's request limit has been reached, the
message says when you can try again.

**Words from a photo come out wrong.** Take the photo again in good light, with the page flat and filling the
picture, or use **Rotate and crop** to frame just the word list. Every row can be corrected in the review before
anything is imported.

**I do not want to learn Italian.** Hide the built-in Italian packs: **Language packs → ⋮ → Hide**. If every pack is
hidden, the library says so; import or create a pack, or show one again.

**I keep getting words I know well.** Tap **I know this – ask rarely** above the grades (or swipe the card up); the
card then comes up only now and then. Cards you know for weeks are left out of lesson sessions anyway, apart from a
few; **Settings → Learning → Consolidated cards in lessons** changes that.

**I want to start over.** **Settings → Learning → Reset learning progress** deletes all answers; the packs stay installed.

## About this project

wörds is an open-source hobby project under the Apache License 2.0. It is provided without warranty: there is no promise that the app is free of
errors, secure or will stay available, and its security has not been independently reviewed, including the exchange
of packs nearby. Using it, and the risks that come with that, are solely your responsibility; this includes packs you
accept from files, from GitHub or from other people. Rights that cannot be excluded by law are not affected.
