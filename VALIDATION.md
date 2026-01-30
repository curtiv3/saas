# Validation: Phase 1 — Innovation Funnel

## Task 1.1 — Five SaaS Ideas

### Idea A — **SpecGuard (API Change Radar)**
- **Novel hook:** Turn any OpenAPI spec + sample requests into a live “contract radar” that detects breaking payload/schema drift before customers do.
- **Target persona + pain:** API platform engineers at SaaS companies who lose time to downstream breaking changes and vague “it broke” tickets.
- **10‑second value moment:** Paste an OpenAPI file + sample request → instantly see a compatibility report with a “break risk” score.
- **Core workflow (3–5 steps):**
  1. Upload OpenAPI spec or paste URL.
  2. Add 1–3 sample requests (curl or Postman collection).
  3. Run a “baseline” test; get schema + response fingerprint.
  4. Schedule nightly checks and receive diffs + impact summary.
  5. Export change report (Markdown/CSV) to engineering/CS.
- **Data needed + ethical source:** OpenAPI specs, sample requests, synthetic responses (user-provided or generated). No user PII required.
- **Competitors + differentiation:** Postman monitors and Runscope test endpoints, but SpecGuard focuses on *schema drift risk scoring* + *impact summary* tied to the spec, not just uptime/latency.

### Idea B — **SOP Drift Detector**
- **Novel hook:** Continuously verifies operational SOP steps (browser automation + API checks) to detect “step rot.”
- **Target persona + pain:** Operations managers whose runbooks become outdated after product/UI changes.
- **10‑second value moment:** Paste a 5‑step SOP → get a live checklist with last-run pass/fail statuses.
- **Core workflow:** Import SOP → add quick checks → schedule → alert on failure → export audit log.
- **Data + ethical source:** User-provided SOP text and optional credentials for checks.
- **Competitors + differentiation:** Compared to generic runbook tools, this verifies steps automatically rather than just storing them.

### Idea C — **Refund Reason Radar**
- **Novel hook:** Turn Stripe dispute/refund reasons into a structured, auto-prioritized product backlog.
- **Target persona + pain:** Growth PMs and founders who can’t turn churn into action.
- **10‑second value moment:** Connect Stripe → instantly see top 3 actionable refund patterns.
- **Core workflow:** Connect Stripe → ingest reasons → cluster themes → generate backlog → export.
- **Data + ethical source:** Stripe data via OAuth; only metadata needed.
- **Competitors + differentiation:** Analytics tools show churn rates, but this maps *reasons → actions* with suggested copy/UX fixes.

### Idea D — **Policy Receipt Tracker**
- **Novel hook:** Auto-proofs compliance evidence for vendor security questionnaires by tracking policy acknowledgment.
- **Target persona + pain:** Security leads who spend days answering “prove it” questions.
- **10‑second value moment:** Upload 3 policies → get a ready-to-share evidence pack.
- **Core workflow:** Upload policies → assign acknowledgments → track receipts → export evidence pack.
- **Data + ethical source:** Policy documents and acknowledgment metadata.
- **Competitors + differentiation:** GRC tools are heavy; this is lightweight evidence automation.

### Idea E — **UX Microcopy Lint**
- **Novel hook:** A linter for UI copy that flags “silent friction” phrases (legalistic, ambiguous, passive voice) and suggests clearer replacements.
- **Target persona + pain:** Product teams with inconsistent UI copy that lowers conversion.
- **10‑second value moment:** Paste UI strings → get a friction score and 5 quick fixes.
- **Core workflow:** Paste/import strings → lint → suggest edits → export.
- **Data + ethical source:** Only user-provided copy.
- **Competitors + differentiation:** Grammar tools exist, but this is *UX microcopy‑specific* with conversion heuristics.

---

## Task 1.2 — Scoring & Selection

| Idea | Novelty | Time‑to‑MVP | Willingness‑to‑Pay | Retention | Distribution | Risk | Moat | **Total** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpecGuard | 7 | 8 | 8 | 7 | 7 | 8 | 7 | **52** |
| SOP Drift Detector | 8 | 5 | 7 | 8 | 6 | 6 | 7 | **47** |
| Refund Reason Radar | 6 | 7 | 7 | 6 | 7 | 8 | 6 | **47** |
| Policy Receipt Tracker | 7 | 6 | 6 | 7 | 5 | 7 | 6 | **44** |
| UX Microcopy Lint | 6 | 8 | 5 | 5 | 6 | 9 | 4 | **43** |

