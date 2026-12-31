# Islamic Studies question review

## History and terminology review · 31 December 2026

The [item register](remaining-references.csv) covers all 728 questions in 122 stories previously marked with the reading alone as the source. Item numbers refer to the dashboard order before shuffling. This is a separate set from the earlier exercise review.

| Sources linked below the explanation | Retained | Replaced | Total |
| --- | ---: | ---: | ---: |
| Historical or biographical material | 570 | 103 | 673 |
| Qur’an or hadith locators | 4 | 33 | 37 |
| Both kinds | 18 | 0 | 18 |
| **Total** | **592** | **136** | **728** |

The revisions replace repeated timeline tasks, clues that disclose an answer, minor textbook details and unsupported anecdotes. Some new questions extend the reading with a related teaching or historical detail. The other 7,742 dashboard questions retain their prior wording, answer keys and reference assignments.

The review used topic-specific reference works, collection texts, archives and institutional accounts. The register links to the relevant entry or document. These links often cover several related facts. Historical reports can differ, particularly on early biographies and dates. A historical link documents the account being taught and carries no claim of hadith authentication. Several TDV articles are in Turkish. A few historical accounts are available through secondary publications that discuss earlier reports.

Checks included reviewing prompts and answers, targeted reading of source passages, verifying verse ranges and report identifiers, and checking that all references resolve in the quiz interface. This work does not constitute a scholarly ruling or an independent chain-of-transmission assessment. Across the full dashboard, 2,874 other questions still label their links as lesson context. These links provide related teaching and may not establish every detail of an example.

## Replacement of 993 exercises · 31 December 2026

The [replacement register](exercise-replacements.csv) lists the old prompt, new question, correct answer, explanation and direct link for each change across 497 stories. The item number identifies the position in the source file before any shuffling. This set was separate from the earlier 3,406-item review.

| Previous exercise | Replaced |
| --- | ---: |
| Reading text, including 40 history items | 960 |
| Vocabulary in context | 18 |
| Workbook pairing | 15 |
| **Total** | **993** |

Of these questions, 665 cite the Qur’an and 328 cite hadith. The hadith references include 245 from Sahih al-Bukhari, 71 from Sahih Muslim and 12 from other collections with supporting grades. All 993 now carry a direct reference under their explanation. The other 7,477 prompts and answers were unchanged. Two earlier household safety exercises also received a more precise reference to Sahih al-Bukhari 5624, which explicitly mentions lamps and doors.

The review combined topic matching, individually written questions, structured question patterns, checks of source identifiers and targeted reading of verses and reports. Some questions extend a lesson with another example from the same subject. A classroom situation illustrates a principle. It is not a quotation from scripture. Related grades may revisit the same teaching. The review does not certify each interpretation as independently approved by a scholar.

## Knowledge review · 31 December 2026

The [knowledge review](knowledge-review.csv) covers the 3,406 questions previously marked as reading only. Use the story ID and item number to compare each entry with the earlier register below. The new register records the revised question, answer, decision and any direct reference.

| Decision | Questions |
| --- | ---: |
| Replace with a question grounded in the Qur’an | 1,698 |
| Replace with a question grounded in a hadith | 980 |
| Rewrite a history exercise as a direct question about a person or event | 132 |
| Keep an existing question on history or subject knowledge | 596 |

The new questions ask learners to identify a teaching, recall an event or apply a principle to an example. Related lessons and grades revisit some teachings in different formats. An everyday example illustrates the cited principle. The example itself may be fictional. Some questions extend beyond the wording of the lesson.

The remaining 728 questions use the lesson and its historical or subject sources. A later date, place or biographical detail needs historical evidence. A verse about a related theme would not establish that detail.

The review used automated screening, topic matching, structured question patterns and targeted source reading. Reference numbers were checked against Qur’an and hadith data, with grade screening for reports outside Bukhari and Muslim. These checks do not constitute independent scholarly approval. The other 5,064 questions were outside this review.

## Earlier screening · 30 December 2026

This is a screening record for the 847 dashboard stories on 30 December 2026. The [item register](islamic-studies.csv) lists all 8,470 prompts by group, story and question number. Each row records the main comparison, what changed and what kind of further review applies. It is a snapshot of this revision.

