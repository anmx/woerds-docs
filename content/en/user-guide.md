# wörds user guide

wörds is a flashcard app for the parts of a language that need daily practice: verb forms and everyday words.
Each card shows one side. You answer in your head, flip the card and grade yourself honestly – or you type the answer
and wörds checks it. wörds then works out when you should see the card again.

wörds works offline, needs no account and shows no ads. It comes with Italian for German speakers (A1 verbs and
120 everyday words); more language packs can be added from a file or from GitHub, and you can make your own,
also from photos of a word list.

This guide describes wörds 2.7.0. The screenshots show the Terracotta color scheme; your app may use other colors.

## Getting started

On first start wörds installs its built-in content and shows what you will learn; with several language pairs you
choose one. Tap **Let's go**. You can install more pairs later and switch between them at any time. Your first three
cards explain what to do: think of the answer, reveal it, and grade yourself honestly.

![The welcome screen](../../images/en/01-onboarding.png)

The app has three areas, always reachable from the bar at the bottom (on tablets: at the side):

| Area | What it is for |
|---|---|
| **Library** | Browse the content and start a session |
| **Progress** | Your own progress: today's review, what you have learned by lesson, difficult words, study plans |
| **Statistics** | How well you know the cards, per pack and lesson, with charts |

The **settings** (language, colors, pronunciation, daily review, language packs) sit behind the gear at the top right
of each area.

## The library

The library shows everything you can learn in the current language pair. The row of chips at the top switches
between the installed packs, for example *Wortschatz* (vocabulary) and *Verben* (verb conjugation); packs with
vocabulary come first, and the library opens on them. Each pack is
divided into lessons, and each lesson into items: a verb with all its forms, or a word.

