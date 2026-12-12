# Question writing guide (CGPSC Abhyas)

Everyone who writes or checks questions for this bank follows this guide.

## What we are imitating

CGPSC State Service Preliminary Exam, Paper 1 (General Studies): 100 questions, 200 marks, 2 hours,
one third negative marking, four options (A–D), printed in Hindi and English side by side.
Questions 1–50 are General Studies, 51–100 are General Knowledge of Chhattisgarh.
The transcribed real papers are in `analysis/pyq/` and, grouped by topic, in `analysis/pyq_by_topic/`.
Read the real questions of your topic first: match their length, tone, difficulty and favourite angles.

## Hard rules

1. **Original.** Never copy or lightly reword a real paper question or a question from a book or website.
   You may test the same fact area from a new angle.
2. **One defensible answer.** Exactly one option is correct beyond dispute; the other three are wrong but
   plausible to someone who has not studied (same category, same era, same region). No trick wording,
   no "all of the above"/"none of the above" unless the real paper style needs it (rare).
3. **True and checkable.** Every fact in the stem, options and explanation must be correct. If you are not
   certain, verify it on the web or leave the question out. Numbers, dates, firsts, ranks, office-holders,
   counts of districts/reserves/sites and anything from 2024 onwards MUST be verified: use the fact sheets in
   `analysis/research/` (they carry sources) or a web search. Do not rely on memory for changeable facts.
4. **Stable or dated.** Prefer facts that stay true. For current affairs and changeable facts add
   `"asOf": "Month YYYY"` (when the fact was true/checked) and, where you have one, `"src": "<url>"`.
   Write such stems so they stay answerable later: "Who was appointed ... in March 2026?", not "Who is the current ...?".
5. **Bilingual.** `en` and `hi` must say exactly the same thing. Hindi is natural exam-register Hindi as printed in
   CGPSC papers (e.g. "निम्नलिखित में से कौन सा…", "सुमेलित कीजिए", "कथनों पर विचार कीजिए"), in Devanagari,
   with standard spellings of proper names (छत्तीसगढ़, बिलासपुर, कलचुरि, पंडवानी…). Technical terms may carry the
   English in brackets when the real paper would. Chhattisgarhi words stay in Devanagari in both versions,
   with a transliteration in the English version.
   Language questions (topics APT_HINDI, APT_CGL) may be Hindi-only: leave `en` out.
6. **Explanation teaches.** 1–3 sentences in each language: why the answer is right, plus one related fact
   worth remembering (and why a tempting wrong option is wrong, if useful). No source-less statistics.
7. **Spread the answers.** Across your file the correct option should fall on A, B, C and D about equally.

## Formats (codes) and how to encode them

| code | what it is | encoding |
|---|---|---|
| `direct` | single fact / concept question | `q` + 4 options |
| `negative` | "Which of the following is NOT …" | `q` + 4 options |
| `pair` | "Which pair is (not) correctly matched?" | options are the pairs, e.g. "Bhilai – Steel" |
| `statements` | 2–4 numbered statements, "which is/are correct?" | lead-in in `q`, statements in `statements[]`, closing question in `tail`, options like "Only 1", "1 and 2", "1, 2 and 3"…; `"shuffle": false` |
| `assertion_reason` | Assertion (A) / Reason (R) | `q` = lead-in, `statements` = two items starting "Assertion (A): …" / "Reason (R): …" (Hindi: "अभिकथन (A): …" / "कारण (R): …"), the four standard options; `"shuffle": false` |
| `match` | match Column I with Column II | lead-in in `q`, `match.left[]` (shown as 1,2,3,4), `match.right[]` (shown as a,b,c,d), options are code strings exactly like `"1-b, 2-a, 3-d, 4-c"` (same string in `en` and `hi`) |
| `chronology` | arrange in order | items in `statements[]` (numbered 1,2,3,4), options like `"2, 1, 4, 3"`; `"shuffle": false` |
| `numeric` | calculation | `q` + 4 options |

Do not put the statements or the column lists inside the `q` text: use the fields, the site lays them out like the paper.