**Scope of assurance** — Automated checks and targeted source reading were completed. An independent Islamic scholar has not reviewed and signed off on all 8,470 items. A source attached to a story can support one detail without supporting every sentence. Similarity scores, valid links and successful quiz submissions cannot establish theological accuracy.

## What changed

- Replaced 74 questions to reduce repeated tests of the same fact, including overlaps between the Seerah and historical timeline.
- Revised feedback for another 211 items, including explanations that repeated the answer and short matching labels.
- Aligned Abu Hurayrah’s arrival at Khaybar with the [TDV biography](https://islamansiklopedisi.org.tr/ebu-hureyre) and the [Khaybar entry](https://islamansiklopedisi.org.tr/hayber), using 7 AH and approximately 628 CE.
- Added references, including [Sahih al-Bukhari 680](https://sunnah.com/bukhari:680) for the final illness, [Jamiʿ at-Tirmidhi 998](https://sunnah.com/tirmidhi:998) for the bereaved household, [Sunan Abi Dawud 3767](https://sunnah.com/abudawud:3767) for remembering Allah’s name during a meal and [Qur’an 31:16](https://quran.com/31/16) for the mustard seed.
- Added a dashboard check to `npm test` for repeated prompts, insufficient questions, duplicate choices, explanations that simply restate the answer, literal quotations and sentence order.

## How to read the register

The dashboard uses the first answer after each prompt as the key and the last field as feedback. The intervening alternatives are shuffled for learners. An item number in the register follows the original order in a story. In the seven topic bundles, find the story ID under `assets/topics-<group>.json`. For inline accounts, find its `data-life` value in `islamic-history.html`. The source lists and the original lesson links are under Reading.

| Main comparison | Items | What was checked |
|---|---:|---|
| Reading text | 2,686 | Reconstructed missing words, named subjects, quoted lines and the order of passages against the reading. |
| Workbook pairing | 207 | Matched the key to the activity’s clue pairs and examined short feedback. |
| Reading takeaway | 682 | Checked the answer against the recorded teaching points. |
| Vocabulary in context | 606 | Located the example sentence in the reading and screened word senses. |
| Content screening | 4,289 | Compared the prompt, key and explanation with reading passages and candidate external material. Historical dates, attributions and similar prompts received targeted follow-up. |

The comparison began with the published material at commit `fe4e47c7b4fc01f1d73fc8a69385f8cb7825f3cd`. English and multilingual sentence matching ranked passages from referenced works against each question, answer and explanation. A separate inference model screened selected explanation and passage pairs for possible conflicts. These methods can miss an error or flag a valid paraphrase. Editorial decisions were made from the readings and source evidence. The register does not treat a model score as a religious ruling.

## Sources and remaining work

- Qur’anic references were checked using [Quran.com](https://quran.com/) translation data and the [Al Quran Cloud](https://alquran.cloud/) English text. English renderings are aids to interpretation.
- Hadith screening used searchable English collection texts from the [Hadith API](https://github.com/fawazahmed0/hadith-api), with selected reports checked directly on [Sunnah.com](https://sunnah.com/). Collection numbering, parallel narrations and grading can vary. Chain authentication and every individual grading remain outside this automated review.
- Biography and history checks used [TDV İslâm Ansiklopedisi](https://islamansiklopedisi.org.tr/) and the linked historical records. For modern events the relevant authority may be a public archive or [United Nations record](https://www.un.org/en/node/231496).
- Printed lessons were compared with the cited editions, including the 111-page English volume of [Discourses on Islamic Way of Life](https://islamicdatabase.org/sites/default/files/English-IslahiKhutbat-DiscoursesOnIslamicWayOfLife-V1-MuftiTaqiUsmaniDB.pdf) and the 75-page [Wisdom of Hakim Luqman](https://archive.org/details/learnislampdfenglishbookthewisdomofhakimluqmansheikhyusufkathaarmuhammad). Optical character recognition can misread scanned pages. Statements attributed to Luqman in a later compilation require individual assessment. Only the corresponding Qur’anic material can be cited as scripture.
- The register distinguishes appropriate follow-up for commentary, historical context, attribution, classroom application and source interpretation. Fictional examples and exercises should be checked as teaching material. A reviewer should consult the underlying Arabic and recognised commentary for disputed interpretations and distinguish school-specific rulings. Shared subject matter can remain even where prompt wording is unique.
