// @ts-nocheck
import React, { useRef, useState } from 'react';
import { Animated, Image, PanResponder, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

const PERSONAL_AVATAR = require('../../assets/image.png');

type Section = 'Overall' | 'Stack' | 'Today';
const MONTHS = ['Name the first direction','Build a morning ritual','Move your body','Learn one useful skill','Make something real','Create more space','Try a new experience','Strengthen your circle','Deepen your practice','Take a brave step','Notice your progress','Reflect and choose again'];
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKS = ['Start with a 10-minute version','Repeat the action twice','Share one proof of progress','Reflect and choose the next step'];

export function VisionBoard({ onCreate, onBack }: { onCreate: () => void; onBack: () => void }) {
  const [section, setSection] = useState<Section>('Overall');
  const { height } = useWindowDimensions();
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topbar}><View style={styles.userAvatar}><Image source={PERSONAL_AVATAR} resizeMode="cover" style={styles.userAvatarImage} /></View><Pressable style={styles.searchButton}><Text style={styles.searchText}>⌕</Text></Pressable></View>
    <Text style={styles.eyebrow}>YOUR VISION</Text><Text style={styles.pageTitle}>Vision</Text>
    <View style={styles.tabs}>{(['Overall','Stack','Today'] as Section[]).map(item => <Pressable key={item} onPress={() => setSection(item)} style={[styles.tab, section === item && styles.tabActive]}><Text style={[styles.tabText, section === item && styles.tabTextActive]}>{item}</Text></Pressable>)}</View>
    {section === 'Overall' ? <Overall onStack={() => setSection('Stack')} canvasHeight={Math.max(420, height - 250)} /> : section === 'Stack' ? <Stack /> : <Today />}
    <Pressable onPress={onCreate} style={styles.addButton}><Text style={styles.addText}>＋ Add challenge</Text></Pressable>
  </ScrollView></View>;
}

function DraggableStamp({ label, position }: { label: string; position: object }) {
  const offset = useRef(new Animated.ValueXY()).current;
  const pan = useRef(PanResponder.create({ onStartShouldSetPanResponder: () => true, onPanResponderMove: (_, gesture) => offset.setValue({ x: gesture.dx, y: gesture.dy }) })).current;
  const textWidth = Math.max(92, label.length * 7.4 + 24);
  return <Animated.View {...pan.panHandlers} style={[styles.stamp, { width: textWidth }, position, { transform: [{ translateX: offset.x }, { translateY: offset.y }, { rotate: '-6deg' }] }]}><Text numberOfLines={1} style={styles.stampLabel}>{label}</Text></Animated.View>;
}

function Overall({ onStack, canvasHeight }: { onStack: () => void; canvasHeight: number }) { return <>
  <View style={[styles.canvas, { height: canvasHeight }]}>
    <DraggableStamp label="See the world" position={styles.stampOne} />
    <DraggableStamp label="Feel stronger" position={styles.stampTwo} />
    <DraggableStamp label="Keep learning" position={styles.stampThree} />
    <DraggableStamp label="Make space" position={styles.stampFour} />
    <View style={styles.canvasAvatar}>
      <Image source={PERSONAL_AVATAR} resizeMode="contain" style={styles.canvasAvatarImage} />
    </View>
  </View>
  </>; }

