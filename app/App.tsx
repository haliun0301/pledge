import React, { useState } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PhoneFrame } from './src/components/PhoneFrame';
import { PersonalVision } from './src/screens/PersonalVision';
import { SetPledge } from './src/screens/SetPledge';
import { Home, HomeTab } from './src/screens/Home';
import { VisionBoard } from './src/screens/VisionBoard';
import { Profile } from './src/screens/Profile';
import { BottomNav } from './src/components/BottomNav';
import { ChallengeDetail, Challenge } from './src/screens/ChallengeDetail';
import { Statistics } from './src/screens/Statistics';
import { Goal, Pledge } from './src/data/mock';
import { PledgeConfirmed } from './src/screens/PledgeConfirmed';
import { AddChallenge } from './src/screens/AddChallenge';
import { ChallengePicker } from './src/screens/ChallengePicker';
import { InviteCircle } from './src/screens/InviteCircle';

// Simple linear flow for v1 prototyping. Swap for a router once navigation grows.
export default function App() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [pledge, setPledge] = useState<Pledge | null>(null);
  const [pledges, setPledges] = useState<Record<string, Pledge>>({});
  const [showHome, setShowHome] = useState(false);
  const [activeTab, setActiveTab] = useState<HomeTab>('libraries');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showStatistics, setShowStatistics] = useState(false);
  const [pledgedChallengeTitle, setPledgedChallengeTitle] = useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [addingChallenge, setAddingChallenge] = useState<Challenge | null>(null);
  const [choosingChallenge, setChoosingChallenge] = useState(false);
  const [showInvite, setShowInvite] = useState(false);

  const restart = () => {
    setGoal(null);
    setPledge(null);
    setPledge(null);
    setActiveTab('libraries');
    setSelectedChallenge(null);
    setShowStatistics(false);
    setPledgedChallengeTitle(null);
    setConfirmationMessage(null);
    setShowConfirmation(false);
  };

  const openCreateFlow = (challenge?: Challenge) => {
    if (challenge) {
      setAddingChallenge(challenge);
      setShowHome(false);
      return;
    }
    setPledge(null);
    setConfirmationMessage(null);
    setShowConfirmation(false);
    setShowHome(false);
  };

  const openPledgeFlow = (challenge: Challenge) => {
    setPledgedChallengeTitle(challenge.title);
    setGoal({ id: `goal-${challenge.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, title: challenge.title, minimumAction: `Make progress on ${challenge.title.toLowerCase()}`, frequency: 'daily', endDate: new Date(Date.now() + 90 * 86400000).toISOString() });
    setPledge(null);
    setAddingChallenge(null);
    setShowHome(false);
  };

  const startNewChallenge = () => {
    setChoosingChallenge(true);
    setShowHome(false);
  };

  const content = activeTab === 'vision'
    ? <VisionBoard onCreate={() => setShowHome(false)} onBack={() => setActiveTab('libraries')} />
    : activeTab === 'statistics'
      ? <Statistics onBack={() => setActiveTab('me')} />
      : activeTab === 'me'
        ? showStatistics ? <Statistics onBack={() => setShowStatistics(false)} /> : <Profile onBack={() => setActiveTab('libraries')} onStatistics={() => setShowStatistics(true)} />
        : selectedChallenge
          ? <ChallengeDetail challenge={selectedChallenge} onBack={() => setSelectedChallenge(null)} />
          : <Home onPledge={openPledgeFlow} onOpen={setSelectedChallenge} pledges={Object.fromEntries(Object.entries(pledges).map(([title, value]) => [title, value.amountCents]))} />;

  if (showHome) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <PhoneFrame><View style={{ flex: 1 }}>{content}<BottomNav activeTab={activeTab} onNavigate={setActiveTab} onAdd={startNewChallenge} /></View></PhoneFrame>
      </SafeAreaProvider>
    );
  }

  if (showConfirmation && pledgedChallengeTitle && pledge) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <PhoneFrame><PledgeConfirmed amount={`$${pledge.amountCents / 100}`} challengeTitle={pledgedChallengeTitle} onContinue={() => { setShowConfirmation(false); setShowHome(true); }} /></PhoneFrame>
      </SafeAreaProvider>
    );
  }

  if (addingChallenge) {
    return <SafeAreaProvider><StatusBar style="light" /><PhoneFrame><AddChallenge challenge={addingChallenge} onBack={() => { setAddingChallenge(null); setShowHome(true); }} onContinue={(action) => { setPledgedChallengeTitle(addingChallenge.title); setGoal({ id: `goal-${addingChallenge.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, title: addingChallenge.title, minimumAction: action || `Make progress on ${addingChallenge.title.toLowerCase()}`, frequency: 'daily', endDate: new Date(Date.now() + 90 * 86400000).toISOString() }); setPledge(null); setAddingChallenge(null); setShowHome(false); }} /></PhoneFrame></SafeAreaProvider>;
  }

  if (choosingChallenge) {
    return <SafeAreaProvider><StatusBar style="light" /><PhoneFrame><ChallengePicker onBack={() => { setChoosingChallenge(false); setShowHome(true); }} onSelect={(challenge) => { setAddingChallenge(challenge); setChoosingChallenge(false); }} /></PhoneFrame></SafeAreaProvider>;
  }

  if (showInvite && goal) {
    return <SafeAreaProvider><StatusBar style="light" /><PhoneFrame><InviteCircle goal={goal} onBack={() => setShowInvite(false)} onDone={() => { setShowInvite(false); setShowConfirmation(true); }} /></PhoneFrame></SafeAreaProvider>;
  }

  let screen: React.ReactNode;
  if (!goal) screen = <PersonalVision onDone={(nextGoal) => { setGoal(nextGoal); setShowHome(true); }} />;
  else if (!pledge) screen = <SetPledge goal={goal} onDone={(nextPledge) => {
    setPledge(nextPledge);
    if (pledgedChallengeTitle) setPledges(previous => ({ ...previous, [pledgedChallengeTitle]: nextPledge }));
    setConfirmationMessage(null);
    setShowInvite(true);
  }} onBack={() => { setPledge(null); setShowHome(true); }} />;
  else screen = <View style={{ flex: 1 }}>{content}<BottomNav activeTab={activeTab} onNavigate={setActiveTab} onAdd={startNewChallenge} /></View>;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <PhoneFrame>{screen}</PhoneFrame>
    </SafeAreaProvider>
  );
}
