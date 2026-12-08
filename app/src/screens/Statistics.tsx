import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type Period = 'Today' | 'Weekly' | 'Overall';
const CHALLENGES = [
  { icon: '🧘🏻', title: 'Morning meditation', cadence: 'Every day', color: '#E8B4D3', days: [1, 1, 1, 0, 0, 0, 0] },
  { icon: '💧', title: 'Drink 10 glasses of water', cadence: 'Every day', color: '#AFCBE7', days: [1, 0, 1, 0, 0, 0, 0] },
  { icon: '💊', title: 'Take your medications', cadence: '5 days per week', color: '#C8DB8A', days: [1, 1, 1, 1, 0, 0, 0] },
  { icon: '🌙', title: 'Sleep at least 8 hours', cadence: 'Every day', color: '#F1D27B', days: [1, 1, 0, 0, 0, 0, 0] },
];

export function Statistics({ onBack }: { onBack?: () => void }) {
  const [period, setPeriod] = useState<Period>('Today');
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.header}><Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable><Text style={styles.title}>Statistics</Text><View style={{ width: 32 }} /></View>
    <View style={styles.tabs}>{(['Today', 'Weekly', 'Overall'] as Period[]).map(item => <Pressable key={item} onPress={() => setPeriod(item)} style={[styles.tab, period === item && styles.tabActive]}><Text style={[styles.tabText, period === item && styles.tabTextActive]}>{item}</Text></Pressable>)}</View>
    {period === 'Today' ? <Today /> : period === 'Weekly' ? <Weekly /> : <Overall />}
  </ScrollView></View>;
}

function Today() {
  return <>
    <View style={styles.scoreWrap}><View style={styles.ring}><View style={styles.ringInner}><Text style={styles.score}>6.4</Text><Text style={styles.scoreLabel}>Your challenge entries{ '\n' }completed today</Text></View></View><Text style={styles.edit}>✎</Text></View>
    <View style={styles.actionRow}><Pressable style={styles.primary}><Text style={styles.primaryText}>＋ Add entry</Text></Pressable><Text style={styles.actionIcon}>▧</Text><Text style={styles.actionIcon}>➤</Text></View>
    <View style={styles.message}><Text style={styles.messageText}>Your completion score dropped <Text style={styles.messageAccent}>12%</Text> compared to yesterday.</Text><Pressable style={styles.discuss}><Text style={styles.discussText}>Let’s discuss</Text></Pressable></View>
    <Text style={styles.section}>Summary</Text><View style={styles.bars}>{[32, 54, 74, 92, 48].map((height, i) => <View key={i} style={styles.barTrack}><View style={[styles.barFill, { height: `${height}%`, backgroundColor: ['#D7D1F2','#C9DE8D','#F1D27B','#E8B4D3','#AFCBE7'][i] }]} /></View>)}</View>
  </>;
}

function Weekly() {
  return <><Text style={styles.weekIntro}>Your challenge entries this week</Text>{CHALLENGES.map(challenge => <View key={challenge.title} style={styles.challengeRow}><View style={styles.challengeHead}><Text style={styles.challengeName}>{challenge.icon}  {challenge.title}</Text><Text style={styles.cadence}>{challenge.cadence}</Text></View><View style={styles.days}>{challenge.days.map((done, i) => <View key={i} style={styles.day}><Text style={styles.dayLabel}>{['M','T','W','T','F','S','S'][i]}</Text><View style={[styles.dayDot, done ? { backgroundColor: challenge.color } : styles.dayEmpty]}><Text style={done ? styles.check : styles.emptyMark}>{done ? '✓' : ''}</Text></View></View>)}</View></View>)}</>;
}

function Overall() {
  return <><View style={styles.overallGrid}>{[['53', 'Current streak'], ['92%', 'Success rate'], ['86', 'Best streak day'], ['758', 'Completed entries']].map(([value, label]) => <View style={styles.metric} key={label}><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricLabel}>{label}</Text></View>)}</View><Text style={styles.section}>Proof history</Text>{CHALLENGES.slice(0, 3).map((challenge, index) => <View key={challenge.title} style={styles.history}><Text style={styles.challengeName}>{challenge.icon}  {challenge.title}</Text><View style={styles.historyGrid}>{Array.from({ length: 28 }).map((_, i) => <View key={i} style={[styles.historyDot, { backgroundColor: i < 16 - index * 3 ? challenge.color : '#F0F0F0' }]} />)}</View></View>)}</>;
}

