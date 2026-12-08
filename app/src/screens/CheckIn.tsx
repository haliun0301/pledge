import React, { useState } from 'react';
import { Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Button, Card, Field, Screen } from '../components/ui';
import { api, CheckIn as CheckInModel, Circle, Goal } from '../data/mock';
import { colors, space, type } from '../theme/tokens';

type Phase = 'submit' | 'waiting' | 'confirmed' | 'rejected';

export function CheckIn({ goal, circle, onRestart, onBack }: { goal: Goal; circle: Circle; onRestart: () => void; onBack: () => void }) {
  const [proofText, setProofText] = useState('');
  const [phase, setPhase] = useState<Phase>('submit');
  const [loading, setLoading] = useState(false);
  const [checkIn, setCheckIn] = useState<CheckInModel | null>(null);

  const friends = circle.members.filter((m) => m.id !== 'me');

  async function submit() {
    setLoading(true);
    try {
      setCheckIn(await api.submitCheckIn({ goalId: goal.id, proofType: 'text', proofText: proofText.trim() }));
      setPhase('waiting');
    } finally {
      setLoading(false);
    }
  }

  // Demo only: simulate a friend responding so the full loop can be seen.
  async function simulateFriend(confirmed: boolean) {
    if (!checkIn) return;
    setLoading(true);
    try {
      await api.confirmCheckIn(checkIn.id, confirmed);
      Haptics.notificationAsync(
        confirmed ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
      ).catch(() => {});
      setPhase(confirmed ? 'confirmed' : 'rejected');
    } finally {
      setLoading(false);
    }
  }

  if (phase === 'submit') {
    return (
      <Screen
        step="Step 4 of 4"
        title="Today's check-in"
        subtitle={`${goal.minimumAction}. Show your circle you did it.`}
        footer={<Button label="Send to circle" onPress={submit} disabled={!proofText.trim()} loading={loading} />}
        onBack={onBack}
      >
        <Field
          label="Proof (text for now, photo coming)"
          placeholder="Ran 2.4 km this morning"
          value={proofText}
          onChangeText={setProofText}
          multiline
        />
      </Screen>
    );
  }

  if (phase === 'waiting') {
    return (
      <Screen
        step="Step 4 of 4"
        title="Waiting for your circle"
        subtitle={`${friends.map((f) => f.name).join(' and ')} will confirm.`}
        footer={
          <>
            <Text style={[type.caption, { textAlign: 'center' }]}>Demo controls: simulate a friend's response</Text>
            <Button label="Friend confirms" onPress={() => simulateFriend(true)} loading={loading} />
            <Button label="Friend rejects" variant="secondary" onPress={() => simulateFriend(false)} loading={loading} />
          </>
        }
        onBack={onBack}
      >
        <Card>
          <Text style={type.body}>{checkIn?.proofText}</Text>
        </Card>
      </Screen>
    );
  }

  const ok = phase === 'confirmed';
  return (
    <Screen
      title={ok ? 'Confirmed. Nice work.' : 'Not confirmed this time'}
      subtitle={
        ok
          ? 'Your circle has your back. Come back tomorrow to keep your pledge safe.'
          : "No worries. You can dispute this or check in again. One miss doesn't end it."
      }
      footer={<Button label="Start over" variant="secondary" onPress={onRestart} />}
    >
      <Card style={{ alignItems: 'center', gap: space.sm }}>
        <View
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: ok ? colors.success : colors.warning,
          }}
        />
        <Text style={type.heading}>{ok ? 'Streak: 1 day' : 'Streak paused'}</Text>
      </Card>
    </Screen>
  );
}
