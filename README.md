# NURYN — A Universe of Knowledge

An educational platform for General Knowledge, Science and Islamic Studies. Current features include age-group and difficulty-based quizzes, explanations, tests and local progress tracking. Islamic Studies also offers book collections with a reading order, source notes and short quizzes.

Question banks are stored in `quiz/` as JSON. Each item includes `question`, `options`, `answer`, `explanation` and, for active banks, learning-group and difficulty metadata.

The original `nur-quiz` repository path, lesson links and browser storage keys remain unchanged for compatibility.

## Live site and validation

NURYN is published with GitHub Pages at <https://ai4betterair.github.io/nur-quiz/>. Run `npm test` before publishing to validate page links, JavaScript syntax, catalog counts and all active quiz banks.

The Islamic Studies banks remain educational draft content pending independent scholarly review, as explained on the About page.

## Adding a story quiz

Add the story, question bank and entry in `stories/index.json`. Keep the source identifiers, topic and title consistent. Run `npm run sync` to refresh story links, question counts, the catalogue and browser metadata. Run `npm test` and review the diff before publishing.

The [question assessment](docs/question-assessment.md) lists the 457 Islamic Studies prompts present before the December 14 additions and the gaps found in the available books. The [question progress report](docs/question-progress.md) lists each addition, its quiz bank and further reading by book.

## Islamic Studies topic guides

[Read the 18 topic guides](https://ai4betterair.github.io/nur-quiz/study-guides.html) · [Review all 186 references and the changed answers](docs/standalone-sources.md)

A topic guide reuses an existing bank. Mark the story and its index entry with `topicGuide: true` and list it in `stories/study-guides-book.json`. Each question has a one-based `guideSection`, a `sourceNote` shown after answering, and `sourceIds` pointing to that reading’s references. A link with `part=2` practises only the second reading. Without a part, the quiz samples the whole guide. Keep readings to ten questions or fewer so all of them fit in one practice round. The guides may cite several books without changing their contents.

## Islamic Studies collections

| Read online | Coverage and source notes | Lesson order |
|---|---|---|
| [The Stories of the Prophets](https://ai4betterair.github.io/nur-quiz/prophets.html) | [Chapter plan](docs/stories-of-the-prophets-plan.md) | [Al-Saʿdī](stories/saadi-book.json) |
| [The Wisdom of Hakim Luqman](https://ai4betterair.github.io/nur-quiz/luqman.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/luqman.html?view=new#contents) | [Entry inventory](docs/luqman-plan.md) | [Luqmān](stories/luqman-book.json) |
| [The Sublime Beauty of the Prophet](https://ai4betterair.github.io/nur-quiz/shamail.html) | [Chapter plan and report references](docs/shamail-plan.md) | [Al-Tirmidhī](stories/shamail-book.json) |
| [Early Days by Ibn Kathīr](https://ai4betterair.github.io/nur-quiz/early-days.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/early-days.html?view=new#contents) | [Existing and new lessons](docs/early-days-plan.md) | [Early Days](stories/early-days-book.json) |
| [The Life of the Prophet Muḥammad, volume II](https://ai4betterair.github.io/nur-quiz/seerah.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/seerah.html?view=new#contents) | [Seerah source inventory](docs/seerah-plan.md) | [Volume II](stories/seerah-book.json) |
| [Winning Hearts & Souls](https://ai4betterair.github.io/nur-quiz/hearts.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/hearts.html?view=new#contents) | [Source pages and answer keys](docs/hearts-plan.md) | [Winning Hearts & Souls](stories/hearts-book.json) |
| [Miracles & Merits of Allah’s Messenger](https://ai4betterair.github.io/nur-quiz/miracles.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/miracles.html?view=new#contents) | [Both editions and answer keys](docs/miracles-plan.md) | [Miracles & Merits](stories/miracles-book.json) |
| [Discourses on Islamic Way of Life, Volume I](https://ai4betterair.github.io/nur-quiz/discourses.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/discourses.html?view=new#contents) | [Eight talks and answer keys](docs/discourses-plan.md) | [Discourses](stories/discourses-book.json) |
| [Life and Times of the Messengers](https://ai4betterair.github.io/nur-quiz/messengers.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/messengers.html?view=new#contents) | [Source pages and answer keys](docs/messengers-plan.md) | [Life and Times](stories/messengers-book.json) |
| [Atlas of the Islamic Conquests](https://ai4betterair.github.io/nur-quiz/atlas.html) · [New lessons only](https://ai4betterair.github.io/nur-quiz/atlas.html?view=new#contents) | [Source pages and answer keys](docs/atlas-plan.md) | [Atlas](stories/atlas-book.json) |

A book links to the existing story IDs, so the same questions can be used in topic practice and in reading order without double counting. To extend a collection, include its lesson ID in the relevant section and identify the edition in the story sources. Reference the file’s source ID in the questions it supports. Background notes alone do not place a quiz in a collection. Run the sync and validation commands above. Check the book contents, the previous and next links and the correct and incorrect answer explanations.

For a book with parallel editions, list both filenames in the collection’s `source` array and reference both in each quiz. The sync script compares each edition against the same list of lessons.

The second Luqmān selection, Early Days, volume II of the Seerah, Winning Hearts & Souls, Miracles & Merits, Discourses, Life and Times and the Atlas use the optional `newPrefix` in the collection configuration to mark the lessons added with each collection. The `?view=new` link filters the contents and carries that selection through story navigation and quiz feedback. With JavaScript disabled, the complete contents and lesson links remain available.

When a lesson appears in two books, the first collection keeps the original link. Later collections add `book` to the shared lesson URL. Check [Luqmān’s advice in Life and Times](https://ai4betterair.github.io/nur-quiz/story.html?id=luqman_advice&book=messengers) and [the same reading in Luqman](https://ai4betterair.github.io/nur-quiz/story.html?id=luqman_advice). In each book, check the adjacent readings, quiz title and return link after answering a question.

### Islamic Studies answer references

The story review, practice feedback and test review share [the reference index](assets/answer-sources.js). Each story has one row per question in dashboard order. The first field identifies the exact prompt, correct answer and explanation, so randomising a quiz or its choices preserves the link. The second describes how the material relates to the answer.

- Use `source` for evidence that directly supports the answer. For example, `2:31-33` opens the passage on Quran.com and `bukhari:6227` opens a specific report on Sunnah.com.
- Use `context` for the underlying teaching behind an example, reflection or broader lesson. The accompanying reading supplies the story details.
- Use `reading` without extra locators for questions based only on the reading, such as exact wording, text order or historical details without an applicable scriptural reference.

After editing a question, run `npm test` to find the new reference key. Review the question, answer and explanation against the source, including the report variant and grading where relevant. Update the key and locators together. Validation checks coverage, duplicate entries, locator format and verse bounds. Verifying the meaning and selecting an appropriate source require editorial review.