const styles = StyleSheet.create({ screen:{flex:1,backgroundColor:'#F6F6F4'},content:{padding:24,paddingTop:42,paddingBottom:130},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},back:{width:32},backText:{fontSize:34,color:'#191A20',lineHeight:34},title:{fontSize:22,fontWeight:'800',color:'#191A20'},tabs:{height:52,borderRadius:17,backgroundColor:'#ECECEA',padding:4,flexDirection:'row',marginTop:24},tab:{flex:1,borderRadius:13,alignItems:'center',justifyContent:'center'},tabActive:{backgroundColor:'#191A20'},tabText:{fontSize:15,color:'#717278',fontWeight:'600'},tabTextActive:{color:'#FFF'},scoreWrap:{alignItems:'center',justifyContent:'center',marginTop:28},ring:{width:245,height:245,borderRadius:123,backgroundColor:'#E6DDF7',alignItems:'center',justifyContent:'center',borderWidth:22,borderColor:'#F1D4E5'},ringInner:{width:190,height:190,borderRadius:95,backgroundColor:'#F6F6F4',alignItems:'center',justifyContent:'center'},score:{fontSize:58,fontWeight:'400',color:'#191A20',letterSpacing:-3},scoreLabel:{fontSize:13,fontWeight:'700',textAlign:'center',color:'#191A20',lineHeight:18},edit:{position:'absolute',right:28,top:10,fontSize:30,color:'#191A20'},actionRow:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:20,marginTop:22},primary:{backgroundColor:'#191A20',height:48,borderRadius:24,paddingHorizontal:24,justifyContent:'center'},primaryText:{color:'#FFF',fontWeight:'800',fontSize:15},actionIcon:{fontSize:23,color:'#191A20'},message:{backgroundColor:'#F6DCEB',borderRadius:20,padding:18,marginTop:30},messageText:{fontSize:15,fontWeight:'700',color:'#191A20',lineHeight:21},messageAccent:{color:'#C75279'},discuss:{alignSelf:'flex-start',backgroundColor:'#191A20',borderRadius:22,paddingHorizontal:18,paddingVertical:10,marginTop:13},discussText:{color:'#FFF',fontSize:13,fontWeight:'800'},section:{fontSize:24,fontWeight:'800',color:'#191A20',marginTop:26,marginBottom:12},bars:{height:170,flexDirection:'row',gap:12,alignItems:'flex-end'},barTrack:{flex:1,height:'100%',backgroundColor:'#F0F0EF',borderRadius:10,justifyContent:'flex-end',overflow:'hidden'},barFill:{width:'100%',borderRadius:10},weekIntro:{fontSize:15,color:'#8D8E93',marginTop:22,marginBottom:12},challengeRow:{backgroundColor:'#FFF',borderRadius:18,padding:15,marginBottom:12},challengeHead:{flexDirection:'row',justifyContent:'space-between',gap:8},challengeName:{fontSize:14,fontWeight:'700',color:'#191A20',flex:1},cadence:{fontSize:12,color:'#8D8E93'},days:{flexDirection:'row',justifyContent:'space-between',marginTop:14},day:{alignItems:'center',gap:5},dayLabel:{fontSize:11,color:'#A0A0A2'},dayDot:{width:27,height:27,borderRadius:14,alignItems:'center',justifyContent:'center'},dayEmpty:{backgroundColor:'#F0F0F0'},check:{fontSize:14,color:'#FFF',fontWeight:'800'},emptyMark:{fontSize:12,color:'#C4C4C4'},overallGrid:{flexDirection:'row',flexWrap:'wrap',gap:12,marginTop:24},metric:{width:'47%',backgroundColor:'#FFF',borderRadius:18,padding:16},metricValue:{fontSize:27,fontWeight:'800',color:'#191A20'},metricLabel:{fontSize:12,color:'#8D8E93',marginTop:5},history:{backgroundColor:'#FFF',borderRadius:18,padding:15,marginBottom:12},historyGrid:{flexDirection:'row',flexWrap:'wrap',gap:5,marginTop:13},historyDot:{width:14,height:14,borderRadius:4}});
