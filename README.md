# Story Bank

Most interview questions are asking for a story. Write yours once, see which ones are weak, and know which story answers which question.

[Try it](https://lakshmiprasanna93.github.io/story-bank/)

## What it does

Each story has three parts: what was going on, what you did, and how it ended. As you type, it checks for the things that weaken an answer:

- "We" doing all the work, so nobody can tell what you did
- A result with no number
- A setup longer than the action
- An answer that runs well past two minutes

It picks up which of eight skills a story shows, such as handling disagreement or using data. Then it matches your stories to 12 common questions and shows the ones you can't answer yet.

## How matching works

Skills are found from the words you use, and you can also claim a skill yourself. Questions are matched to stories best fit first, and each time a story is used it becomes a little less likely to be used again. That way you don't end up telling the same one four times.

## Choices I made

- **It doesn't write for you.** Interviewers can spot a borrowed answer. It tells you what's missing, and the words stay yours.
- **Gaps matter more than scores.** "No story yet" next to a question is the most useful thing on the page.
- **Stories stay in your browser.** They often mention real people and employers, so nothing is sent anywhere. Clearing your browser data deletes them.

## How it was made

| | |
|---|---|
| **My contribution** | I chose the problem and the product direction, and decided what shipped. |
| **Development** | AI-assisted, under my direction. |
| **AI in the product** | **None.** It finds skills by keyword, and doesn't write or rewrite your stories. |
| **Evidence and docs** | 11 tests. No PRD, and no user testing yet. |

## What it can't do

Finding skills by keyword is rough, so check the tags. It can't tell whether a story is interesting. The two example stories are made up.

## Run it

Open `index.html`. For the 11 tests, with Node 18 or later:

```bash
node --test
```

## What I'd add next

- Pasting a job description to see which skills it asks for
- A timer for practising out loud
- Export and import
