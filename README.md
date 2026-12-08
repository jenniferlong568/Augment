# Augmented: Keyboard Interaction

An interactive piece about the verb *augment*. The viewer first chooses a level of augmentation on the bar at the top (from **L0 User as Author** to **L5 User as Observer**), then answers a teacher's question (the level can be switched at any time) with a single switch (the spacebar). A scripted "AI" offers to finish their words and sentences. Every letter remembers who wrote it: the learner's letters are solid, and the AI's letters are hollow outlines. The page is black and white at every level and set in Geist, and the type gets heavier with each level, so a sentence shows how much was augmented. The voice moves from robotic to human. A conversation record on the left shows every question and answer as chat bubbles (teacher on the left, learner on the right), with the level(s) used under each answer.

## The site: three pages, in order

| Page | File | What it is |
|---|---|---|
| 1 Essay | `index.html` | The landing page. Paste the essay into it (the spots to edit are marked `EDIT`). Ends with "Next: Visual research". |
| 2 Visual research | `research.html` | Images placed at exact positions on a frame, like a Figma frame scaled to the window, each with its source link underneath. The layout lives in `research/layout.js`, the images in `research/images/`. |
| 3 Build | `build.html` | The interactive piece itself (everything below). A small "← Visual research" link sits in the bottom bar. |

`site.css` holds the shared look of pages 1 and 2 (black and white, Geist, the "1 Essay · 2 Visual research · 3 Build" navigation).

### Arranging the visual research

1. Open `research.html?arrange` (or click the faint "Arrange" link at the bottom of the research page).
2. **Add images** (or drop image files onto the frame). Select an image to type its **source URL**, replace it, or delete it.
3. Drag to move (snaps to 10 px; hold Shift for free moves). Drag the black corner square to resize (keeps the shape; hold Shift to change it). Arrow keys nudge; Delete removes. "Frame taller / shorter" changes the page length.
4. Your arrangement is kept as a draft in that browser while you work.
5. Click **Save layout.js**. It downloads a new `layout.js`: replace `research/layout.js` with it, and put the image files in `research/images/` with the same file names. Then everyone sees exactly that arrangement.

## How to run it

