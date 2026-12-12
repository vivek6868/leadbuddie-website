---
name: Codex task (Grok PM handoff)
about: Work item written by the Grok Product Manager for Codex to execute
title: ""
labels: ["pm-ready"]
---

## Business context
Which customer, segment or revenue goal this serves. Evidence (ticket, call, prod query).

## User story
As a <who>, I want <what>, so that <why>.

## Business acceptance criteria (frozen when labelled pm-ready)
- [ ] Given ... when ... then ...
- [ ] Payments / auth / customer-data impact: yes / no (yes = payments/auth smoke set + Vivek's merge yes)

## Technical notes
Files, existing PR to continue or supersede, constraints. Codex owns the technical design.

## Test expectations
- typecheck
- only the tests related to the changed files
- payments/auth smoke set if those areas are touched
- never the full suite; CI runs once, when the PR is ready to merge

## Security notes
Secrets, PII, consent and opt-out rules, RLS, migrations (add-only; only Vivek applies migrations).

## Definition of done
- [ ] PR links this issue with "Closes #N"
- [ ] Vivek's explicit yes before merging (leadmate-hutliv); merging to main deploys via Vercel
- [ ] PM read-only prod check passed -> label released; 7 days later adoption-check

## Priority
p0 / p1 / p2 (set as a label) and type label: bug / feature / chore