![The library with today's review](../../images/en/08-library.png) ![Ticked nouns with the button for their articles](../../images/en/09-library-articles.png)

- **Search** finds words and verb forms in the selected pack.
- A second row of chips appears when a pack holds more than one kind of content: *Wortschatz* (vocabulary) and
  *Verbkonjugation* (verbs). Under *Wortschatz*, **Practise articles** sits below the main button once the pack has at
  least five nouns with their article. The library
  remembers the last one per pack, and the next time you open wörds it shows the pack you used last, scrolled to where
  you were.
- The **button under the chips** follows that choice: **Continue …** when a session of it is still open (it picks up
  exactly where you left off), otherwise **Study today**: the cards due for review and new cards up to your daily limit
  (with a [study plan](#study-plans), the plan's portion), or **Practise articles** (see
  [Practising articles](#practising-articles)). When today's review brings no more new cards, **Learn 20 more new
  cards** appears below it; once today's limit is reached, wörds first says that more new cards mean more reviews in
  the next days. The **stop** square next to **Continue …** discards the open session after you confirm: it can no longer be continued, and your answers so far stay saved.
- **Today's review** has its own card only while a lesson session of the chip is open, since the button then
  continues that session (see [Today's review](#todays-review)).
- Lessons start **collapsed**: tap a lesson's name to open or close it. wörds remembers which lessons you left open.
  A search opens every lesson with a match.
- The **▶ button** next to a lesson starts that whole lesson, open or not, with the setup you chose last time. Press
  and hold it to choose the setup first (**Start with options**); the very first time, the setup opens anyway.
- **Make a study plan** under the button plans the selected pack and chip over the coming weeks; see
  [Study plans](#study-plans).
- With two or more language pairs installed, tap the pair under the title to switch between them.
- The **package icon** at the top right opens the [language packs](#language-packs).

To study only some items, tick them. **Select all** ticks a whole lesson; **Clear** at the top removes the
selection. The button at the bottom shows how many items you have chosen and starts them with your last setup; the
small button beside it starts them with options.

One session per pack and kind stays open. If you start a lesson while another session of it is open, wörds asks
first: **Continue** the open one, **Start again** (or **Start anyway** for another lesson), or **Cancel**. Your answers
so far are saved either way.

![Two verbs selected](../../images/en/02-library-selection.png) ![Switching the language pair](../../images/en/15-pair-switcher.png)

## Study plans

A study plan spreads a pack over the weeks, so that every day has a portion you can manage. There is one plan per pack
and chip (*Wortschatz*, *Verbkonjugation*); several can run side by side. Articles have no plan.

Tap **Make a study plan** in the library, or **Plan** on a lesson's cards:

1. **What**: choose the lessons and their order. A card is one question, so a word learned in both directions is two
   cards.
2. **How fast**: choose the time you have a day, the cards a day or a date to finish by, and your study days.
3. **Your plan**: wörds shows when you will be done, how long the busiest day of each week takes and when each lesson
   starts, and calls the plan **Realistic**, **Ambitious** or **Too much**. It looks at your time and at how many new
   cards you can keep up with, because every new card keeps coming back. These are estimates: how much you remember
   changes the reviews.

If the plans together need more than your daily limit of new cards, the last step offers to raise it. The switch starts off: without it the plan gets only what the limit allows, and the preview shows the later end date.

With a plan, the button in the library shows what today holds:

- **Study today**: today's new cards and reviews, in one session.
- **Day off**: on a day that is not a study day no new cards come up; reviews stay available if you like.
- **You reached today's goal!**: today's portion is done. **Practise today's new words again** goes through the cards you first studied today once more.

If you miss a day, nothing piles up: the portion stays the same and the end date moves. If a date you chose can no
longer be reached, the plan says so, and you decide whether to go faster or pick a new date. Cards you learn in a lesson
count towards the plan.

Tap the line under the button, or the plan in Progress, to change, pause or delete it. Pausing stops new cards, reviews
go on; deleting a plan keeps what you have learned.

## Starting a session

The first time, and whenever you start with options, a sheet lets you decide how to practise. wörds remembers your
choice per language pair and starts the next lessons with it:

![The session setup](../../images/en/03-session-setup.png)

- **Direction**: from your language to the learned one (*German → Italian*: you are shown "ich bin" and say
  "io sono"), the other way round, or **Both**.
- **Order** (only with *Both*, under **More options**): **One after the other** asks all cards in one direction first, then all in the other.
  **Alternating** asks each card in the other direction right after it.
- **Tenses** (verbs only): choose which tenses to practise.
- **Answer**: **Flip** the card and grade yourself, or **Type** the answer (see [Typing the answer](#typing-the-answer)).
  wörds remembers your choice for each language pair.

- **Ask consolidated cards too** appears when some of the chosen cards are *consolidated*: you have known them for
  weeks, or marked them **I know this**. A session from the library leaves them out, apart from a few that come up
  now and then; today's review still asks for them when they are due. Turn the switch on to practise all of them
  this once. How many are left out is set in [Settings](#advanced) → **Consolidated cards in lessons**.

The sheet shows how many cards that makes and roughly how long it takes. Tap **Start**.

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
- The **speaker** plays the pronunciation with your device's text-to-speech voice. If the voice for the language is
  missing, wörds offers to install it.
- **Undo** (the arrow at the top right) takes back the last answer. It pulses briefly after each grade so you find
  it; with TalkBack you hear the grade and a hint to it.
- The **arrows** at the card's sides go back to earlier cards and forward again; see
  [Looking back and correcting](#looking-back-and-correcting).
- The tag at the top left shows the direction, for example *DE → IT*.
- **✕** closes the session. It stays open, and you can continue it later from the library.

**Vocabulary cards** show the word, and on the answer side its article, plural and an example sentence where the
pack has one. Many words of the built-in Italian pack also have a picture of their meaning. You can turn pictures
off in the settings.

![A vocabulary card with a picture](../../images/en/10-vocabulary-front.png) ![Its answer side](../../images/en/11-vocabulary-answer.png)

## Looking back and correcting

Every card has an arrow on its left: **back**. With it you can look at the question of the card you just turned, or
at the cards before it. Once you have gone back, an arrow on the right goes **forward** again, up to the card that is
next. A card you have not answered yet never shows the forward arrow.

![An earlier card with its grade](../../images/en/17-browse-earlier.png) ![Correcting a typed answer](../../images/en/18-browse-typed.png)

- Normally the arrows go **one side at a time**: the answer, then the question, then the answer of the card before,
  and so on. In [Settings](#learning) you can choose **one card at a time** instead; then each tap shows an
  earlier card's question, and tapping the card turns it.
- A tap on a turned card also shows its question again.
- The top shows the number the earlier card had in the session, the card how you graded it. **Graded it wrong?** Tap the other
  grade (for typed answers: *Wrong*, *Almost* or *Right*). wörds corrects it in your progress; the session stays where
  it is.
- Looking back does not change the card that is next: if you said *Didn't know it*, that stays, and text you started
  typing is kept.
- After a group and at the end of a session, **Look at the last card** goes back as well.
- With a keyboard, the left and right arrow keys do the same.

In **kid mode** earlier cards can be looked at, but not changed. **Undo** still takes the last answer back, but it
cannot turn *Didn't know it* into *Knew it*: once the answer has been seen, a card can only get the same or a lower
grade again.

## Typing the answer

With **Answer: Type**, a field takes your answer in the language of the back of the card, and the keyboard switches to
that language where it can. Buttons above the keyboard insert letters it may lack, such as *à* or *è*. Tap **Check**
(or press Enter).

![Typing an answer](../../images/en/23-typed-question.png) ![The check](../../images/en/24-typed-verdict.png)

wörds compares your answer with the solution and says what it found:

- **Correct** counts as known.
- **Almost** – one letter off in a longer word, only the accents (when accepted), the wrong article, or no article
  (when accepted) – counts as *almost known*: the card comes back sooner than a known one, but later than a
  forgotten one.
- **Not quite** counts as not known.

Capital letters, extra spaces and punctuation never matter. Where a solution offers alternatives (*lui/lei è*), each
of them is right, and a subject pronoun the solution starts with may be left out (*sono* for *io sono*). Under the
verdict, the solution shows what was missing or different, and your answer shows what was wrong.

If wörds got it wrong, tap **I was right** to count the answer as known. After a right answer, **I know this** in the
same place marks the card as known well. **Show answer** gives up on a card; it then
counts as not known. What you type is never stored.

Typing works in both directions. For today's review, turn it on in **Settings → Learning → Type answers**.

## Being quizzed by voice (experimental)

The voice quiz is experimental and off by default: turn it on under **Settings → Experimental → Voice quiz**. Only
then does the session setup offer **Speak**; a session you started with it goes on by flipping once you turn it off.

With **Answer: Speak**, wörds quizzes you like another person would: it reads the card aloud, listens to your answer,
tells you whether it is right and moves on to the next card by itself. For verbs it reads the tense too (a German
prompt *"ich mache / tue"* in the present tense is read *"ich mache, tue. Präsens"*).

- A short tone tells you that wörds is listening. Say the answer with its article, as you would type it.
- A bright tone confirms a **right** answer. After a wrong one, wörds says the solution.
- If wörds may have misheard you, it says the solution and asks: *"Did you have that?"* Answer **yes** or **no**.
- What it heard and the solution are on the screen too. **I was right** counts a rejected answer as known.
- You can say or tap the commands **I don't know**, **Again**, **Pause** and **Continue**. While you answer, wörds
  understands them in the language you are learning (such as *"non lo so"*, *"ripeti"*, *"pausa"*); the words are on
  the screen.
- If you do not answer twice, wörds pauses. When you leave the app, it stops listening at once.

The first time a round can run, wörds asks for the microphone. It records nothing and stores nothing; what it understood stays in
memory only until the next card. Recognition runs on the device. If the speech model of the language is missing,
wörds offers to download it (Android downloads about 60 MB). If your device can recognize the language only online,
wörds asks first and names the service that would then receive the audio; in kid mode this never happens. If speaking
is not possible, or you would rather not allow something, **Flip instead** answers the rest of the session by flipping.

Speaking is available for lessons and your own selections; today's review keeps flipping or typing.

## End of a session

Every session asks its cards in mixed order, so you cannot guess a word from the one before it. Where a session asks
both directions – today's review, for example – it first asks every card from your language, then every card the
other way round, each round mixed on its own. A session you continue keeps its order. The cards come in rounds of 20; each card shows the lesson or verb and tense it belongs to.
After each round wörds shows how it went and what comes next. At the end you see how many words you knew and how many not yet (a
word asked in both directions counts as known when you knew it both ways), per lesson or verb and tense when there was
more than one. If another kind of content still has cards for today's review, the summary offers it as the next step.

![A finished group](../../images/en/06-group-done.png) ![The session summary](../../images/en/07-session-complete.png)

**Practise *n* words again** starts a short session with just the words you did not know, in the directions you did not know them. **Done** returns to the
library.

## Today's review

wörds uses *spaced repetition*: a card you know well comes back after a long break, a card you struggle with comes
back soon. Behind this is FSRS, a modern scheduling method that estimates for each card how likely you are to still
remember it.

Every day wörds puts together **today's review**:

- cards that are due, the ones you are most likely to forget first, and
- a few **new cards** from packs you have already started (20 a day unless you change it).

You start a review in the library, for the selected pack and chip, or on the **Progress** tab, for one kind of content
across all packs, such as *Wortschatz* or *Verbkonjugation*. Reviews of different kinds can stay open side by side, and
the daily limits count for all of them together. The article practice has no review of its own. A number on the
Progress tab shows how many cards are waiting in total. Long reviews are split into rounds of 20 cards. A review you interrupt can be continued
the same day. A review day starts at 4:00 in the morning, so a late evening session still counts for that day.

Every answer counts towards your schedule: in a normal session as well as in the review.

## Reminder and widget

**Settings → Learning → Daily reminder** sends a notification at the time you choose (19:00 unless you change it),
but only on days when today's review still has cards for you. It asks for permission to show notifications when you
turn it on; the notification names no words.

The **Today's review** widget for your home screen shows how many cards are waiting across all kinds and starts a
review of them with one tap. When you are done for the day, it says so and opens Progress. It follows the app's colors.

![Settings with the reminder](../../images/en/25-settings-reminder.png)

## Progress

The **Progress** tab is about you: what is waiting today and what you are working on. It shows today's review, one
row with its own button for each kind of content that has cards waiting; on a day with nothing waiting and nothing studied
yet, **Go to the library** takes you to the content.

![Progress](../../images/en/12-progress.png)

Below the review, Progress shows:

- **Open practice**, while one is unfinished: how many cards it has left, **Continue** to go on with it, and **End**
  to close it. Only one practice is open at a time: if you start another one (weak spots, today's new words again),
  wörds asks whether to continue the open one or start the new one in its place.
- **Learned, by lesson**: what you have learned, to go over again (see [Learned, by lesson](#learned-by-lesson)).
- **Practise articles**, with nouns in your packs (see [Practising articles](#practising-articles)).
- **Difficult words**: words you forgot three times or more after you had known them. Tap the card to see them. From
  a word's menu (⋮) you can **edit** it (a word of an installed pack is edited in a copy of the pack, which keeps your
  progress), or **reset** it to learn it from scratch. A word leaves the list once you remember it for three weeks.
  In the library, the editor and on the answer side of a card, these words are marked **Difficult**.
- **Coins**, in kid mode (see [Kid mode and coins](#kid-mode-and-coins)).
- **Study plans**, if you have any: how many new cards each has left and when it will be done. Tap one to open it (see
  [Study plans](#study-plans)).

![Difficult words](../../images/en/26-difficult-words.png)

## Learned, by lesson

On the **Progress** tab, below today's review, **Learned, by lesson** lists what you have learned, lesson by lesson, so you
can go over it again without a study plan. It is built by itself: a word counts as learned as soon as you have
answered it once, however you graded it. Lessons with nothing learned yet are left out, and so are the words of a
lesson you have not studied.

- **Which pack.** It shows the pack and kind of content selected in the library; with several, the chips at the top
  switch, and the library follows.
- **What you have learned.** For example *38 words learned, of 120 in the pack*, with a bar of their
  [stages](#statistics).
- **Go over everything** asks everything you have learned, in rounds of 40 cards, the ones you are least sure of
  first. For the next round, tap it again.
- **Lessons.** Each one says how much of it you have learned (*12 of 15 learned*). Tick several to go over them
  together: the bar at the bottom says how many lessons and words you ticked, **Go over** starts, **✕** clears the
  ticks. Tap a lesson itself to open it.

Before it starts, wörds shows how many words and cards it will ask and about how long it takes. You choose the
direction (or both) and whether to flip or type. A card you have only ever answered in the other direction is asked
in this one too; such cards count among today's new cards, and wörds says up front how many there are. The answers
count for your reviews, like any practice; only one practice is open at a time (see [Progress](#progress)).

![Learned, by lesson, with two lessons ticked](../../images/en/66-my-progress.png) ![Going over what you learned](../../images/en/68-go-over.png)

**A lesson's page** has two tabs when the lesson has learned verbs that a verb pack of the language pair conjugates;
otherwise only the first:

- **Words** lists all learned words of the lesson, verbs included, with their stage in each direction; tap one for its
  details. Above them, **Go over the lesson** asks all of them, in every direction, and **Practise articles** practises
  the learned nouns of the lesson only (see [Practising articles](#practising-articles)).
- **Verbs** lists the learned verbs. Tap a verb to see all its forms; **Practise the forms** starts a session of those
  verbs in the verb pack. To practise only some, tick them: a bar appears at the bottom, and its **Practise these**
  practises only the ticked verbs. Under **Order** you list the verbs as in the lesson, from A to Z or from Z to A;
  wörds remembers your choice for every lesson.

Each tab keeps its place in the list, also when you open a word or a verb and go back.

![A lesson's page](../../images/en/67-learned-lesson.png)

In kid mode, going over what you have learned earns coins only for the cards that were due or shaky when it started,
so asking secure words again and again earns nothing.

## Statistics

The **Statistics** tab shows the figures:

- **Your week**: from the first day of a week, a recap of the week before – how many answers you gave, how many were
  right compared with the week before that, and how many cards became consolidated. **✕** puts it away until next
  week.
- **Learning state in detail**: all cards of the language pair by how well you know them; tap it for the detailed
  statistics below.
- **Next 7 days**: how many cards are due each day, overdue ones counted today.
- **Last 12 weeks**: a calendar of the days you studied; the darker a day, the more answers you gave. **Show as list**
  spells both charts out as a table.
- **Packs**: for each pack, how far you have got. Tap a pack to see the same figures per lesson; within a lesson you
  can show its details. The **Direction** buttons above the packs show the figures for one direction or both.

![Outlook and calendar](../../images/en/14-progress-insights.png) ![Progress of one pack](../../images/en/13-progress-pack.png)

| Figure | Meaning |
|---|---|
| **learned** | Cards you have answered at least once |
| **Secure for 3 weeks** | Cards you would still know after three weeks or more |
| **Due** | Cards that are due for review now |
| **Accuracy** | Share of answers marked *Knew it* |

The detailed statistics show how well you know the cards of the current language pair, and where it pays to practise. Each
card counts once per direction, since knowing *la casa* when you see it is not the same as saying it yourself. A card
is in one of these stages:

| Stage | Meaning |
|---|---|
| **new** | Not answered yet |
| **learning** | Answered, but not remembered for a week yet |
| **shaky** | Missed the last time, or probably forgotten by now |
| **secure** | Remembered for a week or longer |
| **consolidated** | Remembered for three weeks or longer and known three times in a row, or marked **I know this**; the cards you marked yourself are named apart ("4 of them marked by you") |

The detailed statistics have three tabs:

- **Learning state**: all cards as one bar of stages, then each pack with its lessons. A pack also says when all its
  new cards will have been introduced at your daily limit. Under the packs, **Recognising and producing** compares
  the two directions, and **Mistakes when typing** shows what went wrong in typed answers of the last 90 days:
  wrong, typos, accents or articles.
- **Conjugation** (with verb packs): a grid of tenses and persons. Each cell shows how often that form was right; the
  paler it is, the more it is worth practising. Below it, the verbs answered wrong most often.
- **History**: right answers per week, consolidated cards over time, the calendar of study days and the outlook for
  the next seven days.

![Learning state](../../images/en/60-statistics.png) ![Tenses and persons](../../images/en/61-statistics-conjugation.png)

![History](../../images/en/62-statistics-history.png)

Every chart has **Show as list** to read its figures as a table; screen readers hear a summary.

Tap a **lesson** to see its cards with their stage in each direction. Tap a card for its details: when it comes up
next, how likely you still know it today, how long it stays remembered, a **forgetting curve** for the coming two
months and every answer it got. There you can mark it **I know this – ask rarely**, **forget its answers** to learn it
from scratch, or **edit** it if it is one of your own words.

![The cards of a lesson](../../images/en/64-lesson-cards.png) ![A card's details](../../images/en/65-card-detail.png)

On a lesson's cards, **Go over in Progress** opens that lesson under [Learned, by lesson](#learned-by-lesson), and **Plan** starts
a [study plan](#study-plans) with it. A lesson goal from an earlier version
has become such a plan.

## Practising weak spots

**Practise weak spots** starts a session with just the cards that need it. Open it with the button at the bottom of
the statistics, with **Practise these** on the difficult words, or by
tapping a verb, a kind of typing mistake or **Practise the weakest forms** in the statistics.

![Practise weak spots](../../images/en/63-practise-weak-spots.png)

Choose where the cards come from – each with its number of cards:

- **Shaky**: missed the last time, or probably forgotten by now.
- **Wrong lately**: answered wrong in the last seven days.
- **Difficult**: the [difficult words](#progress).
- **Slow to answer**: known, but only after eight seconds or more on average.
- The source you opened it for: a verb, a kind of mistake or the weakest forms of the conjugation grid.

A card counts once per direction, so a word that is difficult in both directions is two cards. With **Difficult**
chosen, both numbers stand below the choices, such as "28 words · 32 cards".

Then choose how many cards at most (10, 20 or 40), the direction and whether to flip or type. The cards you are least
likely to remember come first. The session works like any other, and its answers count for your reviews.

## Practising articles

**Practise articles** asks only for the article of nouns: *casa* – is it *il*, *lo*, *la* or *l'*? You find it in the
library under *Wortschatz* (**Practise articles** below the main button, for the selected pack) and in Progress (for
all packs of the language pair), once there are at least five nouns with their article. To practise only some nouns,
tick them: the small button with the cap beside **Study** asks just the ticked nouns and skips other words.

![Practising articles](../../images/en/27-articles.png) ![A wrong article](../../images/en/28-articles-wrong.png)

A round has up to 20 nouns. After a right answer the next noun follows by itself; after a wrong one, wörds shows the
right article until you tap **Continue**, and asks that noun once more at the end of the round. The nouns of a round come
in mixed order, and the next round includes the nouns you got wrong.

Practising articles does not change your schedule or today's review, but its answers count in the calendar.

## Kid mode and coins

Kid mode makes wörds more motivating for school children. It is off until you turn it on in
[Settings](#kid-mode) → **Kid mode**.

![Kid mode in the settings](../../images/en/50-kid-settings.png) ![A cheer for practising](../../images/en/51-kid-cheer.png)

- **A playful look**: rounder shapes, brighter colors, larger buttons and words, friendlier texts.
- **Cheers**: every few cards your child practises (5 unless you choose 3, 10, 15 or 20), a short animation
  celebrates it: confetti rain, a growing heart, a fist bump, a thumbs up, a star, a flexed arm or a party popper.
  Whether a word was known does not matter: a child grades themselves when flipping, so an honest "didn't know it"
  must not cost anything. The next card can be answered right away. With reduced animations the picture only fades in
  and out.
- **Coins**: every cheer earns a coin, and finishing today's review earns a bonus coin once a day. Typed answers and
  practising articles count too. Undoing an answer takes its coin back, and earlier cards cannot be corrected. Coins
  are counted per language pair; the top bar shows them.
- **Trading coins in**: agree with your child beforehand what coins are worth (for example 20 coins for a trip to
  the ice cream parlour). In Progress, the **Coins** card shows the coins to trade in and the coins per day. Tap
  **Trade in coins**; a parent confirms with the screen lock or fingerprint (without a screen lock it opens directly).
  Then choose how many and confirm. Coins already traded in stay in the chart, greyed out, the oldest
  ones first; the big number always shows what is left.

![The end of a session in kid mode](../../images/en/52-kid-summary.png) ![Coins in Progress](../../images/en/53-kid-coins.png)

![Trading coins in](../../images/en/54-kid-redeem.png) ![Turning kid mode off](../../images/en/55-kid-off.png)

Some parts of wörds are for parents and stay hidden in kid mode: the list of difficult words, GitHub sources, making and changing packs (the editor
and photo import), deleting packs, and making or changing [study plans](#study-plans) (plans keep working). The
detailed [statistics](#statistics) are hidden too, unless you turn on **Show the statistics**; then they show what
your child knows already as one big number, and stars for each lesson; mistakes, the conjugation grid and **I know
this** are left out.

When you turn kid mode off, wörds asks what should happen to the coins: **Keep coins and statistics** (they come back
when kid mode is turned on again) or **Delete coins and statistics** for every language pair. Resetting the learning
progress keeps the coins.

## Language packs

All content comes in language packs. Open them from the package icon in the library, or via **Settings → Language
packs**.

![Installed packs](../../images/en/30-packs-installed.png) ![GitHub sources](../../images/en/31-packs-github.png)

**Installed** lists your packs by language pair, with version (your own packs have none; one received nearby shows the other side's version until you change it) and origin (*Built in*, *Imported file* or
*GitHub*).

- **Import file** installs or updates a pack from a `.linguapack` file, for example from your downloads.
- **Hide** in a pack's menu (⋮) takes it out of the library, today's review, the progress and the article practice,
  for example a built-in language you do not want to learn. The pack stays in this list, marked *Hidden*; **Show**
  brings it back with your progress. A hidden pack stays hidden when wörds or the pack is updated.
- **Remove** in the menu deletes an imported pack. Your learning progress is kept and comes back if you install the
  pack again. Built-in packs cannot be removed, since every app update brings them back; hide them instead.

**GitHub** installs packs from GitHub repositories that publish a pack index (`lingua-index.json`):

1. Tap **Add source** and enter the owner and name of the repository. You can also paste a GitHub link into the
   owner field. Branch and folder are optional.
2. For a **private** repository, add a fine-grained access token with read-only access to that repository's
   contents. wörds stores it encrypted, with a key that never leaves your device. Showing, replacing or deleting
   a saved token requires your fingerprint, face or screen lock.
3. Save. wörds shows the packs the repository offers. Tap **Install**.

![Adding a GitHub source](../../images/en/32-source-editor.png) ![The packs of a source](../../images/en/33-source-index.png)

wörds checks once a day, on Wi-Fi, whether your sources have new versions, and shows **Update** where one is
available. Large downloads continue in the background with a notification.

**Every pack is checked before anything is stored.** A damaged file, a pack that does not match its checksum or
content that breaks the rules is rejected, and wörds tells you why. Nothing on your device changes in that case.

![A manipulated pack is rejected](../../images/en/34-pack-rejected.png)

## Your own packs

Make a pack of your own words, for example the vocabulary of your textbook, and study it like any other pack.

![The pack editor](../../images/en/40-editor.png) ![Adding a word](../../images/en/41-word.png)

**Create a pack.** In **Language packs**, tap the add button and choose **New pack** (or **New pack from photo**, see
[Words from photos](#words-from-photos)). Enter a title, the language you know and the one you are learning, which
way the cards can be studied (**Both**, **Recognize** or **Produce**) and a license, then tap **Create**. The editor
opens. **Pack settings** in the menu (⋮) of the editor's top bar changes all of this later; the languages are fixed once the pack has
words.

**Add words.** Tap the add button at the bottom and choose **Add word**. A word and its translation are enough. **Save
and add next** keeps the keyboard open, so you can type a whole list. **More details** adds the part of speech,
gender, plural, an example sentence and a picture; give the picture a description, which screen readers read aloud.
wörds points out a word that is already in the pack. Everything is saved as you go, and the pack can be studied at
once.

**Lessons** group the words like the chapters of a textbook. You can study one lesson at a time, and their order
decides which new words come first in your daily review. **Lessons** in the top bar adds, renames, reorders and
deletes them; **Add lesson** in the add button's menu at the bottom adds one too, and the add button on a lesson's
header adds a word right there.

**Change words.** Tap a word to edit it; it keeps its learning progress. **More options → Reset progress** lets you
learn it from the start, **Delete word** removes it. Drag a word by its handle to reorder it, or past a lesson's
header to move it into that lesson. Touch and hold a word to select several; the bar at the bottom then moves them
to another lesson (**Move to lesson**), into a new one (**New lesson**), or deletes them (**Delete**). With
TalkBack, the same actions are in the actions menu of each word and lesson.

![Selected words](../../images/en/44-editor-selection.png)

**Edit an installed pack.** Installed packs cannot be changed. Their menu (⋮) offers **Duplicate to edit**: wörds
makes an editable copy that keeps your learning progress, and hides the original, marked *Hidden*. **Show**
brings it back. Your own packs are marked *Editable*; their menu has **Edit**, **Export to file**, **Share**, **Share nearby (experimental)**,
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
   **Photograph code**. The camera app opens: photograph the code on the other screen and confirm the photo.
3. Both phones connect. The person receiving sees what the other phone says it offers. Each of you taps **Send** or
   **Receive**; nothing of the pack moves until both have.
4. The person receiving sees what really arrived and chooses **Keep pack** or **Discard**. A kept pack is always a new
   editable pack: it never replaces one you have, and receiving the same pack twice gives two copies.

Show the code only to the person you want a pack from. It works once. Your learning progress and your name stay on your
phone. Leaving the screen or the app ends the exchange, and nothing is kept. If a photo cannot be read, avoid reflections
and try again. The exchange goes directly from phone to phone, end-to-end encrypted; your own and imported packs can be shared
this way, not built-in ones. Only the words of a pack go along, and they arrive as a new, editable pack; pass a pack on only if its license allows that. A pack can have at most 20 MB. Larger packs take several minutes.

wörds uses Bluetooth only on these two screens, and on the sharing side only once the photo has been read. Otherwise
the app neither searches nor can be found. If you turned Bluetooth on for this, it stays on until you turn it off,
because Android does not let apps do that themselves.

## Words from photos

wörds can read a printed word list from photos, so you don't have to type it. The text is read on your device; your
photos are never uploaded.

![Photos of a word list](../../images/en/42-import-pages.png) ![Checking the words](../../images/en/43-import-review.png)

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

The gear at the top right of the library, Progress and Statistics opens the settings; the back arrow returns to
where you were. The settings open on an overview: each row shows how an area is set and opens it with a tap. On a tablet or an
unfolded foldable, the open area shows next to the overview. Every setting applies to all language pairs.

![Settings: the overview](../../images/en/20-settings.png) ![Settings: learning](../../images/en/21-settings-learning.png)

### Appearance and language

- **App language**: follow the system, or always German or English.
- **Theme**: light, dark, or as set on your device.
- **Color scheme**: the colors of your wallpaper (Android 12 and later), one of six schemes, or a color of your
  own. Colors follow the system's contrast setting (Android 14 and later).
- **Show pictures on cards** turns the pictures on vocabulary cards on or off.
- **Animations**: as set on your device, reduced, or full.

**Custom color**: pick a hue and colorfulness (or enter a hex code) and a style. The preview shows the result in
light and dark.

![Your own color](../../images/en/22-custom-color.png) ![Dark theme](../../images/en/16-library-dark.png)

### Learning

The page has three sections: Answers, Daily review and Advanced.

- **Type answers**: in the daily review and when [practising weak spots](#practising-weak-spots), you type each answer
  instead of flipping the card. Lessons ask when they start.
- **Accept missing accents** counts an answer that differs only in accents as almost right; turned off, it is wrong.
- **Accept a missing article** counts a noun without its article as almost right; turned off, it is wrong.

#### Daily review

- **How thoroughly**: how sure you want to be that you still know a card when it comes back: **Relaxed** (85 %),
  **Normal** (90 %, the default) or **Thorough** (95 %). More thorough means more frequent reviews. An exact value can be
  set under [Advanced](#advanced).
- **New cards per day** and **Reviews per day at most** limit how much each day's review contains.
- **Daily reminder** and its **Time**: see [Reminder and widget](#reminder-and-widget).

#### Advanced

Fine tuning most learners never need.

- **Remember**: the exact retention, 80 to 97 %; the Daily review section offers it in three steps.
- **Back and forward arrows**: whether the arrows on a card go **one side at a time** or **one card at a time**; see
  [Looking back and correcting](#looking-back-and-correcting).
- **Consolidated cards in lessons**: whether a session from the library asks consolidated cards **Always**, a
  **Sample** of a fifth of them (normally), or **Never**. Today's review is not affected; see
  [Starting a session](#starting-a-session).

At the very bottom, set apart and in red: **Reset learning progress** deletes all answers and sessions, including those
of the article practice. Installed packs and kid mode coins stay. wörds asks first; it cannot be undone.

### Pronunciation

- **Play automatically** speaks the answer when a card is flipped.
- **Play the learned language when shown** speaks it as soon as a card appears with it on the front.
- **Speech rate** makes the voice slower or faster.
- **Online speech recognition** appears only once you allowed it for being quizzed by voice, with the service and
  **Take back**.

### Kid mode

- **Kid mode** turns the playful look, the cheers and the coins on or off; see [Kid mode and coins](#kid-mode-and-coins).
- **A coin and a cheer every … cards**: 3, 5, 10, 15 or 20 (normally 5).
- **Show the statistics**: the detailed statistics in kid mode, opened from the Statistics tab (normally off).

### Language packs

This row opens the [pack management](#language-packs) directly.

### Experimental

**Voice quiz** offers **Speak** as a way to answer when you start a session (see
[Being quizzed by voice](#being-quizzed-by-voice-experimental)). It is off by default.

**Share packs nearby** turns on [sharing a pack with someone next to you](#your-own-packs). It is off by default. Turning
it on shows what that means: your device can then make connections with other devices over Bluetooth, and the risks that
come with it are yours alone. It only turns on if you agree, and wörds asks again each time you turn it on after turning
it off.

**Turn off automatically after** sets when sharing turns itself off: after **10**, **30** or **60 minutes** (10 by
default) or **Never**. The time counts from turning it on and starts again when you change it. An exchange in progress
finishes first.

![Settings: the Experimental page](../../images/en/70-settings-experimental.png) ![The question before it turns on](../../images/en/71-nearby-consent.png)

### About

- **About this project** says what wörds is: an open-source hobby project under the Apache License 2.0, provided without
  warranty, used at your own risk. See [About this project](#about-this-project).
- **Open-source licenses** lists the libraries wörds is built with; tap one to read its license.
- **Version** shows which version of wörds is installed.

![Settings: the About page](../../images/en/72-settings-about.png)

## Tablets and foldables

On large screens the navigation moves to the side. The library shows the lessons on the left and the words of the
lesson you tap on the right. The GitHub sources show the list of sources and the packs of
the selected source side by side. The pack editor shows the word list and the word you edit side by side, and the
review of a photo import the rows and the photo. On a half-folded foldable (tabletop posture), the card sits above the fold and the
grade buttons below it, so you can study with the device standing on a table. While the on-screen keyboard is open
for a typed answer, everything moves above the fold.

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

**A card has no sound.** Your device lacks the text-to-speech voice for the language. Tap **Install** in the message
on the card, or add the voice in your device's speech settings.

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

**I keep getting words I know well.** In a session from the library, tap **I know this – ask rarely** above the grades (or swipe the card up); the card then comes up only now and then. Cards you know for weeks are left out of lesson sessions anyway,
apart from a few; **Settings → Learning → Consolidated cards in lessons** changes that.

**I want to start over.** **Settings → Learning → Reset learning progress** deletes all answers; the packs stay installed.

## About this project

wörds is an open-source hobby project under the Apache License 2.0. It is provided without warranty: there is no promise that the app is free of
errors, secure or will stay available, and its security has not been independently reviewed, including the exchange
of packs nearby. Using it, and the risks that come with that, are solely your responsibility; this includes packs you
accept from files, from GitHub or from other people. Rights that cannot be excluded by law are not affected.
