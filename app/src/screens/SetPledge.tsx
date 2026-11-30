import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Option, Screen } from '../components/ui';
import { api, ForfeitDestination, FORFEIT_OPTIONS, formatMoney, Goal, Pledge } from '../data/mock';
import { colors, space, type } from '../theme/tokens';

const AMOUNTS_CENTS = [1000, 2500, 5000, 10000];

export function SetPledge({ goal, onDone }: { goal: Goal; onDone: (pledge: Pledge) => void }) {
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
      step="Step 2 of 4"
      title="Put something on it"
      subtitle="Your pledge comes back when you stay consistent. Test mode: no real money moves."
      footer={<Button label={`Pledge ${formatMoney(amountCents)}`} onPress={submit} loading={loading} />}
    >
      <Card style={{ alignItems: 'center' }}>
        <Text style={type.amount}>{formatMoney(amountCents)}</Text>
        <Text style={[type.caption, { marginTop: space.xs }]}>{goal.title}</Text>
      </Card>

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
