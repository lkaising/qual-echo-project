# Innovation — Phase 1 Frame & Evidence Lock

The locked frame for the Innovation subsection. Phase 2 composes from this document. It fixes the claim set, the three moves and credibility anchor for each claim, the aim traces, the comparator positioning, the citation budget, and the paragraph plan.

## Scope and non-claims

- **Length:** 500–650 words; one page (`page_budget.md` allots Innovation 1 page).
- **Central distinctive move:** runtime perception–control integration built on a *characterized* graded image-quality signal, evaluated against *independent* diagnostic-quality endpoints and under realistic disturbance — coupling that signal with adaptive force-pose control as a single acquisition capability for a defined three-view TTE subset (PLAX, mid-papillary PSAX, A4C). The integration is the vehicle; the distinctiveness is the characterized control-ready signal, the independent endpoints, the maintenance/robustness evaluation, and the ablation evidence that quality-driven coupling — not any single component — carries the result.
- **The section does not claim:** first robotic or first cardiac TTE; invention of any component (runtime ultrasound feedback, image-informed force regulation, and view-adequacy models all exist); sonographer replacement; autonomous diagnosis; comprehensive or all-view coverage; clinical or regulatory deployment readiness; patient-outcome improvement; paradigm-change at a scale the Approach cannot support; or superiority over external systems without matched evaluation. (Inherited from the Specific Aims disclaimer, the comparator guardrails §6, and `scope_and_non_goals.md`.)

## The claim set

Three claims, one per aim. All are integrative or methodological — the project's strongest and safest category, since the components are precedented and the coupling, context, and validation logic are what is new. Each claim runs the three moves (paradigm → move → advantage) and carries a credibility anchor and an aim trace.

### Claim 1 — A control-relevant image-quality signal (Aim 1)

- **Type:** methodological / technical.
- **Paradigm:** deep-learning view-adequacy models are used for offline classification or to display real-time guidance to a human operator; the view-adequacy or diagnostic-quality signal is consumed by a person or scored after the fact, not exposed and characterized as a control input.
- **Move:** convert that model output into a low-latency signal with a characterized latency-and-stability operating envelope, qualifying it as a control input rather than an offline label.
- **Advantage ("so what"):** establishing the signal's latency, stability, and graded coupling-loss response defines whether the runtime output is *control-ready* — a property an end-to-end policy's task-level convergence never establishes. The field gains a characterized control input it can reason about and reuse, not a black-box feature embedding internal to one policy.
- **Credibility anchor:** the underlying view-adequacy / real-time-guidance model class is demonstrated [M17]; Aim 1 characterizes the latency-and-stability envelope offline and on benchtop *before* the signal is closed in any loop.
- **Aim trace:** Aim 1 (establishes the signal; qualifies it for Aims 2–3).

### Claim 2 — Joint image-quality-guided force–pose coupling (Aim 2)

- **Type:** integrative.
- **Paradigm:** integration of deep-learning perception with robotic control is an active, surveyed direction [M56], but realized cardiac/TTE systems leave the pieces decoupled — image-quality scoring drives a view search while contact force is regulated on a separate axis, or image-servo and admittance are combined to optimize an acoustic window rather than to attain a defined diagnostic-quality view. The closest realized system regulates force on one axis, decoupled from its image-quality model [M30]. Where a cardiac loop is integrated rather than decoupled, it is an end-to-end learned policy that servos toward a sonographer-defined feature target, consuming the image signal as a black box rather than exposing and characterizing it as a control input.
- **Move:** close image quality, pose, and force into one adaptive loop, so the image-quality signal jointly drives force and pose to attain selected standard views.
- **Advantage ("so what"):** the field can test whether a *characterized, graded* quality signal driving the loop attains views that pass *independent, blinded* diagnostic-quality criteria — a harder question than whether a closed loop converges to its own sonographer-defined feature target. The four-condition ablation isolates whether the quality-driven coupling, not any single component, produces that independently rated attainment.
- **Credibility anchor:** each component (runtime ultrasound feedback, image-informed force regulation, view-adequacy scoring) is individually demonstrated [M56]; Aim 2's less-integrated baselines (open-loop scripted scanning, force-only stabilization, pose-only adjustment with image feedback) isolate the coupling effect, so the claim is tested against its own ablations rather than asserted. What distinguishes the claim from end-to-end servoing is not coupling as such but that the coupled input is a characterized graded quality signal, evaluated against independently rated diagnostic-quality endpoints and isolated by ablations, rather than a self-referential feature-convergence target.
- **Aim trace:** Aim 2 (and the first prediction of the central hypothesis).

