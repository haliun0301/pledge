// Mock data layer. Shapes mirror the planned API; the engineering team's real
// API replaces this module. Money is fake until the payment system exists.

export type Frequency = 'daily' | 'weekly';
export type ForfeitDestination = 'charity' | 'group_pot' | 'platform';
export type ProofType = 'photo' | 'text';

export interface Goal {
  id: string;
  title: string;
  minimumAction: string;
  frequency: Frequency;
  endDate: string; // ISO date
}

export interface Pledge {
  goalId: string;
  amountCents: number;
  currency: 'USD';
  forfeitDestination: ForfeitDestination;
}

export interface Member {
  id: string;
  name: string;
  streak: number;
}

export interface Circle {
  id: string;
  goalId: string;
  inviteLink: string;
  members: Member[];
}

export interface CheckIn {
  id: string;
  goalId: string;
  memberId: string;
  proofType: ProofType;
  proofText?: string;
  createdAt: string;
  confirmations: { memberId: string; confirmed: boolean }[];
}

export const FORFEIT_OPTIONS: {
  value: ForfeitDestination;
  label: string;
  description: string;
}[] = [
  { value: 'charity', label: 'Charity', description: 'Goes to a cause you choose.' },
  { value: 'group_pot', label: 'Group pot', description: 'Shared with members who stayed on track.' },
  { value: 'platform', label: 'Platform', description: 'Supports running the app.' },
];

const wait = (ms = 400) => new Promise<void>((r) => setTimeout(r, ms));

const me: Member = { id: 'me', name: 'You', streak: 0 };

export const api = {
  async createGoal(input: Omit<Goal, 'id'>): Promise<Goal> {
    await wait();
    return { id: 'goal-1', ...input };
  },
  async createPledge(input: Pledge): Promise<Pledge> {
    await wait();
    return input;
  },
  async createCircle(goalId: string): Promise<Circle> {
    await wait();
    return {
      id: 'circle-1',
      goalId,
      inviteLink: 'https://pledge.app/join/abc123',
      members: [
        me,
        { id: 'm2', name: 'Alex', streak: 4 },
        { id: 'm3', name: 'Sam', streak: 2 },
      ],
    };
  },
  async submitCheckIn(input: {
    goalId: string;
    proofType: ProofType;
    proofText?: string;
  }): Promise<CheckIn> {
    await wait();
    return {
      id: 'checkin-1',
      memberId: me.id,
      createdAt: new Date().toISOString(),
      confirmations: [],
      ...input,
    };
  },
  async confirmCheckIn(checkInId: string, confirmed: boolean) {
    await wait(250);
    return { checkInId, confirmed };
  },
};

export function formatMoney(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}