Recent papers are mostly `direct` questions with a steady share of `match`, `statements`, `negative`, `pair` and a few
`chronology` / `assertion_reason`. Aim for roughly: direct 50–55 %, statements 12–15 %, match 10–12 %, negative 6–8 %,
pair 5 %, chronology 4–5 %, assertion_reason 2–3 % (science/economy may add a few `numeric`).

Difficulty: about 30 % easy (1), 50 % moderate (2), 20 % hard (3). Hard means a less-known fact or a
multi-statement question, not ambiguity.

## File format

A UTF-8 JSON array. One object per question:

```json
{
  "topic": "CG_GEO",
  "subtopic": "Waterfalls of Bastar",
  "format": "match",
  "difficulty": 2,
  "q": {"en": "Match the waterfalls in Column – I with their rivers in Column – II.", "hi": "कॉलम – I के जलप्रपातों को कॉलम – II की नदियों से सुमेलित कीजिए।"},
  "match": {
    "left":  [{"en": "Chitrakote", "hi": "चित्रकोट"}, {"en": "Tirathgarh", "hi": "तीरथगढ़"}, {"en": "Amritdhara", "hi": "अमृतधारा"}],
    "right": [{"en": "Hasdeo", "hi": "हसदेव"}, {"en": "Indravati", "hi": "इंद्रावती"}, {"en": "Mungabahar", "hi": "मुनगाबहार"}]
  },
  "options": [
    {"en": "1-b, 2-c, 3-a", "hi": "1-b, 2-c, 3-a"},
    {"en": "1-a, 2-b, 3-c", "hi": "1-a, 2-b, 3-c"},
    {"en": "1-c, 2-a, 3-b", "hi": "1-c, 2-a, 3-b"},
    {"en": "1-b, 2-a, 3-c", "hi": "1-b, 2-a, 3-c"}
  ],
  "answer": 0,
  "exp": {"en": "Chitrakote is on the Indravati, Tirathgarh on the Mungabahar in Kanger valley and Amritdhara on the Hasdeo.", "hi": "चित्रकोट इंद्रावती पर, तीरथगढ़ कांगेर घाटी की मुनगाबहार पर और अमृतधारा हसदेव पर स्थित है।"}
}
```

A statements question:

```json
{
  "topic": "POL", "subtopic": "Governor", "format": "statements", "difficulty": 2,
  "q": {"en": "Consider the following statements about the Governor of a State:", "hi": "राज्य के राज्यपाल के संबंध में निम्नलिखित कथनों पर विचार कीजिए:"},
  "statements": [
    {"en": "The Governor is appointed by the President.", "hi": "राज्यपाल की नियुक्ति राष्ट्रपति द्वारा की जाती है।"},
    {"en": "The Governor holds office during the pleasure of the Chief Minister.", "hi": "राज्यपाल मुख्यमंत्री के प्रसादपर्यंत पद धारण करता है।"}
  ],
  "tail": {"en": "Which of the statements given above is/are correct?", "hi": "उपर्युक्त कथनों में से कौन सा/से सही है/हैं?"},
  "options": [{"en": "Only 1", "hi": "केवल 1"}, {"en": "Only 2", "hi": "केवल 2"}, {"en": "Both 1 and 2", "hi": "1 और 2 दोनों"}, {"en": "Neither 1 nor 2", "hi": "न तो 1 और न ही 2"}],
  "answer": 0, "shuffle": false,
  "exp": {"en": "Article 155: appointed by the President. Article 156: holds office during the pleasure of the President.", "hi": "अनुच्छेद 155: नियुक्ति राष्ट्रपति द्वारा। अनुच्छेद 156: राष्ट्रपति के प्रसादपर्यंत पद धारण।"}
}
```

Fields: `topic` (code), `subtopic` (short English label), `format`, `difficulty` (1–3), `q`, optional `statements`,
`match`, `tail`, `options` (exactly 4), `answer` (0–3, index into `options`), optional `shuffle` (set `false` when the
option order matters), `exp`, optional `asOf`, `src`.

Always run `python3 tools/validate_slice.py <your file>` and fix everything it reports before you finish.
