# NoorVerse — A Universe of Knowledge

An educational platform for General Knowledge, Science and Islamic Studies. Current features include age-group and difficulty-based quizzes, explanations, tests and local progress tracking. Future learning resources may include lessons and videos.

Question banks are stored in `quiz/` as JSON. Each item includes `question`, `options`, `answer`, `explanation` and, for active banks, learning-group and difficulty metadata.

The original `nur-quiz` repository path, existing artwork and browser storage keys remain unchanged for compatibility.
## Live site and validation

NoorVerse is published with GitHub Pages at <https://ai4betterair.github.io/nur-quiz/>. Run `npm test` before publishing to validate page links, JavaScript syntax, catalog counts and all active quiz banks.

The Islamic Studies banks remain educational draft content pending independent scholarly review; this status is disclosed on the About page.

## Adding a story quiz

Add the story, question bank and entry in `stories/index.json`. Keep the source identifiers, topic and title consistent. Run `npm run sync` to refresh story links, question counts, the catalogue and browser metadata. Run `npm test` and review the diff before publishing.

The [question assessment](docs/question-assessment.md) lists the 457 Islamic Studies prompts present before the December 14 additions and the gaps found in the available books. The [question progress report](docs/question-progress.md) lists the 285 additions and further reading by book.
