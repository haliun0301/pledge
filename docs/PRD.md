# PRD: Pledge App (working name)

Status: Draft v0.1. Owner: Design. Engineering review needed (see Open Questions).

## 1. Summary
A mobile app that helps people achieve long-term goals through **peer accountability and financial commitment**. Users set a goal with a small minimum action, pledge money, and join a small circle of friends who confirm each other's check-ins. Consistency returns the pledge.

## 2. Problem
People drop long-term goals because (a) self-reporting is easy to skip, (b) there is no social cost to quitting, and (c) big goals feel too large to act on daily.

## 3. Goals
- Users take a **minimum action consistently**.
- Accountability comes from **peers, not self-checking**.
- A premium, calm, motivating experience that makes consistency feel rewarding.
- Foundation for a community-driven business that grows by inviting people to join.

## 4. Non-goals (v1)
Public feed, direct messaging, marketplace, monetization features, third-party health integrations.

## 5. Core loop
1. Set a goal with a **minimum action** (daily or weekly).
2. **Pledge** an amount and choose where it goes if missed.
3. Join or invite a **circle** (small group of friends).
4. **Check in** with proof.
5. Circle **confirms**.
6. Consistency returns the pledge and earns rewards, which brings the user back.

## 6. Users
Primary: people with a long-term personal goal who respond to social accountability. First audience segment: TBD (see Open Questions).

## 7. Features (v1)

### 7.1 Goal creation
- Title, end date, minimum action, frequency.
- Milestones (optional, light).

### 7.2 Pledge
- Amount selection.
- Destination of forfeited money, chosen by the user: **charity**, **group pot**, or **platform**. Each option can be switched off by configuration.
- Clear plain-language summary of terms before confirming.

### 7.3 Circles
- Create a circle, invite by link or contact.
- Member list with progress at a glance.

### 7.4 Check-in and proof
- v1 proof types: **photo** and **text**.
- Later: Strava, Apple Health, Google Health Connect.

### 7.5 Peer confirmation
- Members confirm or reject a check-in, with an optional note.
- Guardrails v1: majority confirmation (3+ members need more than one confirmer), confirmers cannot receive the forfeited pledge of people they confirm, dispute button for rejected check-ins.
- Later: verified-proof weighting, confirmer reputation.

### 7.6 Rewards
- Pledge returned on success.
- Streaks and milestone celebrations (motion and haptics).
- Exact reward types TBD.

### 7.7 System states
Empty, loading, and error states for every screen (new user with no goal, no circle, offline, failed proof upload).

## 8. Design principles
- Calm, serious but supportive. A missed day feels honest, never shaming.
- Premium feel: consistent tokens, soft materials, meaningful haptics, spring motion.
- Accessibility: 44pt minimum tap targets, Dynamic Type, Reduce Motion, Reduce Transparency.
- Design tokens live in code in one file.

## 9. Key moments to design
Setting the pledge, check-in submit, peer confirmation nudge, pledge returned celebration, missed day.

## 10. Technical approach
- Front end: Expo (React Native) with TypeScript, targeting iOS, Android, and a web preview.
- Back end: owned by the engineering team.
- v1 front end is built against a **mock data layer** with the same shape as the planned API, so the real API replaces it by swapping one module.
- Money is mocked until the payment system exists.

## 11. Open questions
**Legal and payments (Engineering and Legal):**
- Where can funds be held and returned, in which regions? Escrow and regulation requirements.
- Are all three forfeit destinations allowed at launch?
- App Store and Google Play policy for real-money features.

**Product:**
- First audience and goal categories (fitness, learning, savings, general).
- App name.
- Reward types.
- Collusion guardrails beyond v1 set.

**Engineering:**
- Auth method (SSO, email, OAuth).
- API spec or example responses.
- Staging environment.
- Long-term ownership of the app code.

## 12. Milestones
1. Project skeleton, design tokens, mock data layer.
2. Flow: Create goal, Set pledge, Invite circle, Check-in and confirm.
3. System states, motion and haptics pass.
4. Review with engineering, connect real API.
