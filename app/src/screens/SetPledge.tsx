import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Option, Screen } from '../components/ui';
import { api, ForfeitDestination, FORFEIT_OPTIONS, formatMoney, Goal, Pledge } from '../data/mock';
import { colors, space, type } from '../theme/tokens';

const AMOUNTS_CENTS = [1000, 2500, 5000, 10000];

export function SetPledge({ goal, onDone, onBack }: { goal: Goal; onDone: (pledge: Pledge) => void; onBack: () => void }) {
  const [amountCents, setAmountCents] = useState(2500);
  const [destination, setDestination] = useState<ForfeitDestination>('charity');
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    try {
      onDone(
        await api.createPledge({
          goalId: goal.id,
          amountCents,
          currency: 'USD',
          forfeitDestination: destination,
        }),
      );
    } finally {
      setLoading(false);
    }
  }

  const destLabel = FORFEIT_OPTIONS.find((o) => o.value === destination)?.label.toLowerCase();

  return (
    <Screen
      step="Step 2 of 3"
      title="Put something on it"
      subtitle="Your pledge comes back when you stay consistent. Test mode: no real money moves."
      footer={<Button label={`Pledge ${formatMoney(amountCents)}`} onPress={submit} loading={loading} />}
      onBack={onBack}
    >
      <Card style={{ alignItems: 'center' }}>
        <Text style={type.amount}>{formatMoney(amountCents)}</Text>
        <Text style={[type.caption, { marginTop: space.xs }]}>{goal.title}</Text>
      </Card>

      <View style={{ gap: space.md }}>
        <Text style={type.heading}>How this challenge works</Text>
        <Card style={{ gap: space.lg }}>
          <Rule icon="01" title="Do it every day" body={`Complete “${goal.minimumAction}” ${goal.frequency}. Your streak is yours to keep.`} />
          <Rule icon="02" title="A member checks in" body="Each day, one member is chosen at random to verify your streak." />
          <Rule icon="03" title="Keep the promise" body="Stay consistent and your pledge comes back. Miss a check and it goes where you choose below." />
        </Card>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
        {AMOUNTS_CENTS.map((c) => (
          <View key={c} style={{ flexGrow: 1, flexBasis: '40%' }}>
            <Option label={formatMoney(c)} selected={c === amountCents} onPress={() => setAmountCents(c)} />
          </View>
        ))}
      </View>

      <Text style={type.heading}>If you miss, it goes to</Text>
      {FORFEIT_OPTIONS.map((o) => (
        <Option
          key={o.value}
          label={o.label}
          description={o.description}
          selected={o.value === destination}
          onPress={() => setDestination(o.value)}
        />
      ))}

      <Text style={[type.caption, { color: colors.textMuted }]}>
        In plain words: you pledge {formatMoney(amountCents)}. Do "{goal.minimumAction}" {goal.frequency} and you
        get it back. Miss it and it goes to {destLabel}.
      </Text>
    </Screen>
  );
}

function Rule({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: space.md, alignItems: 'flex-start' }}>
      <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.surfaceRaised, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border }}>
        <Text style={{ color: colors.accent, fontSize: 11, fontWeight: '800' }}>{icon}</Text>
      </View>
      <View style={{ flex: 1, gap: space.xs }}>
        <Text style={type.body}>{title}</Text>
        <Text style={type.caption}>{body}</Text>
      </View>
    </View>
  );
}
