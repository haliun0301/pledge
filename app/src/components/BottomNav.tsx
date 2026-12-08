import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { HomeTab } from '../screens/Home';

export function BottomNav({ activeTab, onNavigate, onAdd }: { activeTab: HomeTab; onNavigate: (tab: HomeTab) => void; onAdd: () => void }) {
  return <View style={styles.shell} accessibilityRole="tablist">
    <View style={styles.pill}>
      <Item label="Challenges" icon="≡" active={activeTab === 'libraries'} onPress={() => onNavigate('libraries')} />
      <Item label="Vision board" icon="♧" active={activeTab === 'vision'} onPress={() => onNavigate('vision')} />
      <Item label="Profile" icon="◎" active={activeTab === 'me'} onPress={() => onNavigate('me')} />
    </View>
    {activeTab === 'libraries' || activeTab === 'vision' ? <Pressable accessibilityRole="button" accessibilityLabel="Add challenge" onPress={onAdd} style={styles.add}><Text style={styles.addText}>＋</Text></Pressable> : null}
  </View>;
}
function Item({ label, icon, active, onPress }: { label: string; icon: string; active: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected: active }} onPress={onPress} style={[styles.item, active && styles.active]}><Text style={[styles.icon, active && styles.activeText]}>{icon}</Text></Pressable>;
}
const styles = StyleSheet.create({ shell:{position:'absolute',left:24,right:24,bottom:22,height:74,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},pill:{height:70,width:174,paddingHorizontal:8,borderRadius:38,backgroundColor:'rgba(255,255,255,.96)',borderWidth:1,borderColor:'#FFF',flexDirection:'row',alignItems:'center',justifyContent:'space-around',shadowColor:'#000',shadowOpacity:.12,shadowRadius:18,shadowOffset:{width:0,height:8},elevation:6},item:{height:54,width:48,borderRadius:28,alignItems:'center',justifyContent:'center'},active:{backgroundColor:'#F3F3F3'},icon:{fontSize:30,color:'#73747A',fontWeight:'300',lineHeight:32},activeText:{color:'#15161B'},add:{width:70,height:70,borderRadius:35,backgroundColor:'#000',alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOpacity:.22,shadowRadius:12,shadowOffset:{width:0,height:6},elevation:7},addText:{fontSize:34,color:'#FFF',fontWeight:'300',marginTop:-3}});
