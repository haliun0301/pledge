import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button, Card } from '../components/ui';
import { colors, space, type } from '../theme/tokens';
import { Challenge } from './ChallengeDetail';

export function AddChallenge({ challenge, onContinue, onBack }: { challenge: Challenge; onContinue: (action: string) => void; onBack: () => void }) {
  const [action, setAction] = useState(`Make progress on ${challenge.title.toLowerCase()}`);
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹  Back</Text></Pressable>
    <Text style={styles.eyebrow}>NEW CHALLENGE</Text>
    <Text style={styles.title}>Add a challenge</Text>
    <Text style={styles.subtitle}>Turn this folder into one clear action you can repeat every day.</Text>
    <Card style={{ gap: space.md, marginTop: 28 }}><Text style={styles.folderLabel}>FROM THIS FOLDER</Text><Text style={styles.folderTitle}>{challenge.flag}  {challenge.title}</Text></Card>
    <View style={styles.field}><Text style={styles.label}>What will you do?</Text><TextInput value={action} onChangeText={setAction} multiline style={styles.input} placeholderTextColor={colors.textMuted} /></View>
    <Text style={styles.label}>RHYTHM</Text><View style={styles.frequency}><Text style={styles.frequencyTitle}>Every day</Text><Text style={styles.frequencyBody}>Keep your streak moving with one small proof each day.</Text></View>
    <View style={{ marginTop: 28 }}><Button label="Continue to pledge" onPress={() => onContinue(action.trim())} disabled={!action.trim()} /></View>
  </ScrollView></View>;
}

const styles = StyleSheet.create({ screen:{flex:1,backgroundColor:colors.bg},content:{padding:24,paddingTop:48,paddingBottom:48},back:{minHeight:44,justifyContent:'center',alignSelf:'flex-start',marginBottom:20},backText:{color:colors.accent,fontSize:16,fontWeight:'700'},eyebrow:{color:colors.textMuted,fontSize:11,fontWeight:'800',letterSpacing:1.8},title:{color:colors.text,fontSize:38,fontWeight:'800',letterSpacing:-1.5,marginTop:8},subtitle:{color:colors.textMuted,fontSize:16,lineHeight:22,marginTop:12},folderLabel:{color:colors.textMuted,fontSize:11,fontWeight:'800',letterSpacing:1.5},folderTitle:{color:colors.text,fontSize:22,fontWeight:'800'},field:{gap:8,marginTop:28},label:{color:colors.textMuted,fontSize:12,fontWeight:'800',letterSpacing:1.2},input:{minHeight:90,borderRadius:18,borderWidth:1,borderColor:colors.border,backgroundColor:colors.surfaceRaised,padding:16,color:colors.text,fontSize:17,lineHeight:23,textAlignVertical:'top'},frequency:{borderWidth:1,borderColor:colors.accent,borderRadius:18,backgroundColor:colors.surfaceRaised,padding:18,marginTop:10},frequencyTitle:{color:colors.text,fontSize:18,fontWeight:'800'},frequencyBody:{color:colors.textMuted,fontSize:14,lineHeight:20,marginTop:5}}
);
