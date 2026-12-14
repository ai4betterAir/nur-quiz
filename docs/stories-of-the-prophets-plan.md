# The Stories of the Prophets

## Plan for the first complete book collection

Use the 183-page PDF of al-Saʿdī’s *The Stories of the Prophets* supplied for NoorVerse. Page numbers below count PDF pages, including the cover. The contents are on PDF page 5. Keep the collection inside Islamic Studies.

### Starting point

At revision `b4278ae`, two lessons cite this edition directly. *How Mūsā Asked to Learn* and the shared errand of the People of the Cave each have four questions. Other books already supply much of the narrative history, including five stories about Yūsuf. Keep those banks intact and focus this collection on the reflections, choices and applications in this edition.

### Reading order and writing plan

| Chapter | PDF pages | Focus for new lessons | New lessons | Retain |
|---|---|---|---:|---:|
| Opening | 6–17 | How the book draws lessons from the Qur’an | 1 | 0 |
| 1 · Ādam | 18–25 | Knowledge, humility and repentance | 1 | 0 |
| 2 · Nūḥ | 26–32 | Who deserves to be heard | 1 | 0 |
| 3 · Hūd | 33–38 | Teaching in order of importance and using strength well | 1 | 0 |
| 4 · Ṣāliḥ | 39–42 | A community’s choices and its influences | 1 | 0 |
| 5 · Ibrāhīm | 43–56 | An example for later generations, hospitality and the sound heart | 2 | 0 |
| 6 · Lūṭ | 57–62 | Caring for guests and seeking support | 1 | 0 |
| 7 · Shuʿayb | 63–71 | Honest trade and consistent advice | 1 | 0 |
| 8 · Mūsā and Hārūn | 72–91 | A mother’s trust, work in Madyan and a shared mission | 3 | 0 |
| 9 · Yūnus | 92–95 | Remembering Allah before and during hardship | 1 | 0 |
| 10 · Dāwūd and Sulaymān | 96–105 | Listening to a dispute and looking after others | 2 | 0 |
| 11 · Ayyūb | 106–109 | Asking for relief while staying patient | 1 | 0 |
| 12 · Al-Khiḍr and Mūsā | 110–124 | The journey, learning and the limits of first impressions | 1 | 1 |
| 13 · ʿĪsā, Maryam, Zakariyyā and Yaḥyā | 125–128 | Care, prayer and the gift of support | 1 | 0 |
| 14 · Yūsuf and Yaʿqūb | 129–158 | Family confidence, wise counsel and reunion | 3 | 0 |
| 15 · People of the Cave | 159–163 | Asking useful questions and acting together | 1 | 1 |
| Closing review | 164–169 | Connect ideas across chapters and revisit the book’s own questions | 1 | 0 |
| **Total** | | **Six questions per new lesson, four per retained lesson** | **23** | **2** |

### Release checks

1. Trace the nine prompts on PDF page 169 to the relevant discussions. Adapt them as attributed reading questions and identify any unaddressed prompts.
2. Write original accounts, explain the author's reflections separately and link every answer to its lesson and references. Keep the source PDF private. The collection covers each story chapter. It does not reproduce every numbered observation, the glossary or the publisher’s closing material.
3. Generate the ordered collection and topic links from the same banks. Link adjacent lessons, retain the existing quizzes and update counts once.
4. Check duplicates, page ranges, answer keys, explanations and the mobile and desktop reading flow. Publish the full set together after validation. Keep the material marked as a draft pending subject review.

## Coverage of the nine closing questions

All nine prompts on PDF page 169 are represented below. Each has been adapted for multiple choice. For interpretation and practice, the question asks about the position presented in this book. The numbers refer to the stored order in each answer file. Practice sessions may shuffle the questions.

| PDF prompt | Topic | Discussion on PDF pages | Quiz and question |
|---:|---|---:|---|
| 1 | Limits of understanding divine wisdom | 25 | [Ādam, Q5](../quiz/saadi_adam_quiz.json) |
| 2 | Accountability of humans and jinn | 25 | [Ādam, Q6](../quiz/saadi_adam_quiz.json) |
| 3 | Following Ibrāhīm’s way and the supporting verse | 44–45 | [Ibrāhīm, Q1](../quiz/saadi_ibrahim_quiz.json) |
| 4 | Qualities of a sound heart | 54–55 | [Hospitality and intention, Q6](../quiz/saadi_guest_quiz.json) |
| 5 | Truthfulness and purpose in indirect speech | 58–59 | [Lūṭ, Q6](../quiz/saadi_lut_quiz.json) |
| 6 | Receiving help for a good purpose from someone who has done wrong | 59–60 | [Lūṭ, Q4](../quiz/saadi_lut_quiz.json) |
| 7 | Who is addressed by practical duties | 68–69 | [Shuʿayb, Q6](../quiz/saadi_market_quiz.json) |
| 8 | Why Yūsuf’s story is among the finest | 130, 157–158 | [Closing review, Q5 and Q6](../quiz/saadi_review_quiz.json) |
| 9 | Forgiveness and perseverance | 90–91 | [Mūsā and Hārūn, Q6](../quiz/saadi_brothers_quiz.json) |

## Collection

[Open the contents](https://ai4betterair.github.io/nur-quiz/prophets.html) · [See individual questions and their answer files](question-progress.md)

The collection has 25 lessons with 146 questions. The original 742 Islamic Studies questions remain intact. The 138 new questions bring the subject to 880. The new lesson banks appear once in their normal topics. The book page uses those same banks.

For maintenance, edit the ordered chapter list in [saadi-book.json](../stories/saadi-book.json), the corresponding stories and quizzes, then run `npm run sync` and `npm test`. The catalogue, page totals, book contents and adjacent lesson links share one set of story identifiers. The collection check compares every entry against the edition cited in each lesson.