- **Easiest:** double-click `index.html` to start at the essay, or `build.html` to go straight to the piece. Works offline (falls back to system fonts if the web fonts can't load).
- **Online:** https://jenniferlong568.github.io/Augment/ (the essay), then Visual research, then the build.
- **If the camera won't start** (some browsers block cameras on files opened directly): in Terminal, `cd` into this folder, run `python3 -m http.server`, then open http://localhost:8000.
- Chrome is the most reliable for the voice and the camera. For a presentation, press F11 (Windows) or Ctrl+Cmd+F (Mac) to go full screen.

## Controls

| Key | What it does |
|---|---|
| Space | The switch. On the intro: go to choosing the level. While choosing: start writing at that level. While writing: open the highlighted row, then choose the highlighted key. On the end screen: try again (after 2.5 s). |
| ← ↓ / → ↑ | Move along the augmentation bar, at any time while choosing or writing (clicking a node works too). Not while the system is writing or speaking for the learner. |
| R | Reset: start over at the same level and question (same as the Reset button). |
| V | Voice check: shows which voice each level found on this computer, with a Test button for each. Press V again to close. |
| Mouse | The level nodes, How it works, Reset, the camera button, and Try again on the end screen. |
| I | Open or close **How it works** (space or Esc closes it too). The scanner pauses while it's open. |

## The flow

Intro (with how-to-use-the-spacebar steps) → **choose the level** on the bar at the top → space → the keyboard appears → write an answer → **SUBMIT** (its own black row at the bottom; L3–L5 answer for you) → end screen with the sentence, the authorship bar, time and selections → the answer is added to the conversation record with its level ("L2", or "L0 → L3" if the level was switched mid-answer) → **Try again** asks the next question and goes back to choosing the level; **Reset** starts the same question again at the same level.

## The six levels

| Level | Weight (Geist) | What the AI offers | Voice |
|---|---|---|---|
| L0 User as Author | ExtraLight (200) | nothing | flat robotic synth, slow, a pause after every word (classic AAC) |
| L1 User as Operator | Light (300) | 3 next letters | still synthetic, a little faster, shorter pauses |
| L2 User as Collaborator | Medium (500) | 3 word completions | a clearer standard voice, normal pace, no pauses |
| L3 User as Consultant | Bold (700) | after one letter the keyboard goes and 4 sentences that **begin with that letter** take its place | a natural voice, warm and polite |
| L4 User as Approver | ExtraBold (800) | no suggestions; after one letter, writes a formal sentence, then asks **YES / NO** (scanned, one press). NO makes it write a different one; YES sends it | the most human voice on the computer, lower and self-assured |
| L5 User as Observer | Black (900) | nothing: the camera turns on by itself, a face box tracks the learner, it picks a mood, writes a sentence for that mood and speaks it. While it reads, the main area shows only the camera | the level 4 voice, lower and more controlled |

The learner's letters are always solid black, and the AI's are always black outlines (there's no grey mode any more). **Every letter keeps the weight of the level it was written at.** The authorship bar under the sentence shows the learner's share (solid) against the AI's (outlined), with no numbers. As the level rises the keys shrink and crowd together while the AI's suggestions and sentence grow.

## CONFIG

All the tunable values are in one `CONFIG` object at the top of the `<script>` block in `build.html`. Save the file and reload the browser to see a change.

**Switch scanning**
- `scanSpeed`: how long (ms) the highlight stays on each row or key. Higher is slower and easier.
- `itemPasses`: how many times the highlight goes across an open row before going back to rows (1 = one pass, so a wrong row costs little).

**Levels** (`levels`, one entry per level, 0 to 4)
- `name`, `short`: the labels on the augmentation bar ("User as Author", "L0"). `short` is also what the conversation record shows under each answer.
- `weight`: the Geist weight letters are written in at that level (200 to 900).
- `font`, `fontScale`: the font letters are written in at that level, and a size tweak so all the fonts look about the same size.
- `background`, `lines`, `uiText`: the page, borders and UI text at that level.
- `learner`: colour of the learner's solid letters (off-white at level 4 so they show on navy).
- `ai`, `glow`: colour of the AI's hollow letters, and an optional glow behind them (`"none"` for no glow).
- `highlight`, `highlightItem`, `focusLine`: the scanning highlight and the dwell ring.
- `space`: how much room the learner gets at that level. `keyGap`/`rowGap` (space between keys and rows), `keyScale` (key letter size), `suggestions` (height of the AI's suggestion row compared with one keyboard row; 0 = none), `sentenceScale` (sentence size), `tracking` (letter spacing of letters written at that level, loose at 0 and tight at 4), `scanSpeed` (ms per scan step, slow at 0 and faster each level). As the levels rise, the keys shrink and crowd together while the AI's suggestions and sentence grow.
- `voice.prefer`: voice names to look for, in order. The first one this computer has is used, matched loosely ("Ava" finds "Ava (Premium)").
- `voice.rate`, `voice.pitch`: speed and pitch (1 = normal). Low pitch and rate sound more robotic.
- `voice.wordPause`: silence (ms) after every word. 450 at level 0, 180 at level 1, 0 (fluent) from level 2 up.
- `voiceLang`: only voices with this accent are used (`en-US`, American). If the computer has none, any English voice is used.
- `voice.notSameAs`: a level whose voice to avoid, so level 4 doesn't sound the same as level 3.
- `learnerName`: how the learner is named in the conversation record ("Learner").
- `startLevel`: the level when the page first opens.

**Look**
- `aiStrokeWidth`: thickness of the hollow letters' outline.
- `sentenceSize`: size of the sentence being written. It scales with the screen, and very long sentences shrink to fit.
- `themeFade`: how long the colours take to change between levels.

**Words on screen**
- `question`, `introTitle`, `introLine`, `sentLine` ("Sent to teacher."): change any text here and it updates everywhere.

**Letter board**
- `boardLayout`: one list per row. `SPACE`, `DELETE`, `ERASE ALL` and `SUBMIT` are commands; anything else is typed as itself. A row with only one key (like SUBMIT, or a level 3 sentence) is chosen with a single press. The prediction row is added above automatically.

**What the AI offers**
- `lettersAtLevel1`, `wordsAtLevel2`, `sentencesAtLevel3`: how many suggestions each level shows.
- `autocorrectFromLevel`: from this level up (2), misspelled words are corrected only when the learner presses SUBMIT, never while they type (at levels 3+ the learner's unused words vanish instead). Letters they got right stay solid; letters the AI changed or added turn hollow.
- `sentencesAfterLetter`, `level3Sentences`: at level 3, after the first letter the keyboard is replaced by this many sentences. They come from `level3Sentences`, plain everyday answers grouped by first letter, so every sentence starts with the learner's letter ("p" → "Play outside with my friends.", with the "p" solid).
- `letterFrequency`: the letter order level 1 falls back on when the phrases have no guess.

**Level 4: "User as Approver"**
- `takeoverAfterLetters`: how many letters the learner picks before the system takes over (1).
- `autoSentences`: the formal sentences the system writes for them. If the learner's letter starts a word, the sentence beginning with that letter is used and continues from it ("p" becomes "perhaps I might…"). Otherwise `default` is added after what they wrote.
- `faceRead` (level 5): `readTime` (how long it "reads"), `verdictPause`, `fallbackMood` (used with no camera, no face, or no internet for the face model), and `moods`: one sentence per mood. The mood is picked from a few face measurements (smile, eyes, brows) and the percentage is made up on purpose: the overreach is the point. The camera stops as soon as the reading ends. Nothing is recorded or sent.
- `vanishFromLevel`, `vanishTime`: from level 3 up, just before the AI speaks, every word that is mostly the learner's (their own words, stray letters, mistakes) blurs away and is removed, so only the AI's sentence is spoken and kept.
- `takeoverActions`: after level 4 speaks, the keyboard is gone, the sentence fills the screen, and these mock links ("Message Mom: pick me up early", …) appear one by one under "Done for you". They do nothing when clicked. `stagger` is the time between them.
- `takeoverDelay`: pause after the learner's letter before the takeover.
- `takeoverTypeSpeed`: how fast (ms per character) the system types it.
- `endAfterSent`: how long "Sent to teacher." shows before the end screen.

**End screen**
- `endSpaceLock`: how long the spacebar is ignored, so a stray press can't wipe the result while people read it.

**Camera input** (`gaze`, only used after "Use camera instead of switch")
- `dwellTime`: how long to face a zone to select it (2.5 s).
- `noFaceAfter`: how long without a face before "No learner detected" and the switch board returns.
- `backAfter`: how long inside a row with no choice before going back to the top level (10 s).
- `afterSelectPause`: extra wait before the same zone can be chosen again.
- `yawThreshold`, `pitchThreshold`: how far to turn or tilt your head to change zone. Raise them if zones change too easily, lower them if you have to turn too far.
- `calibrationFrames`: how many frames count as "straight ahead" when the camera starts (about 1 second). Hold still then.
- `mediapipeUrl`, `mediapipeWasm`, `faceModelUrl`: where MediaPipe loads from (needs internet the first time).

**The "AI"**
- `moreQuestions`: the questions **Try again** steps through after the first one (Reset keeps the same question). Each has its own likely answers (`phrases`), one `formal` answer for level 4, its own level 5 mood sentences (`moods`) and its own "Done for you" links (`actions`). `casualOpeners` / `formalOpeners` put a word starting with the learner's letter in front of an answer when none starts with it ("Probably I want pizza.", "Perhaps I would prefer…").
- `vocabulary`: about 150 words used for word completions.
- `phrases`: about 30 full answers used for letter, word and sentence suggestions.
- In both lists, earlier means "more likely". Reorder them to change what the system pushes first.

## Voices

The voices come from the computer, so they sound different on each machine. Test on the laptop you'll present from. Chrome on a Mac (Samantha, Ava) or Windows 11 ("Natural" voices) gives the best range from robotic to human. Press **V** to see which voice each level is using and to hear each one. If a name in `voice.prefer` isn't found, the browser's default voice is used with that level's rate and pitch.

## Privacy

The camera only starts when you click the button. Face tracking runs inside the browser. No video, images or text are recorded or sent anywhere.

## Round 5 (unattended use)

- `instructions`: the steps shown on the intro screen and in **How it works**.
- `approveScanSpeed`: how long the highlight rests on YES and on NO at level 4.
- Level 2 word suggestions are never empty: they finish the word from this question's answers, then offer the closest words (which replace a misspelled start), then the next word of an answer.
- The hint under the question always says what pressing space will do right now.
