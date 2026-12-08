# Pledge — Product Requirements Document

Status: Working v1.0  
Product: Pledge  
Scope: Personal Vision + Community Check-in

## 1. Product summary

Pledge helps people turn an important personal vision into consistent action. A user defines what they want to become or accomplish, commits to a small repeatable action, and uses a trusted community to make progress visible and accountable.

The product has two connected parts:

1. **Personal Vision** — the user's private direction, goal, commitment, and progress.
2. **Community Check-in** — the shared space where members submit proof, review one another's progress, and provide accountability.

The current engineering prototype primarily demonstrates the Community Check-in loop. This document makes the relationship between both parts explicit.

## 1.1 Personal Vision experience

Personal Vision begins with an open, expressive prompt rather than a structured form:

> Tell me your wildest dream.

The user can hold a voice button to speak or type freely. The experience should not make the user feel constrained by predefined categories.

Pledge uses AI to interpret the dream and create a personalized Life Wheel. The wheel contains only the few life areas meaningfully covered by the dream—not a complete generic life assessment.

Rules for the AI-generated wheel:

- Show a minimum of 2 meaningful sectors when the dream supports them.
- Aim for 3–5 sectors.
- Never show more than 6 sectors.
- Do not add unrelated sectors to fill the wheel.
- Treat an unmentioned area as unknown, not as unimportant.

The user can add a missing sector if they want. Adding a sector is optional, and the user can explain it by voice or text. If they do not want to add anything, they continue to the next step.

The user then rates their current state on a radial, variable-sector wheel. The wheel is composed of angular slices around an open center, similar to the supplied reference architecture. Each slice represents one life area from the dream.

Wheel architecture:

- Only AI-detected or user-added sectors are rendered.
- The wheel divides the full circle evenly across the current sector count.
- Each sector has an outer area layer containing its label and dream context.
- Each sector has an inner painted layer representing the user's current-state score.
- The user paints from the center outward across 10 layers, or taps a layer to set the score.
- The center remains open so the wheel reads as a radial assessment rather than a pie chart.
- Adding or removing a sector recalculates the angular slices without changing existing scores.
- Labels must remain readable regardless of sector count and orientation.

The result shows the distance between the user's current state and the direction expressed in their dream.

After the assessment, Pledge should not force the user into a rigid or highly prescriptive life plan. Instead, it offers a small set of flexible **challenge blocks**: practical, self-contained ways to make progress toward a selected area.

Challenge blocks are options, not instructions. The user can choose, adapt, combine, postpone, or skip them. A selected block can later become the basis of a Community Check-in challenge.

## 2. Product principles

- Calm and serious, never shaming.
- Small actions make large visions achievable.
- Accountability comes from trusted peers, not surveillance.
- The user should always understand what is expected, what counts as progress, and what happens after a miss.
- Financial commitment must be transparent and treated as test-mode until legal, payment, and regional requirements are resolved.

## 3. Product architecture

### Part A — Personal Vision

The user creates and maintains a vision through the following stages:

1. Open dream capture by voice or text.
2. AI-generated Life Wheel with 2–6 relevant sectors.
3. Optional user-added sectors with voice or text explanation.
4. Current-state rating for each sector on a 10-layer wheel.
5. Suggested challenge blocks connected to the user's vision and highest-priority gaps.
6. User-selected or user-created minimum action, cadence, target date, and optional milestones.
7. Pledge amount and forfeit destination.

The resulting vision consists of:

- Vision or goal title
- Original dream statement
- Input mode: voice or text
- AI-generated life sectors
- User-added life sectors and explanations
- Current-state rating for each sector, from 1 to 10
- Suggested challenge blocks
- Selected or customized challenge block
- Minimum action
- Frequency: daily or weekly
- Target/end date
- Optional milestones
- Pledge amount
- Forfeit destination if the commitment is missed
- Current streak and progress status

Personal Vision is the source of truth for what the user promised to do. It should remain understandable even when the user has no active community.

The Life Wheel is an assessment and reflection tool. It must not imply that every life area needs to be optimized or that a low score is a failure.

Challenge blocks are the bridge between Personal Vision and Community Check-in. They should be understandable as standalone commitments and reusable later without requiring the user to repeat the entire vision exercise.

