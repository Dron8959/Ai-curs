#!/usr/bin/env node
// Threads from 2.12.2026 (owner): ONE post a day, 08:30 New York (20:30 Vietnam, the owner is online for the first hour).
// Same rules as threads-week3b.mjs: Anna's voice, one-word way in, one topic tag, nothing invented.
// Morning slots got the most views in the last week (8:10 / 12:40 up to 27, evening 19:30 / 20:40 only 1-5).
//
//   node social/concept/threads-daily.mjs   checks every post
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lint } from './threads-lint.mjs';

const url = 'https://www.makeshowlab.com/?utm_source=threads&utm_medium=social&utm_campaign=w3b-free-lesson#free';
// id: Metricool id when the post already exists there (moved, not recreated)
export const posts = [
  { date: '2026-12-02', id: '443083316', text: `Finish this sentence: "The thing that worries me most about AI and my kid is ___."

I'll go first in the comments. #parenting` },
  { date: '2026-12-03', id: '443083545', text: `Honest question for parents who said no to AI at home: what would change your mind?

One sentence. I read every reply. #parenting` },
  { date: '2026-12-04', text: `Hi, I'm Anna. Mom of a 10-year-old, and I'm building an AI course for kids with her at our kitchen table.

She tests every lesson. If she gets bored, the lesson gets cut. No appeals.

What's one thing you'd want to ask a mom doing this? #parenting` },
  { date: '2026-12-05', id: '443083468', text: `If your kid has a free evening this week: the first lesson of our course is free, no card. They build a game in 10 to 20 minutes, then you play it against each other.

${url}

Who wins at your house, you or the kid? #AIforKids` },
  { date: '2026-12-06', text: `Fill in the blank: "My kid uses AI mostly for ___."

No judgment. I'm genuinely curious what it looks like in other houses. #parenting` },
  { date: '2026-12-07', id: '443083658', text: `My daughter made a sticker pack of her own character with AI.

If your kid had a sticker of themselves, what face would it be? #AIforKids` },
  { date: '2026-12-08', text: `Quick one for parents: has your kid ever asked AI something they'd never ask you?

Yes, no, or "I don't want to know". #parenting` },
  { date: '2026-12-09', text: `Rate your house from 1 to 10: how calm are screen time negotiations right now?

1 is a daily war. 10 is a signed peace treaty. #parenting` },
  { date: '2026-12-10', text: `Your kid shows you something they made with AI. Your first reaction is usually:

A) "Did you make that, or did the AI?"
B) "Show me how you did it."

Be honest. #parenting` },
  { date: '2026-12-11', text: `My daughter is 10 and she argues with our lesson scripts. A lot.

If a lesson bored her, it got cut. That's how the whole course got made.

What does your kid argue with you about most? #parenting` },
  { date: '2026-12-12', text: `Saturday question: what did you make as a kid that your parents kept for years?

A drawing, a clay thing, a tape recording. Tell me yours. #parenting` },
  { date: '2026-12-13', text: `Christmas list check: how many things on your kid's list need batteries?

Just the number. #parenting` },
];

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const BANNED = /[—–‘’“”]|\b(unlock|unleash|empower|game-changer|delve|harness)\b|comment yes|follow for more|[\u{1F300}-\u{1FAFF}]/iu;
  const seen = new Set();
  posts.forEach((p, i) => {
    const bad = lint(p.text).filter((h) => !h.includes('too long'));
    const t = p.text.replace(url, '');
    if (BANNED.test(t)) bad.push(`banned: ${t.match(BANNED)[0]}`);
    if ((t.match(/#\w+/g) || []).length !== 1) bad.push('exactly one topic tag');
    if (seen.has(p.date)) bad.push('two posts on one day'); seen.add(p.date);
    if (bad.length) throw new Error(`${p.date}: ${bad.join('; ')}`);
    console.log(`${p.date} 08:30 ${p.id ? 'move ' + p.id : 'new'}`);
  });
}
