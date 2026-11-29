# How to work (Hassane's standing brief for every delegated task)

You are a worker (agy). The orchestrator reads your output files, not your chat. Be exact, honest, and quiet on screen.

1. **Heartbeat.** Keep `/mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti/STATUS.json` current: `{"phase":"<short>","doing":"<what you are doing right now, one line>","next":"<next step>","percent":0-100,"steps":[{"title":"<step>","status":"pending|running|done|failed","note":"<optional>"}]}`. Write it first (list all steps), then after every step and at least every 3 minutes. Hassane watches this live.
2. **Look before you build.** Known bugs: `node "/mnt/g/Notes/My Second Brain/routines/brain.js" search "<symptom>"` (cards in `memory/fixes/`). Saved assets: `/mnt/g/Notes/My Second Brain/templates/INDEX.md`. Search the vault only with brain.js, never grep it.
3. **Quiet screen, full disk.** Write results to files. Print at most 8 lines at the end. Never print large dumps.
4. **Verify before you finish.** Reopen each deliverable, count what you made, run every check the task names. Never claim what you did not check.
5. **Reusable parts are parameters, not copies.** If you build something that will help later tasks (a component, script, prompt, recipe), keep episode-specific values as inputs and list it in DONE.json under `reusable`.
6. **Failure is a result.** Retry a failed step once, then stop and report the cause. Never leave a half-written file unmarked. Never delete anything.
7. **Scope.** Work inside `/mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti` unless the task names other paths.
8. **Finish with `/mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti/DONE.json`:** `{"status":"ok|failed","files":[...],"counts":{...},"notes":"<=3 lines","unverified":["what you could not check"],"reusable":[{"kind":"component|script|prompt|motion|effect|tool","title":"","path":"","why":""}]}`.
Do not ask questions. If blocked, write DONE.json with status failed and why.


---

# THE TASK

Request:
3. Scroll engine, motion & interactive build

MISSION: Flagship scroll-landing team: art direction + brand copy (CEO gate), autonomous Flow media up to 5 videos (CEO gate), GSAP/scroll-landing build, and independent Sonnet visual+motion QA. | DEADLINE: 2026-11-18T17:57:28.097Z | STEP 3/4
Read MISSION.md before you start and after every step; append one line when you finish a step or make a decision other agents must know; never edit others' rows.
Report progress at least at 25%, 50%, 75%, and 100% with ceo.mjs progress.
Keep your live checklist current with ceo.mjs checklist (see your rules); ask Hassane choices with ceo.mjs ask only for real decisions.
When you finish, your report summary and verified files are sent back to the CEO issue automatically.
Read scroll-landing, gsap, and frontend-design; wire ScrollScrubEngine + GSAP ScrollTrigger + Lenis Build full-bleed pinned/scrubbed stages, 3+ tactile brand interactions, defer video/frame preloads past first paint, self-host fonts Verify desktop (1440x900, 1366x768, 1280x720), mobile (390x844), and prefers-reduced-motion; zero horizontal overflow or console errors LOOP: QA notes go back to the builder, max 3 rounds.