### Part B — Community Check-in

The community helps the user follow through by enabling:

- Circle creation or joining by invite link
- Member list and progress visibility
- Check-in submission with proof
- Peer confirmation or rejection
- Optional note on a decision
- Rejection dispute path
- Waiting, confirmed, rejected, and missed states

Community Check-in is the source of truth for whether a specific action was witnessed and confirmed by peers.

## 4. Primary user journey

1. User defines a Personal Vision.
2. User selects a minimum action and cadence.
3. User reviews and accepts the pledge terms.
4. User creates or joins a community circle.
5. User invites trusted people.
6. User completes the minimum action.
7. User submits a check-in with proof.
8. Circle members confirm or reject the check-in.
9. User sees the resulting status, streak, and next action.
10. At the end of the commitment period, the pledge is returned on success or handled according to the agreed terms.

## 5. MVP requirements

### 5.1 Personal Vision

#### Capture the dream

The landing experience presents the Pledge logo and the prompt “Tell me your wildest dream.” The user can hold to speak or type without selecting a category first.

The system must provide clear recording, processing, retry, and transcription states. The user must be able to edit the transcribed or typed dream before continuing.

#### Generate the Life Wheel

AI extracts a small number of relevant life sectors from the dream and shows them directly as a personalized wheel. The system must explain the sectors in plain language and avoid inventing unrelated areas.

#### Add an optional sector

The user can add a sector that the AI missed. They can describe why it matters using voice or text. They can also skip this step.

#### Rate the current state

The user rates each sector from 1 to 10 using the radial visual wheel. Painting outward is the primary interaction; tapping a layer and choosing a number are equivalent alternatives. The wheel should show the active sector clearly while preserving the surrounding sectors for context.

The interface must show which sector is currently being rated, preserve completed ratings, and allow the user to revise a rating before submitting.

#### Offer challenge blocks

After rating the wheel, Pledge presents a small selection of flexible challenge blocks related to the user's dream and selected life areas. Each block should include:

- A clear outcome or direction
- A suggested minimum action
- Optional variations for different commitment levels
- A suggested cadence
- A simple way to show proof

The system should avoid presenting the blocks as a single correct program. The user can select one, customize it, create their own, or continue without choosing one yet.

Challenge blocks must be stored as reusable objects that can later be attached to a Community Check-in challenge.

#### Create a vision

After the wheel assessment, the user chooses or customizes a challenge block, then defines the minimum action, cadence, and target date. The app should use the largest meaningful gaps as suggestions, but the user remains in control of the final commitment.

#### Set a pledge

The user can choose a test-mode pledge amount and a forfeit destination. Before confirmation, the app must show a plain-language summary:

> Do [minimum action] [frequency] until [end date]. If the commitment is met, the pledge is returned. If it is missed, the pledge goes to [destination].

The current prototype supports $10, $25, $50, and $100 test amounts and charity, group pot, and platform destinations.

#### View progress

The user can see the active vision, today's required action, current streak, next check-in, and pledge status.

### 5.2 Community Check-in

#### Create or join a circle

The user can create a circle and share an invite link. An invited user can join the relevant circle and see the shared commitment context.

#### Submit a check-in

The user can submit text proof in MVP. Photo proof is planned and should be represented in the data model even before the upload experience is complete.

#### Confirm a check-in

A circle member can confirm or reject another member's check-in. The member can optionally add a note.

#### Resolve a check-in

The user sees one of these outcomes:

- Waiting for confirmation
- Confirmed
- Rejected
- Disputed
- Missed or expired

The current prototype demonstrates waiting, confirmed, and rejected states with demo confirmation controls.

## 6. Screen map

### Personal Vision screens

- Landing / dream prompt
- Voice capture
- Dream transcription and edit
- AI Life Wheel result
- Add a missing sector
- Current-state 10-layer rating wheel
- Challenge block suggestions
- Challenge block detail and customization
- Vision summary
- Vision introduction / empty state
- Create vision details
- Set minimum action and frequency
- Set pledge
- Review commitment
- Personal progress / active vision
- Milestone or pledge-returned celebration

### Community Check-in screens

