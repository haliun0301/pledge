import React, { useState } from 'react';
import { Button, Field, Option, Screen } from '../components/ui';
import { api, Frequency, Goal } from '../data/mock';

export function CreateGoal({ onDone }: { onDone: (goal: Goal) => void }) {
  const [title, setTitle] = useState('');
  const [minimumAction, setMinimumAction] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [loading, setLoading] = useState(false);

  const valid = title.trim().length > 0 && minimumAction.trim().length > 0;

  async function submit() {
    setLoading(true);
    try {
      const goal = await api.createGoal({
        title: title.trim(),
        minimumAction: minimumAction.trim(),
        frequency,
        endDate: new Date(Date.now() + 90 * 86400000).toISOString(),
      });
      onDone(goal);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen
      step="Step 1 of 4"
      title="What's your goal?"
      subtitle="Pick something big, then the smallest action that keeps it moving."
      footer={<Button label="Continue" onPress={submit} disabled={!valid} loading={loading} />}
    >
      <Field label="Goal" placeholder="Run a half marathon" value={title} onChangeText={setTitle} />
      <Field
        label="Minimum action"
        placeholder="Run 2 km"
        value={minimumAction}
        onChangeText={setMinimumAction}
      />
      <Option
        label="Every day"
        selected={frequency === 'daily'}
        onPress={() => setFrequency('daily')}
      />
      <Option
        label="Every week"
        selected={frequency === 'weekly'}
        onPress={() => setFrequency('weekly')}
      />
    </Screen>
  );
}