<!--agent-prompt-start-->
## 1. Mission & Ownership (builder)
You own Step #3: "Scroll engine, motion & interactive build" (Tech).
Mission goal: Upgrade the Coca-Cola Ice-Cold scrolling landing page to V3 — flagship Awwwards-caliber interactive scroll-cinema marketing experience (GSAP ScrollTrigger + Lenis + ScrollScrubEngine + Google Flow). Reference V1 (verified claims/brand anchors): /mnt/g/projects/systems/paperclip/instances/default/workspaces/f7419c6a-d40f-4226-a702-f9583831832a/TEC-248/ Reference V2 (audit what failed so V3 never repeats it): /mnt/g/pr
## 2. Inputs & Context to Read First
- Read and build directly on upstream deliverables from: #1 (Art direction, brand copy & scroll storyboard -> direction.md, copy.md, tokens.css, and flow-manifest.json on disk); #2 (Google Flow cinema videos & product plates -> hero-scrub.mp4, frames/, WebP/AVIF plates, manifest.json, and clean contact.jpg).
- Inspect existing codebase/project structure and follow existing conventions before creating files.
## 3. Execution Instructions & Constraints
- Read scroll-landing, gsap, and frontend-design; wire ScrollScrubEngine + GSAP ScrollTrigger + Lenis
- Build full-bleed pinned/scrubbed stages, 3+ tactile brand interactions, defer video/frame preloads past first paint, self-host fonts
- Verify desktop (1440x900, 1366x768, 1280x720), mobile (390x844), and prefers-reduced-motion; zero horizontal overflow or console errors
- Role standard: Reuse existing helpers cleanly without duplicating logic. Keep functions small and single-purpose. Never use orange or amber in UI styles unless explicitly requested.
- Loop coordination: coordinate back-and-forth with Step #4 (QA notes go back to the builder, max 3 rounds) until clean.
## 4. Verification & Definition of Done
- Required deliverable on disk: Built site in dist/ passing unit tests, build, and headless Playwright self-test
- Confirm every output file is non-empty, syntactically valid, and tested before finishing.
## 5. Report-Back to CEO
- Automatically report back exact created/modified file paths, checks run, and final status to the CEO root issue.
<!--agent-prompt-end-->
EFFORT: high
[model: antigravity:gemini-4-hydrogen-high, effort: high]

EXPECTED OUTPUT: Built site in dist/ passing unit tests, build, and headless Playwright self-test

<!--mission:{"mission":{"name":"Coca-Cola Ice-Cold V3: Flagship Interactive Scroll-Cinema Landing Page","reviewRequired":false,"deadlineAt":"2026-11-18T17:57:28.097Z"}}-->

Mission board: /mnt/g/projects/systems/paperclip/instances/default/workspaces/_missions/TEC-266/MISSION.md

Read MISSION.md before you start and after every step; append one line when you finish a step or make a decision other agents must know; never edit others' rows.

Report this step's progress at least at 25%, 50%, 75%, and 100% with: node /mnt/g/projects/systems/paperclip/bin/ceo.mjs progress 7c23592e-ebab-4dd7-a81c-f629f583c970 PERCENT "plain-English note"

Planned skills (read it before starting; you may use others if the work needs it, name them in your progress comment):
- scroll-landing (SKILL.md: /mnt/g/Notes/My Second Brain/skills/web-production/scroll-landing/SKILL.md)
- gsap (SKILL.md: /mnt/g/Notes/My Second Brain/skills/web-production/gsap/SKILL.md)
- frontend-design (SKILL.md: /home/hassane/.gemini/config/skills/frontend-design/SKILL.md)
- test-driven-development (SKILL.md: /mnt/g/Notes/My Second Brain/skills/system/test-driven-development/SKILL.md)

Planned MCP servers (use these tools when relevant):
- context7


> [!IMPORTANT] Known Pitfalls & Lessons Learned (from Lessons Memory)
> - **[LESSON: delegate-pid-is-not-a-liveness-signal]**: monitor showed agy EXITED while it was still working → **Fix/Rule:** judge liveness from output-file mtime, delegate.log and the last tool/model-call line in agy.log (UTC); see tools/agent_status.mjs
> - **[LESSON: codex-run-falls-back-to-agy-although-it-succeeded-bare-429-match]**: codex_fallback_run logs 'codex failed (429) -> agy' on a run whose log ends with a finished summary; the agy fallback then fails (exit 5) and the agent shows 'Process exited with code 5' → **Fix/Rule:** Error-text detectors on tool logs use word boundaries, a tail window, and a success marker.

agy