**Selected idea:** **SpecGuard (API Change Radar)** — highest total score with a clear B2B pain, strong willingness to pay, and minimal regulatory risk.

---

## Task 1.3 — Fake Door Validation

### Landing Page Copy (Draft)
**Hero:**  
**Catch API breaking changes before your customers do.**  
SpecGuard turns your OpenAPI spec into a live contract radar that flags breaking payload drift in minutes.

**Subhead:**  
Upload your spec, add 1–3 sample requests, and get instant compatibility scoring plus nightly drift alerts.

**Primary CTA:**  
**Join the waitlist** (button)

**Value props:**
1. **Break‑risk scoring** tied to the spec, not just uptime.  
2. **Impact summaries** for engineering + customer success.  
3. **Exportable reports** for changelogs and incident follow‑ups.

**Social proof placeholder:**  
“Saved us from a surprise breaking change in our billing API.” — *Beta user*

### Pricing (3 tiers)
| Plan | Price | Ideal For | Key Limits |
| --- | --- | --- | --- |
| **Free** | $0 | Solo devs | 1 API, 1 check/day |
| **Pro** | $49/mo | Growing SaaS | 10 APIs, hourly checks, Slack alerts |
| **Team** | $199/mo | Platform teams | Unlimited APIs, SSO, audit logs |

### Mocked Demo Screenshots (Descriptions)
1. **“Spec Upload & Baseline”** — drag‑and‑drop OpenAPI file with instant validation and a green “Baseline Complete” badge.  
2. **“Drift Alert”** — diff view highlighting removed field `invoice_status` with a red *Breaking* tag.  
3. **“Impact Summary”** — card showing “3 services impacted” and a Markdown export preview.

### 10‑Question User Interview Script
1. What was the last time an API change surprised you? What happened?  
2. How do you monitor for breaking changes today?  
3. Which parts of the process take the most time?  
4. What’s the earliest you can realistically detect a breaking change?  
5. How do you communicate changes to downstream teams or customers?  
6. Do you maintain OpenAPI specs? If not, what do you use instead?  
7. What alerts or reports would make you trust the system?  
8. What would make this a “must‑have” vs. “nice‑to‑have”?  
9. How do you price or budget tools like this today?  
10. Who would need to approve purchase in your org?

---

## Competitor Comparison (Pre‑Build Requirement)

| Dimension | Postman Monitors | Runscope/BlazeMeter | Stoplight | **SpecGuard** |
| --- | --- | --- | --- | --- |
| Core focus | Uptime tests | API testing | API design | **Schema drift risk** |
| Alerts | Latency/uptime | Test pass/fail | Linting | **Breaking change alerts** |
| Spec awareness | Limited | Moderate | High | **High + impact scoring** |
| Change diffs | Basic | Basic | Spec diffs | **Payload + response fingerprint** |
| Output | Test report | Test report | Design report | **Impact summary + export** |

**Why we win:** SpecGuard uniquely combines spec‑aware schema validation with automated *impact scoring* and human‑readable change summaries, giving teams actionable insight rather than raw test results.

**What could kill this idea (risks):**
1. Teams don’t maintain accurate OpenAPI specs.  
2. Existing monitoring tools add enough spec diff features to close the gap.  
3. Users can’t easily provide stable sample requests.  
4. False positives erode trust in alerts.  
5. Pricing pressure from bundled API tools.  
6. Security concerns around sending API traffic to a third party.  
7. Long sales cycles for platform teams.  

**Defensible loop (workflow lock‑in):**  
As teams refine their baseline specs and sample requests inside SpecGuard, the alert tuning and drift history become a core part of their release process—switching tools would lose their accumulated compatibility baselines and change annotations.

---

## Phase 1 Wrap‑Up

**What was built**
- Innovation funnel artifacts (ideas, scoring, fake door, competitor analysis) for the **SpecGuard** concept.

**Where in the repo**
- `VALIDATION.md`

**How to run/test it**
- N/A (documentation only)

**What’s next**
- Phase 2: write PRD and UX wireframes.

**Uniqueness guardrail**
- Build around *spec‑aware drift risk scoring + impact summaries*, not generic API uptime testing.