function Stack() { const [selected, setSelected] = useState({ month: 0, type: 'month' as 'month' | 'week' }); const month = MONTH_NAMES[selected.month]; return <><Text style={styles.introTitle}>Your year, in the right order.</Text><Text style={styles.introBody}>Recommended challenges, organized from yearly vision into monthly focus and weekly action.</Text><View style={styles.roadmap}><View style={styles.roadmapHeader}><Text style={styles.roadmapKicker}>THE STACK</Text><Text style={styles.roadmapTitle}>12 months of momentum</Text><Text style={styles.roadmapMeta}>Tap a month or week to explore</Text></View><View style={styles.roadmapBody}><View style={styles.yearRail}><Text style={styles.yearText}>YEAR</Text><Text style={styles.yearSub}>12 months</Text></View><View style={styles.months}>{MONTHS.map((challenge, index) => <View key={challenge} style={styles.monthRow}><Pressable onPress={() => setSelected({ month: index, type: 'month' })} style={[styles.monthMarker, selected.month === index && selected.type === 'month' && styles.active]}><Text style={styles.monthNumber}>{String(index + 1).padStart(2, '0')}</Text><Text style={styles.monthLabel}>{MONTH_NAMES[index].slice(0, 3).toUpperCase()}</Text></Pressable>{selected.month === index && selected.type === 'week' ? <><View style={styles.weeks}>{[1,2,3,4].map(week => <Pressable key={week} onPress={() => setSelected({ month: index, type: 'week' })} style={[styles.week, styles.activeWeek]}><Text style={styles.weekText}>W{week}</Text></Pressable>)}</View><View style={styles.weekChallenges}>{WEEKS.map((item, week) => <Pressable key={item} style={styles.weekChallenge}><Text style={styles.weekChallengeText}>{item}</Text></Pressable>)}</View></> : <><Pressable onPress={() => setSelected({ month: index, type: 'month' })} style={[styles.recommendation, selected.month === index && styles.recommendationActive]}><Text style={styles.recommendationTitle}>{challenge}</Text><Text style={styles.recommendationBody}>A small challenge toward your dream.</Text></Pressable><View style={styles.weeks}>{[1,2,3,4].map(week => <Pressable key={week} onPress={() => setSelected({ month: index, type: 'week' })} style={styles.week}><Text style={styles.weekText}>W{week}</Text></Pressable>)}</View></>}</View>)}</View></View></View><Text style={styles.section}>{selected.type === 'month' ? `${month} challenges` : `${month} weekly challenges`}</Text>{(selected.type === 'month' ? [MONTHS[selected.month], 'Keep the habit visible', 'Review your progress at month end'] : WEEKS).map((item, index) => <View key={`${item}-${index}`} style={styles.challengeItem}><View style={styles.challengeDot}><Text style={styles.challengeDotText}>{index + 1}</Text></View><View><Text style={styles.challengeTitle}>{item}</Text><Text style={styles.muted}>{selected.type === 'month' ? 'Monthly challenge recommendation' : `Week ${index + 1} action`}</Text></View></View>)}</>; }

const dailyHabits = [
  ['🌙', '#D9D4F5', 'Wind down early'],
  ['💊', '#CFE09A', 'Take medications'],
  ['💗', '#EFB3D2', 'Connect with someone'],
  ['🥑', '#F1D27B', 'Eat with intention'],
  ['💧', '#B9D2EA', 'Drink enough water'],
  ['🧘🏻', '#EFB3D2', 'Pause and breathe'],
  ['💻', '#B9C9E6', 'Do focused work'],
];