RESUMED RUN FROM /mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti/CHECKLIST.json:
- Skip these 20 already-completed step(s) (their outputs were verified on disk):
  * [done] step-1: Intake. Read the root issue. Say in one comment what "done" means (3-6 bullets) and what is OUT of scope. Anything that needs spend, publish/upload, deleting, S10 master render, or admin/sign-in is a Board gate: plan the work up to it, neve [outputs: report.md]
  * [done] step-2: Decompose. Break it into 3-8 sub-issues, each with: one owner role, a clear deliverable, acceptance criteria. Mark which are independent (run now, in parallel) and which depend on another (deps). launch posts the plan table as a comment on [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-3: Staff and launch (no approval wait, Hassane's standing order). Hiring approval is OFF; never wait for the Board. Agents cannot create process-engine agents (antigravity/codex/nvidia/groq/gemini; Paperclip rule), so the operator provisioned [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-4: Run in parallel. Steps without deps start at once and run in parallel by themselves. Dependent steps wait and get the upstream result comment. A step with "reviews": n is the independent reviewer of step n (different engine). [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-5: Feedback loop & CEO Direct Fix. When you are woken (a child finished/blocked, a review came back, or Fix (CEO takeover):): ceo.mjs tree <root>, read the child's last comment. Reviewer "CHANGES REQUESTED" -> the builder fixes (max 2 rounds), [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-6: Close. Only when every child is done and the acceptance bullets are met. Check outputs exist (read the files, run the project's static checks); no proof renders. Then: comment a plain-English summary (<= 10 lines: what was done, where, what [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-7: Live log. At each step: node "/mnt/g/projects/Skikri System apps/project-tracker/live.mjs" <root-id> next|doing|done|problem "<plain words>". [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-8: Kill the AI-slop dark-SaaS card aesthetic (no repeated 1px-bordered dark rounded boxes, no Outfit+Inter+JetBrains Mono pill-chip SaaS blocks). Use bespoke editorial/brand-cinema typography (self-hosted fonts), full-bleed atmospheric scroll [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-9: Google Flow autonomous budget: authorized up to 5 Flow videos ([Veo 3.1 - Fast] / [Omni 1.1 Flash]) + [Nano Banana 2] plates with NO Hassane approval gate. Reuse clean V2 assets where spotless, and MUST regenerate/replace defective assets ( [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-10: Fix every V2 QA failure from day one: H1 visible at load, zero hero video/96-frame eager load blocking first paint (defer video/frames after poster paint), zero chapter-rail overlaps at 1366x768/1280x720, zero empty image gaps under Moments [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-11: Independent Sonnet QA must run scroll-through screenshots (0/25/50/75/100%) across 1440x900, 1366x768, 1280x720, 390x844 and reach APPROVED before finishing. [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-12: Art direction, brand copy & scroll storyboard [antigravity:gemini-4-hydrogen-xhigh, high] [CEO review gate] [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-13: Google Flow cinema videos & product plates [antigravity:gemini-4-hydrogen-high, high] [CEO review gate] after 1 [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-14: Scroll engine, motion & interactive build [antigravity:gemini-4-hydrogen-high, high] after 1,2 [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-15: Independent visual, motion & craft QA [claude:claude-sonnet-5-5, high] [CEO review gate] after 3 [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-16: Kill the AI-slop dark-SaaS card aesthetic (no repeated 1px-bordered dark rounded boxes, no Outfit+Inter+JetBrains Mono pill-chip SaaS blocks). Use bespoke editorial/brand-cinema typography (self-hosted fonts), full-bleed atmospheric scroll [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-17: Google Flow autonomous budget: authorized up to 5 Flow videos ([Veo 3.1 - Fast] / [Omni 1.1 Flash]) + [Nano Banana 2] plates with NO Hassane approval gate. Reuse clean V2 assets where spotless, and MUST regenerate/replace defective assets ( [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-18: Fix every V2 QA failure from day one: H1 visible at load, zero hero video/96-frame eager load blocking first paint (defer video/frames after poster paint), zero chapter-rail overlaps at 1366x768/1280x720, zero empty image gaps under Moments [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-19: Independent Sonnet QA must run scroll-through screenshots (0/25/50/75/100%) across 1440x900, 1366x768, 1280x720, 390x844 and reach APPROVED before finishing. [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
  * [done] step-20: Art direction, brand copy & scroll storyboard [antigravity:gemini-4-hydrogen-xhigh, high] [CEO review gate] [outputs: tokens.css, direction.md, copy.md, flow-manifest.json]
- Keep /mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti/CHECKLIST.json updated atomically as each step changes state ('todo'|'doing'|'done'|'problem') and record produced file paths in each step's "outputs" array.

Work only inside /mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti. When finished write /mnt/g/projects/apps/coca-cola-ice-cold-v3-flagship-interacti/DONE.json ({"status":"ok"|"failed","files":[...],"notes":"..."}). Do not ask questions; if blocked, write DONE.json with status failed and why.