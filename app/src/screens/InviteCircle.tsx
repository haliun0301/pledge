import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Share, Text, View } from 'react-native';
import { Button, Card, Screen } from '../components/ui';
import { api, Circle, Goal } from '../data/mock';
import { colors, radius, space, type } from '../theme/tokens';

export function InviteCircle({ goal, onDone, onBack }: { goal: Goal; onDone: (circle: Circle) => void; onBack: () => void }) {
  const [circle, setCircle] = useState<Circle | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.createCircle(goal.id).then(setCircle, () => setError(true));
  }, [goal.id]);

  if (error) {
    return (
      <Screen
        step="Step 3 of 3"
        title="Couldn't create your circle"
        subtitle="Check your connection and try again."
        onBack={onBack}
      >
        <Button label="Try again" onPress={() => { setError(false); api.createCircle(goal.id).then(setCircle, () => setError(true)); }} />
      </Screen>
    );
  }

  if (!circle) {
    return (
      <Screen step="Step 3 of 3" title="Creating your circle">
        <ActivityIndicator color={colors.accent} />
      </Screen>
    );
  }

  return (
    <Screen
      step="Step 3 of 3"
      title="Bring your people"
      subtitle="They'll confirm your check-ins, and you'll confirm theirs."
      onBack={onBack}
      footer={
        <>
          <Button
            label="Share invite link"
            variant="secondary"
            onPress={() => Share.share({ message: `Join my circle: ${circle.inviteLink}` })}
          />
          <Button label="Continue" onPress={() => onDone(circle)} />
        </>
      }
    >
      <Card style={{ gap: space.lg }}>
        {circle.members.map((m) => (
          <View key={m.id} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceRaised,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={type.heading}>{m.name[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={type.body}>{m.name}</Text>
              <Text style={type.caption}>{m.streak} day streak</Text>
            </View>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