- Circle introduction / empty state
- Create or join circle
- Invite members
- Circle overview
- Today's check-in
- Proof submission
- Waiting for peers
- Check-in review
- Confirmed result
- Rejected result
- Dispute flow

## 7. States and edge cases

Every screen must define loading, empty, offline, and error states.

Important product states include:

- No active vision
- Vision created but no circle
- Invite link expired or invalid
- Circle has not reached the minimum member count
- Check-in submitted with missing proof
- Challenge block selected but not yet activated
- Challenge block customized by the user
- Challenge block converted into a Community Check-in challenge
- Check-in waiting for confirmation
- Majority confirmation reached
- Conflicting confirmations
- Rejected check-in
- User disputes a rejection
- User misses the required window
- Pledge-returned success
- Payment or transfer unavailable

## 8. Trust, safety, and fairness requirements

- Use neutral language for missed actions and rejected check-ins.
- Show who can see each check-in before submission.
- Prevent a confirmer from benefiting directly from a pledge they decide.
- Define the confirmation threshold clearly.
- Provide a dispute path before a rejection becomes final.
- Record confirmation events for later review.
- Do not describe test-mode money as real money.
- Obtain legal and payments review before enabling real pledges.

## 9. Data model boundary

The Personal Vision domain owns:

- Goal
- Minimum action
- Frequency
- End date
- Milestones
- Pledge

The Community Check-in domain owns:

- Circle
- Members
- Check-in
- Proof
- Confirmations
- Disputes

The shared key between the domains is `goalId` / vision ID. The API should allow the community experience to be replaced or evolved without changing the Personal Vision model.

The shared reusable object between the domains is a **challenge block**. A block can originate from Personal Vision, be customized by the user, and later be activated as a Community Check-in commitment.

## 10. Success metrics

### Activation

- Vision creation completion rate
- Pledge review completion rate
- Circle creation or join rate
- Invite acceptance rate

### Engagement

- First check-in completion rate
- Check-in completion rate by week
- Median confirmation time
- Percentage of check-ins receiving confirmation

### Outcome

- 7-day and 30-day continuation rate
- Vision completion rate
- Pledge-return rate
- Dispute rate
- Circle retention

## 11. MVP scope decisions

Included:

- One active vision per user
- Daily and weekly cadence
- Test-mode pledge
- Text proof
- Circle invite link
- Peer confirmation and rejection
- Streak and result states

Deferred:

- Public feed
- Direct messaging
- Marketplace
- Health and fitness integrations
- Advanced reputation scoring
- Multiple concurrent visions
- Complex multi-week programs or rigid plans
- Real-money movement until legal and payments review is complete

## 12. Open decisions

- Is Personal Vision private by default, with only the active commitment shared to a circle?
- Can a user belong to multiple circles?
- Can a circle support multiple visions, or does each circle represent one shared commitment?
- What is the minimum circle size and confirmation threshold?
- What is the exact check-in deadline and time-zone behavior?
- What happens after a rejected check-in is disputed?
- Which pledge destinations are available at launch?
- What is the first audience: fitness, learning, savings, or general self-improvement?
- Should challenge blocks be generated only by AI, curated by the product team, or use both approaches?
- Can users share challenge blocks with their circle, or are they private until activated?

## 13. Engineering handoff

- Preserve the mock API shapes while the backend is finalized.
- Keep design tokens in one source file.
- Support 44pt minimum touch targets and Dynamic Type.
- Respect Reduce Motion and Reduce Transparency.
- Add explicit route/state handling as the flow grows beyond the current linear prototype.
- Replace demo confirmation controls with authenticated member actions.
- Add photo proof upload behind a feature flag.
- Define a stable challenge-block API so Personal Vision suggestions can become Community Check-in commitments.
- Add analytics events for the metrics above.

## 14. Definition of product-ready

The product is ready for engineering implementation when:

- The Personal Vision and Community Check-in boundaries are approved.
- Every MVP screen has a success, empty, loading, offline, and error state.
- Pledge terms and missed-action behavior are legally reviewed.
- Confirmation, rejection, and dispute rules are explicit.
- The API contract covers both domains and their shared vision ID.
- The end-to-end prototype can demonstrate create vision → pledge → join circle → check in → confirm → see progress.
- A selected challenge block can be activated as a community challenge without recreating its definition.
