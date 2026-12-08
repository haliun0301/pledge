import React from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Screen } from '../components/ui';
import { colors, space, type } from '../theme/tokens';

export function PledgeConfirmed({ amount, challengeTitle, onContinue }: { amount: string; challengeTitle: string; onContinue: () => void }) {
  return (
    <Screen title="Pledge confirmed" subtitle={`You pledged ${amount} to this challenge.`} footer={<Button label="Back to challenges" onPress={onContinue} />}>
      <Card style={{ alignItems: 'center', gap: space.md, paddingVertical: 36 }}>
        <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#FFF', fontSize: 42, fontWeight: '700', marginTop: -4 }}>✓</Text>
        </View>
        <Text style={type.heading}>{challengeTitle}</Text>
        <Text style={[type.caption, { textAlign: 'center' }]}>Your pledge is now attached to this challenge folder.</Text>
      </Card>
    </Screen>
  );
}