### Claim 3 — Maintenance, recovery, and robustness as the endpoint bundle (Aim 3)

- **Type:** methodological (measurement / validation logic).
- **Paradigm:** the closest cardiac/TTE systems report search efficiency, optimal-solution rate, or single-shot attainment, and stop once a view is found; sustained maintenance and recovery under the disturbances that make TTE difficult are underrepresented as endpoints.
- **Move:** make view-maintenance duration, perturbation-recovery time, and force-safety robustness the primary endpoint bundle, evaluated under a programmable disturbance substrate (respiratory motion, rib interference, acoustic-window and coupling-loss disturbances) across staged validation.
- **Advantage ("so what"):** shifts the question from "can it find the view" to "can it hold and recover the view under realistic disturbance" — a measurable robustness quantity the field can compare on matched endpoints, and the property that distinguishes acquisition assistance that could survive real use.
- **Credibility anchor:** the individual disturbances are characterized in prior work; the programmable phantom and staged phantom→exploratory-volunteer substrate make them controllable and measurable, with claims restricted to tested conditions.
- **Aim trace:** Aim 3 (and the second prediction of the central hypothesis).

## Comparator positioning

Position by the *pattern* in prior work, not by re-naming systems. Background and Significance already establishes the named comparator landscape — Echo-Robot [M30] alone appears throughout B&S and all three aims — so Innovation's distinct job is the distinctiveness argument, which rests on the class-level pattern:

- Runtime ultrasound feedback as a control input is established, mostly outside TTE — so runtime image-based optimization is not itself the claim.
- Force and contact regulation is mature — so force control is not the claim.
- View-adequacy and probe-guidance models compute acquisition feedback for a human — so the signal existing is not the claim; making it drive embodied control is.
- The closest cardiac/TTE systems perform single-shot attainment with force and image quality on separate loops — so the claim is the *joint* runtime coupling plus the *maintenance/recovery* endpoint reframing.
- Where a cardiac loop is closed end-to-end, the learned signal servos toward a self-referential feature target and is never exposed or characterized as a control input — so the claim is a characterized graded quality signal evaluated against independently rated diagnostic-quality endpoints, not closed-loop coupling as such.

**Naming discipline:** Echo-Robot [M30] may be named at most once, as the single closest realized system, to concede prior work fairly; it can drop to zero if the class-level pattern carries the contrast. Do not enumerate the direct cluster (Tang, Shida ×2, Soemantoro) by name — that is B&S's work and would read as a Background paragraph. Honor the comparator guardrails: concede prior work fairly, claim only the unresolved integration, never "first." The end-to-end-servoing contrast stays at the class level; the single named Zakeri concession lives in B&S.

## Citation budget

Innovation cites loosely. Anchors:

- **[M17]** — view-adequacy / real-time DL guidance model; Claim 1 signal anchor.
- **[M56]** — Han 2026 review, "From Recognition to Action"; frames the integration direction and that components are individually demonstrated (Claim 2 paradigm and anchor). A review, not a competing system.
- **[M30]** — Echo-Robot; the closest realized system, named at most once in Claim 2.
- **[M102]** — ASE view criteria; optional, only if "diagnostic-quality selected views" needs a definitional anchor. Prefer to omit (operational detail belongs to Approach).
- **[M98]** (Zakeri) — deliberately *not* cited in Innovation. The end-to-end-servoing contrast stays at the class level (unnamed); the single named Zakeri concession lives in B&S (addendum call 4). A drafter should not add this citation, and the class-level contrast is intentional, not an oversight.

No component-by-component citation enumeration; [M56] covers "components individually demonstrated" as a review anchor.

## Vocabulary

"Real time" appears only as a description of the prior-art guidance/view-adequacy model class (e.g., [M17]). The project's own signal and loop use "low-latency," "runtime," or "sensor-to-formed-signal latency." Match the canonical Specific Aims vocabulary; name the view subset as PLAX, mid-papillary PSAX, and A4C.

## Paragraph plan

~500–650 words, four paragraphs:

