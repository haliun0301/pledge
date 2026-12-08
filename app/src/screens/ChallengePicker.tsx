import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Challenge } from './ChallengeDetail';

const RECOMMENDED: Challenge[] = [
  { title: 'Muscle Training', count: 20, flag: '💪', sticker: '🔥', photos: [require('../../assets/Exercise/image.png')], avatars: ['🙂'], tint: '#F8E8D0' },
  { title: 'Learning to sketch', count: 18, flag: '✏️', sticker: '🎨', photos: [require('../../assets/Sketch/image.png')], avatars: ['🙂'], tint: '#DDEEF0' },
  { title: 'Preparing for HSK', count: 19, flag: '📚', sticker: '🀄', photos: [require('../../assets/Chinese/image.png')], avatars: ['🙂'], tint: '#F5E3C8' },
];

export function ChallengePicker({ onSelect, onBack }: { onSelect: (challenge: Challenge) => void; onBack: () => void }) {
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content}>
    <Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹  Back</Text></Pressable>
    <Text style={styles.eyebrow}>FROM YOUR VISION STACK</Text>
    <Text style={styles.title}>Choose your next challenge.</Text>
    <Text style={styles.subtitle}>Pick one recommended challenge to bring into your library.</Text>
    <View style={styles.list}>{RECOMMENDED.map(challenge => <Pressable key={challenge.title} onPress={() => onSelect(challenge)} style={[styles.card, { backgroundColor: challenge.tint }]}>
      <Text style={styles.flag}>{challenge.flag}</Text><View style={styles.copy}><Text style={styles.cardTitle}>{challenge.title}</Text><Text style={styles.cardBody}>Recommended from your vision stack</Text></View><Text style={styles.arrow}>›</Text>
    </Pressable>)}</View>
  </ScrollView></View>;
}

const styles = StyleSheet.create({ screen:{flex:1,backgroundColor:'#F6F6F4'},content:{padding:24,paddingTop:48,paddingBottom:48},back:{minHeight:44,justifyContent:'center',alignSelf:'flex-start',marginBottom:20},backText:{fontSize:16,fontWeight:'700',color:'#191C28'},eyebrow:{fontSize:11,fontWeight:'800',letterSpacing:1.8,color:'#929296'},title:{fontSize:36,fontWeight:'800',letterSpacing:-1.3,color:'#191A20',marginTop:8},subtitle:{fontSize:16,lineHeight:22,color:'#77787D',marginTop:12},list:{gap:12,marginTop:30},card:{minHeight:92,borderRadius:18,padding:18,flexDirection:'row',alignItems:'center',gap:14},flag:{fontSize:30},copy:{flex:1},cardTitle:{fontSize:18,fontWeight:'800',color:'#191A20'},cardBody:{fontSize:13,color:'#77787D',marginTop:4},arrow:{fontSize:32,color:'#191A20'}});
