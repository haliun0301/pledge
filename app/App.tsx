import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PhoneFrame } from './src/components/PhoneFrame';
import { Circle, Goal, Pledge } from './src/data/mock';
import { CheckIn } from './src/screens/CheckIn';
import { CreateGoal } from './src/screens/CreateGoal';
import { InviteCircle } from './src/screens/InviteCircle';
import { SetPledge } from './src/screens/SetPledge';

// Simple linear flow for v1 prototyping. Swap for a router once navigation grows.
export default function App() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [pledge, setPledge] = useState<Pledge | null>(null);
  const [circle, setCircle] = useState<Circle | null>(null);

  const restart = () => {
    setGoal(null);
    setPledge(null);
    setCircle(null);
  };

  let screen: React.ReactNode;
  if (!goal) screen = <CreateGoal onDone={setGoal} />;
  else if (!pledge) screen = <SetPledge goal={goal} onDone={setPledge} />;
  else if (!circle) screen = <InviteCircle goal={goal} onDone={setCircle} />;
  else screen = <CheckIn goal={goal} circle={circle} onRestart={restart} />;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <PhoneFrame>{screen}</PhoneFrame>
    </SafeAreaProvider>
  );
}