1. **Opener (~80–110 w):** name the central distinctive move — runtime perception–control integration whose distinctiveness is a *characterized* graded quality signal evaluated against *independent* diagnostic-quality endpoints under realistic disturbance — and the paradigm it departs from (image quality as a post-hoc measure or human-facing display rather than a characterized control input; closed loops that converge to their own feature target rather than to independently rated quality). Frame the integration direction with [M56]; keep the end-to-end-servoing contrast at class level (no [M98] citation). One move from limitation to what is different here; no re-arguing the burden (that is B&S).
2. **Claim 1 paragraph (~120–140 w):** the control-relevant signal, three moves + anchor, tied to Aim 1.
3. **Claim 2 paragraph (~130–150 w):** the joint coupling, three moves + anchor, tied to Aim 2; Echo-Robot [M30] named here if at all.
4. **Claim 3 paragraph + close (~140–160 w):** the maintenance/recovery/robustness reframing, three moves + anchor, tied to Aim 3; close on the field-level payoff — what bedside cardiac-imaging access this makes reachable — at a scale the Approach supports. No clinical-deployment or patient-outcome promise.

## Addendum — 2026-05-29: Zakeri [M98] framing lock (ratified)

Six framing calls ratified for handling Zakeri's DBUVS system [M98] and propagating its treatment across the proposal. Verified anatomy of [M98] (read in full): a SAC-trained DRL policy maps a 4096-dim image-feature vector to a velocity screw fed to a low-level hybrid force/position controller; targets PSAX, PLAX, SC, and A4C; trained in a GenAI-simulated environment and tested on a static Blue Phantom training block at five trials per view; success is convergence to a sonographer-defined feature target, benchmarked against a remote sonographer. These calls are cross-cutting: they lock the Innovation frame here and govern Background and Significance, Aim 2, and the Specific Aims defense. They gate the pending edit plan; section prose is not rewritten by this addendum.

1. **Lead differentiator (durable high ground).** The project's primary contrast with Zakeri is the blinded, independent, society-anchored diagnostic-quality endpoint versus Zakeri's self-referential, sonographer-defined feature target (success means converging to a feature signature the same sonographer defined, scored by feature-error norm, with no independent quality rating). All other contrasts are supporting, not lead.

2. **Force framing (everywhere Zakeri appears).** Describe Zakeri's force as normal-axis force regulated to a per-view, image-feature-keyed setpoint, not runtime quality-driven joint force-pose adaptation. Retire "decoupled" for Zakeri; reserve "decoupled" for Echo-Robot [M30], whose z-axis constant-force compliance is genuinely decoupled from its image-quality CNN.

3. **Force-coupling rationale (carry into B&S, Innovation, and the Aim 2 defense).** Quality-driven force adaptation earns its place because graded diagnostic quality is force-sensitive under realistic imaging constraints such as breathing, rib shadowing, and patient-specific acoustic windows. The contrast is not phantom versus no-phantom: the project's staged validation includes phantom work. It is Zakeri's static Blue Phantom plus GenAI-simulation and self-referential feature-convergence endpoint versus the project's staged scope of an independent diagnostic-quality endpoint, dynamic-disturbance testing, and volunteer anatomy, none of which a static, feature-keyed normal-force setpoint on a static phantom addresses.

4. **Innovation handling.** Contrast end-to-end servoing at the class level in Innovation; the single named Zakeri concession lives in Background and Significance, not Innovation, preserving the naming discipline (Innovation names at most Echo-Robot [M30], once).

5. **Specific Aims.** Leave the current "image-quality" wording unchanged and do not add [M98] to the SA citation set. Defense readiness only: the independent-diagnostic-endpoint contrast in call 1 is the answer if the "quality" wording is pressed.

6. **Bounded autonomy.** Keep bounded and shared autonomy as project identity, but do not use it as the Zakeri differentiator: Zakeri is also supervised (deadman activation button plus dual e-stops). Differentiate on characterization, endpoint, and real-anatomy scope, not supervision level.

**Terminology.** "Hand-picked feature target" is internal shorthand only; in proposal prose use "sonographer-defined feature target" or "self-referential feature-convergence endpoint." Reserve "decoupled" for Echo-Robot [M30] (call 2). Do not frame phantom work as out of scope: the project's staged validation includes a phantom stage (call 3).
