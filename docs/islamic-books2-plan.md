# Islamic Studies · Second archive

[Question register](question-progress.md) · [First archive assessment](question-assessment.md) · [Read Surah Ad-Duha](https://ai4betterair.github.io/nur-quiz/duha.html) · [All 30 questions](question-progress.md#588-morning-light-and-a-quiet-night)

## Intake and comparison

The starting point was [3,452 Islamic Studies questions across 637 readings](https://github.com/ai4betterAir/nur-quiz/blob/8c2f3f7c72d472d7a84165b9c3a58d15581b0e31/docs/question-progress.md). The second archive includes textbooks, booklets, activities and an article. It contains no single master list of unanswered questions.

| Check | Result |
| --- | ---: |
| PDF files in Islamic_books2.zip | 38 |
| Extra copies with identical SHA-256 hashes | 5 |
| Different PDF files | 33 |
| Unrelated NSW selective test answer key | 1 |
| Remaining PDFs | 32 |
| Separate resources after grouping two scans of the same hadith book | 31 |
| Islamic Studies resources to assess book by book | 29 |
| Language and reading resources held separately | 2 |

No PDF matches the bytes of a file in the first archive. That check cannot detect the same story told in different books. The inventory uses the covers, contents and sample passages where available. The first twenty-nine releases cover Surah Ad-Duha, I Know Allah by His Names (Volume 1), Islamic Lessons from the Qur’an (Part 1), 60 Golden Hadiths for Children, Children’s Adhkaar & Ad’iyyah, Duʿā Flash Cards for Kids, the Akhlaq Activity Book, Grade 4 Akhlaq, My First Islamic Studies Book · Junior Level, Islamic Studies & Tarbiyah · Grade 3, I Love Islam · International Edition 2, My Faith Islam · Grades 1–5, My Faith Islaam · Books 7a and 7b, Al Isra Wal Miʿraj · Story Book for Kids, The Night Journey Workbook, When the Moon Split · Chapter 1 Notebook, Muhammad ﷺ · An Exemplar of Love, Humility and Compassion, Prophet Muhammad ﷺ Life Story for Kids, My First Quran Storybook, Story of Prophet Isa, The Amazing Story of Prophet Musa and Isa, Excellent Stories · Volume 1, Stories of Sahaba Ikram and ʿUmar ibn al-Khaṭṭāb · His Life & Times, Vol. 1. The queue describes work to do and makes no estimate of how many questions will survive source review.

### Repeated and related material

- The four identical-file groups are Stories of Sahaba Ikram (two files), Islamic Studies & Tarbiyah Grade 3 (two), The Night Journey Workbook (three) and the Akhlaq Activity Book (two). The table counts one copy per group.
- The two Golden Hadiths PDFs have different hashes. The covers match and all 32 corresponding pages have very similar layouts. Every pair scored above 0.99 in a comparison of downsampled greyscale pages. Treat them as one book and check individual citations against both copies.
- About 80% of distinct nine-word sequences in the shorter ʿĪsā text also occur in the combined Mūsā and ʿĪsā text, after normalising case and punctuation. Keep both titles in the inventory but count shared passages only once. The Night Journey story and workbook also address the same event, with different activities.
- My Faith includes Grades 1–5 and separate volumes 7a and 7b. Grade 6 is absent. File 544449935 has the cover of I Love Islam 2. File 586036358 identifies itself as Excellent Stories, Volume 1.
- File 2022-SPHT_reading-maths-thinking-sample-test-answers.pdf is excluded. No source PDFs or illustrations are published here.

### Existing material to check first

The initial search covered prompts, answers and explanations in all 3,452 active Islamic Studies questions, followed by inspection of likely matches. Similar words are a reason to read the question, not a count of duplicates.

| Focus | Examples already assessed in NoorVerse | Decision |
| --- | --- | --- |
| Surah 93 | [Mid-morning prayer](../quiz/shamail_morning_quiz.json), [guardianship](../quiz/shamail_family_quiz.json), [helping orphans](../quiz/luqman_gem_rain_quiz.json) and [gratitude](../quiz/saadi_more_thanks_quiz.json) | No dedicated sequence on this surah was found. Avoid asking for the prayer time or the name of the guardian. |
| Night Journey | [Meeting Idrīs](../quiz/prophet_idris_quiz.json), [prayers](../quiz/sirah_ease_quiz.json), [the vessels](../quiz/sirah_more_cups_quiz.json) | Compare episodes across both incoming books before writing questions. |
| Prophets | [Mūsā as a baby](../quiz/musa_birth_return_quiz.json), [Maryam and the infant](../quiz/maryam_palm_quiz.json), [signs given to ʿĪsā](../quiz/isa_signs_quiz.json) | Check each event against the earlier banks and avoid scoring the same fact twice. |
| Companions | [The calendar](../quiz/hijri_calendar_quiz.json) and [giving](../quiz/competing_in_good_quiz.json) | Compare the biographies with both earlier themes. |

## Book 11 · Surah Ad-Duha

The cover credits Haram Fatima. The supplied PDF has 13 pages. Pages 1 and 13 are the cover and closing page. Pages 2–3 introduce the setting, page 4 presents all eleven verses, pages 5–12 explain the passages and page 12 has ten review prompts. The numbers below refer to the PDF, counting the cover.

The first release from this archive adds six readings in three sections, each with five original questions. Three readings are in Qur’an and three in Islamic Manners and Character. Prompt numbers identify the learning goal being adapted. Label the Qur’an, the booklet’s teaching and invented classroom scenes separately. The duration and reason for the pause, specific financial claims and speculative descriptions of the Prophet’s thoughts are excluded from scoring. For prompt 6, use the context of 93:7 in the overview and the guidance discussion on page 10. The booklet skips a separate heading for verse 7. For prompt 10, attribute the two applications to the booklet. Independent subject review remains pending.

| Reading | PDF pages | Verses of Surah 93 | Review prompts | Focus |
| --- | --- | --- | --- | --- |
| [Morning Light and a Quiet Night](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_morning) | 2–5 | 1–2 | 1, 2, 3 | Place the pause in context and distinguish the opening images from the booklet’s comparison. [5 questions](../quiz/duha_morning_quiz.json) |
| [A Promise in a Difficult Moment](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_promise) | 4–8 | 3–5 | 4, 5 | Read the reassurance to the Prophet ﷺ and separate it from predictions about our own wishes. [5 questions](../quiz/duha_promise_quiz.json) |
| [Three Things to Remember](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_gifts) | 4, 7–10 | 6–8 | 6, 7 | Recognise shelter, guidance and provision. Read the term in verse 7 through its pairing with guidance. [5 questions](../quiz/duha_gifts_quiz.json) |
| [A Place on the Team](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_shelter) | 4, 9, 11 | 6, 9 | 9 | Connect the memory of shelter with care for an orphan. Practise protecting another child’s dignity. [5 questions](../quiz/duha_shelter_quiz.json) |
| [Two People at the Book Table](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_asking) | 4, 11 | 10 | 10 | Compare a request for material help with a request to learn. Practise a kind response in each case. [5 questions](../quiz/duha_asking_quiz.json) |
| [The First Page I Could Read](https://ai4betterair.github.io/nur-quiz/story.html?id=duha_thanks) | 4, 10–12 | 9–11 | 8 | Bring the three closing instructions together and practise speaking gratefully about a blessing. [5 questions](../quiz/duha_thanks_quiz.json) |

## Suggested order for the second archive

The order starts with shorter, distinct subjects, then groups related books so that earlier lessons can be checked before the next selection. Each row represents one working source. File numbers are the leading numbers in the uploaded filenames.

| Order | Source | File number | PDF pages | Plan |
| ---: | --- | --- | ---: | --- |
| 1 | Surah Duha · Tafseer and Lessons | 849266435 | 13 | Added six readings and 30 questions. [Open the collection](https://ai4betterair.github.io/nur-quiz/duha.html). |
| 2 | I Know Allah by His Names · Volume 1 | 465977195 | 91 | Added 15 readings and 75 questions. [Open Volume 1](https://ai4betterair.github.io/nur-quiz/names.html) · [Review citations and source decisions](names-plan.md). |
| 3 | Islamic Lessons from the Qur’an · Part 1 | 17180644 | 17 | Added 12 readings and 60 questions. [Open Part 1](https://ai4betterair.github.io/nur-quiz/lessons.html) · [Review the exercises and references](lessons-plan.md). |
| 4 | 60 Golden Hadiths for Children | 462757153, 708968782 | 32 each | Added 12 readings and 60 questions, counted once across both copies. [Read the stories](https://ai4betterair.github.io/nur-quiz/golden.html) · [Check the sources and exceptions](golden-plan.md). |
| 5 | Children’s Adhkaar & Ad’iyyah | 870098617 | 26 | Added 15 readings and 75 questions. [Read the stories](https://ai4betterair.github.io/nur-quiz/adhkaar.html) · [Check the sources and wording](adhkaar-plan.md). |
| 6 | Duʿā flash cards | 707030379 | 5 | Added four readings and 20 questions. The other 11 cards link to earlier lessons. [Open the cards](https://ai4betterair.github.io/nur-quiz/duas.html) · [Review all 15 occasions](duas-plan.md). |
| 7 | Akhlaq Activity Book | 712998725 | 106 | Added 30 readings, 30 optional activities and 90 questions. [Read all six sections](https://ai4betterair.github.io/nur-quiz/akhlaq.html) · [Check the lesson map](akhlaq-plan.md). |
| 8 | Grade 4 Akhlaq | 53415406 | 73 | Added 19 readings and 76 questions. [Open Grade 4 Akhlaq](https://ai4betterair.github.io/nur-quiz/akhlaq4.html) · [Review chapter coverage and school context](akhlaq4-plan.md). |
| 9 | My First Islamic Studies Book · Junior Level | 568958581 | 141 | Added 30 readings and 120 questions. [Open the junior book](https://ai4betterair.github.io/nur-quiz/junior.html) · [Review page coverage and the 100 prompts](junior-plan.md). |
| 10 | Islamic Studies & Tarbiyah · Grade 3 | 502059259 | 106 | Added 25 readings and 100 questions using the public ABM edition. [Read Grade 3](https://ai4betterair.github.io/nur-quiz/tarbiyah3.html) · [Edition and coverage](tarbiyah3-plan.md). |
| 11 | I Love Islam · International Edition 2 | 544449935 | 232 | Added 25 readings and 100 questions. [Open Level 2](https://ai4betterair.github.io/nur-quiz/ilove2.html) · [Review all five units and the scanned edition](ilove2-plan.md). |
| 12 | My Faith Islam · Grade 1 | 59043810 | 310 | Added 28 readings and 112 questions. [Open Grade 1](https://ai4betterair.github.io/nur-quiz/faith1.html) · [Review all seven sections](faith1-plan.md). |
| 13 | My Faith Islam · Grade 2 | 71670094 | 396 | Added 25 readings and 100 questions. [Open Grade 2](https://ai4betterair.github.io/nur-quiz/faith2.html) · [Review all seven sections](faith2-plan.md). |
| 14 | My Faith Islam · Grade 3 | 162864540 | 460 | Added 28 readings and 112 questions. [Open Grade 3](https://ai4betterair.github.io/nur-quiz/faith3.html) · [Review all seven sections](faith3-plan.md). |
| 15 | My Faith Islam · Grade 4 | 398922274 | 514 | Added 31 readings and 124 questions. [Open Grade 4](https://ai4betterair.github.io/nur-quiz/faith4.html) · [Review all seven sections](faith4-plan.md). |
| 16 | My Faith Islam · Grade 5 | 77570885 | 225 | Added 29 readings and 116 questions. Tafsīr and hadith chapters are absent from this edition. [Open Grade 5](https://ai4betterair.github.io/nur-quiz/faith5.html) · [Review all four sections](faith5-plan.md). |
| 17 | My Faith Islaam · Book 7a | 7a | 556 | Added 27 readings and 108 questions. [Open Book 7a](https://ai4betterair.github.io/nur-quiz/faith7a.html) · [Review the edition and sources](faith7a-plan.md). |
| 18 | My Faith Islaam · Book 7b | 7b | 544 | Added 44 readings and 176 questions. [Open Book 7b](https://ai4betterair.github.io/nur-quiz/faith7b.html) · [Review the edition and sources](faith7b-plan.md). |
| 19 | Al Isra Wal Miʿraj · Story Book for Kids | 498237183 | 55 | Added 16 readings and 64 questions. [Read the story](https://ai4betterair.github.io/nur-quiz/isra.html) · [Review the sources](isra-plan.md). |
| 20 | The Night Journey Workbook | 655185476 | 37 | Added 20 activities and 80 questions. [Open the workbook](https://ai4betterair.github.io/nur-quiz/nightwork.html) · [Review the sources](nightwork-plan.md). |
| 21 | When the Moon Split · Chapter 1 notebook | 513633887 | 57 | Added 16 activities, a family tree and 64 questions from Chapter 1. [Open the notebook](https://ai4betterair.github.io/nur-quiz/moon.html) · [Review the sources](moon-plan.md). |
| 22 | Muhammad ﷺ · An Exemplar of Love, Humility and Compassion | 850632627 | 114 | Added 28 lessons and 112 questions across seven chapters. [Open the collection](https://ai4betterair.github.io/nur-quiz/exemplar.html) · [Review the sources](exemplar-plan.md). |
| 23 | Prophet Muhammad ﷺ Life Story for Kids | 934328382 | 14 | Added 10 readings, 40 questions and a bedtime reader. [Read together](https://ai4betterair.github.io/nur-quiz/lifekids.html) · [Review the sources](lifekids-plan.md). |
| 24 | My First Quran Storybook | 633596109 | 161 | Added 42 readings, 168 questions and 126 matches. [Read together](https://ai4betterair.github.io/nur-quiz/firstquran.html) · [Review the sources](firstquran-plan.md). |
| 25 | Story of Prophet Isa | 619334733 | 28 | Added 12 readings, 48 questions and 36 matches. [Read together](https://ai4betterair.github.io/nur-quiz/isakids.html) · [Review the sources](isakids-plan.md). |
| 26 | The Amazing Story of Prophet Musa and Isa | 703280996 | 59 | Added 15 Mūsā readings and 60 questions. The 12 ʿĪsā readings reuse Book 35. [Read both](https://ai4betterair.github.io/nur-quiz/musaisa.html) · [Page map](musaisa-plan.md). |
| 27 | Excellent Stories · Volume 1 | 586036358 | 145 | Added 85 readings and 170 questions. [Read together](https://ai4betterair.github.io/nur-quiz/excellent.html) · [Source map and reading types](excellent-plan.md). |
| 28 | Stories of Sahaba Ikram | 199192493 | 218 | Added 40 readings and 120 questions across all 20 biographies. [Read together](https://ai4betterair.github.io/nur-quiz/sahaba.html) · [Page map and sources](sahaba-plan.md). |
| 29 | ʿUmar ibn al-Khaṭṭāb · His Life & Times, Vol. 1 | 894702310 | 543 | Added 40 readings and 120 questions across four chapters. [Read together](https://ai4betterair.github.io/nur-quiz/umar.html) · [Page map and sources](umar-plan.md). |
| 30 | My Second Arabic Book | 474716034 | 66 | Reserve for language learning. Check whether any passage teaches Islamic Studies independently of spelling or vocabulary. |
| 31 | Qaida for Beginners | 744368043 | 14 | Reserve for reading instruction. Check the actual booklet and level before proposing letter or pronunciation exercises. |