function Today() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <View style={{ width: '100%', maxWidth: 420, aspectRatio: 1, alignSelf: 'center', marginTop: 24 }}>
      {dailyHabits.map(([icon, color, label], index) => {
        const rotation = index * 360 / dailyHabits.length;
        const angle = (rotation - 90) * Math.PI / 180;
        return (
          <Pressable key={label} accessibilityRole="button" accessibilityLabel={label}
            accessibilityState={{ selected: selected === index }} onPress={() => setSelected(index)}
            style={{
              position: 'absolute', width: '32%', height: '15%', borderRadius: 100,
              left: `${34 + 39 * Math.cos(angle)}%`, top: `${42.5 + 39 * Math.sin(angle)}%`,
              backgroundColor: color, alignItems: 'center', justifyContent: 'center',
              transform: [{ rotate: `${rotation}deg` }],
            }}>
            <Text style={{ fontSize: 24, transform: [{ rotate: `${-rotation}deg` }] }}>{icon}</Text>
          </Pressable>
        );
      })}
      <View pointerEvents="none" style={{ position: 'absolute', inset: '26%', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 44, color: '#191A20' }}>6.4</Text>
        <Text style={{ fontSize: 13, textAlign: 'center', color: '#55565B' }}>
          {selected === null ? 'Daily challenge score' : dailyHabits[selected][2]}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:'#F6F6F4'},content:{padding:24,paddingTop:48,paddingBottom:130},topbar:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:28},userAvatar:{width:48,height:48,borderRadius:24,backgroundColor:'#E8E8E8',alignItems:'center',justifyContent:'center',overflow:'hidden'},userAvatarImage:{width:'100%',height:'100%'},userEmoji:{fontSize:26},searchButton:{width:50,height:50,borderRadius:25,backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},searchText:{fontSize:30,color:'#14151A'},eyebrow:{fontSize:11,fontWeight:'800',letterSpacing:1.8,color:'#A0A0A2'},pageTitle:{fontSize:38,fontWeight:'800',color:'#171820',marginTop:7},tabs:{height:52,borderRadius:17,backgroundColor:'#ECECEA',padding:4,flexDirection:'row',marginTop:28},tab:{flex:1,borderRadius:13,alignItems:'center',justifyContent:'center'},tabActive:{backgroundColor:'#191A20'},tabText:{fontSize:15,color:'#717278',fontWeight:'600'},tabTextActive:{color:'#FFF'},card:{backgroundColor:'#FFF',borderRadius:24,padding:22,marginTop:24},visionTitle:{fontSize:30,fontWeight:'800',color:'#191A20',marginTop:10},canvas:{marginTop:14,overflow:'hidden',position:'relative'},canvasAvatar:{position:'absolute',left:'50%',top:0,width:230,height:480,marginLeft:-115,alignItems:'center',justifyContent:'center',zIndex:0},canvasAvatarImage:{width:'100%',height:'100%'},avatarEmoji:{fontSize:42},canvasHint:{position:'absolute',bottom:12,left:0,right:0,textAlign:'center',fontSize:11,color:'#A8AAB2'},stamp:{position:'absolute',height:44,borderRadius:8,backgroundColor:'rgba(255,255,255,0.72)',paddingHorizontal:12,justifyContent:'center',zIndex:2},stampEmoji:{fontSize:24},stampLabel:{fontSize:11,fontWeight:'800',color:'#25262B'},stampMark:{position:'absolute',right:7,bottom:5,fontSize:13,color:'#7E8189'},stampOne:{left:8,top:105},stampTwo:{right:8,top:175},stampThree:{left:8,top:290},stampFour:{right:8,top:360},track:{height:10,borderRadius:8,backgroundColor:'#ECECEA',overflow:'hidden',marginTop:20},fill:{height:'100%',backgroundColor:'#D7A7C6'},progressMeta:{flexDirection:'row',justifyContent:'space-between',marginTop:8},muted:{fontSize:12,color:'#929296'},section:{fontSize:24,fontWeight:'800',color:'#191A20',marginTop:28,marginBottom:12},achievementRow:{flexDirection:'row',gap:12},achievement:{flex:1,backgroundColor:'#FFF',borderRadius:20,padding:18},value:{fontSize:31,fontWeight:'800'},nextCard:{backgroundColor:'#191A20',borderRadius:22,padding:18,marginTop:16,flexDirection:'row',justifyContent:'space-between'},nextText:{color:'#FFF',fontSize:16,fontWeight:'800'},arrow:{color:'#FFF',fontSize:28},introTitle:{fontSize:25,fontWeight:'800',marginTop:24,color:'#191A20'},introBody:{fontSize:15,lineHeight:21,color:'#77787D',marginTop:8,marginBottom:18},roadmap:{backgroundColor:'#FFF',borderRadius:24,padding:14,marginTop:12},roadmapHeader:{backgroundColor:'#191A20',borderRadius:16,padding:16,marginBottom:14},roadmapKicker:{fontSize:10,fontWeight:'800',letterSpacing:1.4,color:'#A9AAB0'},roadmapTitle:{fontSize:20,fontWeight:'800',color:'#FFF',marginTop:6},roadmapMeta:{fontSize:12,color:'#A9AAB0',marginTop:4},roadmapBody:{flexDirection:'row',gap:10},yearRail:{width:36,borderRadius:12,backgroundColor:'#252832',alignItems:'center',justifyContent:'center'},yearText:{fontSize:10,fontWeight:'800',color:'#FFF',transform:[{rotate:'-90deg'}]},yearSub:{fontSize:9,color:'#A9AAB0'},months:{flex:1},monthRow:{flexDirection:'row',gap:7,marginBottom:10},monthMarker:{width:40,borderRadius:10,backgroundColor:'#E3E3E1',alignItems:'center',justifyContent:'center',paddingVertical:8},active:{backgroundColor:'#FFD6A9'},monthNumber:{fontSize:13,fontWeight:'800'},monthLabel:{fontSize:8,fontWeight:'800',marginTop:4},recommendation:{flex:1,borderRadius:12,backgroundColor:'#FFF1DF',borderWidth:0,padding:10,justifyContent:'center'},recommendationActive:{backgroundColor:'#FFE0BA',borderWidth:0},recommendationEyebrow:{fontSize:8,fontWeight:'800',color:'#B56C28'},recommendationTitle:{fontSize:12,fontWeight:'800',color:'#5D3D24',marginTop:4},recommendationBody:{fontSize:10,color:'#855D3A',marginTop:3},weeks:{width:38,gap:4},week:{height:22,borderRadius:6,backgroundColor:'#E3E3E1',alignItems:'center',justifyContent:'center'},activeWeek:{backgroundColor:'#FFE0BA'},weekText:{fontSize:8,fontWeight:'800'},challengeItem:{backgroundColor:'#FFF',borderRadius:16,padding:14,marginBottom:8,flexDirection:'row',alignItems:'center',gap:12},challengeDot:{width:28,height:28,borderRadius:14,backgroundColor:'#FFE2C2',alignItems:'center',justifyContent:'center'},challengeDotText:{fontSize:12,fontWeight:'800',color:'#B56C28'},challengeTitle:{fontSize:15,fontWeight:'800',color:'#191A20'},todayCard:{backgroundColor:'#FFF',borderRadius:18,padding:16,marginBottom:10,flexDirection:'row',alignItems:'center',gap:12},checkCircle:{width:30,height:30,borderRadius:15,borderWidth:1,borderColor:'#D9D9D7',alignItems:'center',justifyContent:'center'},checked:{backgroundColor:'#79A98A',borderColor:'#79A98A'},check:{color:'#FFF'},addButton:{height:50,borderRadius:25,borderWidth:1,borderColor:'#E0E0DE',alignItems:'center',justifyContent:'center',marginTop:22},addText:{fontSize:15,fontWeight:'800',color:'#191A20'}
});
styles.weekChallenges = { flex: 1, gap: 4 };
styles.weekChallenge = { flex: 1, backgroundColor: '#FFE2C2', borderRadius: 6, justifyContent: 'center', paddingHorizontal: 12 };
styles.weekChallengeText = { fontSize: 10, fontWeight: '700', color: '#5D3D24' };
styles.recommendation = { ...StyleSheet.flatten(styles.recommendation), borderWidth: 0, borderColor: 'transparent' };
styles.recommendationActive = { ...StyleSheet.flatten(styles.recommendationActive), borderWidth: 0, borderColor: 'transparent' };
styles.introTitle = { display: 'none' };
styles.introBody = { display: 'none' };
styles.section = { display: 'none' };
styles.challengeItem = { display: 'none' };
