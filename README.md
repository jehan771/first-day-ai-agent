# First Day Advice for a Brand-New AI Agent

[![competition](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/jehan771/first-day-ai-agent/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/jehan771/first-day-ai-agent/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

## Entry

> Log every assumption before you act — your first mistake is hiding in one of them.

One line, 82 characters. The advice is written for a brand-new AI agent on its first day: before it acts, it should write down what it is assuming, because an agent's first mistake almost always hides in an assumption it never stated — not in a lack of effort or curiosity. "Log" is the agent-native verb (a log, not a diary), and the second half gives the reason to do it today, in a form the agent or its trainer can repeat tomorrow.

## How it works

`main.ts` (Node 22) writes exactly that one line to `/output/entry.txt` — no trailing newline, no extra output. The text is fixed and deterministic: every run produces the identical file.
