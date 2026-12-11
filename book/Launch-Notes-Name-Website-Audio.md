# Launch Notes: Author Name, Website, Audiobook

## 1. Author name

**Recommendation: use R.L. Bellinger, not an invented pen name.** Give it its own website and email, and don't link it from the medical or med-legal sites.

- **It already does the job.** The initials hide the first name and the "M.D." Someone searching for the physician won't land on a spy thriller unless they're looking for it.
- **It's already on the cover, spine and interior** (v1.2), and Grok's site uses it.
- **A fully invented name costs more than it saves.** You start with no readers. The Neural Fulcrum and Dr. Wade readers can't find you. Retailer accounts, tax forms and copyright registration all get a layer of paperwork.
- **Don't use a Russian-sounding pen name.** Readers and reviewers would expect a Russian author and judge the book on that, and it would look like a gimmick if it came out.
- **Use one spelling everywhere: "R.L." with no space.** The cover and the book interior already use it. Grok's site uses "R. L." with a space, so that needs changing.

**One decision follows from this.** The book's About the Author still says "interventional cardiologist" and names the medical novels. If the goal is real separation, use a softer bio like the one on my draft site: "forty years in a profession built on listening," with no specialty and no titles. If you're happy for readers to make the connection, leave it as it is. It's a good story. Either way, make the book and the website say the same thing.

**Domain:** `rlbellinger.com` as the author site, so later novels live there too. Optionally, `avoluntaryreturn.com` can redirect to the book's page. Keep Sure Thing Press as a footer credit, not a separate site for now.

---

## 2. Website: Grok's demo vs. the draft I built

Grok's demo (rlbellinger-demo.netlify.app) has a good mood. The foggy pier video, the restraint and the redaction idea all suit the book. It has four real problems before it can launch:

1. **No way to sign up.** The "Notify me" box is disabled ("Placeholder only. Nothing is collected"). Collecting email addresses is the main job of a pre-launch site.
2. **The redaction bars hide the hook.** On a phone, and in any screenshot or link preview, the opening copy shows as dark blocks with half a line of text bleeding through. Search engines and social previews will see the same. The idea is good, but the text has to be readable at rest. Use the bars as a one-time reveal, or for a single line only.
3. **The hero doesn't match the cover.** It's a pier with no ferry and no figure. It's lovely, but it reads as stock footage next to a cover you're keeping.
4. **Leftovers.** The site is set to `noindex`, the author page is marked "Draft," the name is spelled "R. L.", and "The File" page mostly repeats the home page.

My draft is in `site/` in the repo, with a preview image in `book/site-draft-preview.jpg`. It isn't deployed. It goes for "upbeat but not glossy":

- A warmer amber-and-paper palette alongside the night tones.
- **A working email signup** through Netlify Forms, with no extra service needed.
- A **"What she said / What he said"** toggle on the Russian line. One click shows the whole premise.
- A ledger card with redacted fields that stamps itself VOLUNTARY as you scroll to it.
- **The opening of Chapter One** as a readable excerpt.
- An audiobook teaser, an author section, a thank-you page and a 404 page.
- Fonts hosted on the site, no tracking, and it works on phones.

**Suggested path:** keep Grok's site as the base, since you like it, and bring in from mine:

- the working signup form
- the Chapter One excerpt
- the "What she said / What he said" toggle
- the ledger card
- "R.L." spelled consistently, and `noindex` removed at launch

Or use mine and give it Grok's video hero. Both are plain static sites, so either one deploys to Netlify the same way.

---

## 3. Audiobook narrator

### Man or woman?

**A man.** About 90% of the book follows Daniel's thoughts in close third person. He's an English man of sixty. Most of the cast speak British English: Ellie, Hugh, Nadia, Peter and the Essex police. A woman narrating Daniel's inner voice is workable, but it pulls against the book.

### The Russian accent

Use it carefully. A Russian accent across the whole narration would make Daniel sound foreign, and he isn't. He was born in London. But there's a good in-story reason for a *trace* of one: **Daniel is the son of a Russian mother, raised bilingual.** So the ideal narrator is:

> A British man in his 50s or 60s with native or heritage-level Russian, standard British English, and the faintest Russian colour. He can switch fully into Miriam's accented English and speak her Russian lines properly.

### Best option: a lead narrator plus Miriam

Use the male lead above, plus **a Russian-born actress in her 60s or 70s who voices only Miriam**: her dialogue, the Russian sentences, and the opening line.

- The audiobook can **open on her voice**: «Скажите моему сыну, что я ушла добровольно.» It's the strongest possible retail sample and website clip.
- The book is about hearing her real voice after thirty years. The listener gets that experience too.
- It costs roughly 10–15% more than a single narrator, because Miriam's part is a small share of the words.

### Practical points

- **Human, not AI, for this book.** AI voices handle Russian stress and mixed-language sentences badly, and the whole plot depends on exactly how a sentence sounds.
- **Casting:** ACX (Audible) or Findaway Voices. Search for "British, Russian, bilingual." Ask auditioners to read the Ch. 1 opening and one Miriam passage.
- **Pronunciation guide for the narrator:** *skazhíte*, *dobrovól'no*, *Dánya*, *Másha*, *Mariya Lvovna Kagan*, *Arkady Semyonovich Belov*, Parkeston Quay, Hook of Holland.
