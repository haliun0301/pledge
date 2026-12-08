import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { shadow } from '../theme/tokens';
import { Challenge } from './ChallengeDetail';

type Library = Challenge;

const LIBRARIES: Library[] = [
  { title: 'Muscle Training', count: 20, flag: '💪', sticker: '🔥', photos: [require('../../assets/Exercise/image.png'), require('../../assets/Exercise/image copy.png'), require('../../assets/Exercise/image copy 2.png')], avatars: ['🙂', '👩🏻', '🧑🏾'], tint: '#F8E8D0' },
  { title: 'Learning to sketch', count: 18, flag: '✏️', sticker: '🎨', photos: [require('../../assets/Sketch/image.png'), require('../../assets/Sketch/image copy.png'), require('../../assets/Sketch/image copy 2.png')], avatars: ['🙂', '🧑🏿'], tint: '#DDEEF0' },
  { title: 'Preparing for HSK', count: 19, flag: '📚', sticker: '🀄', photos: [require('../../assets/Chinese/image.png'), require('../../assets/Chinese/image copy.png'), require('../../assets/Chinese/image copy 2.png')], avatars: ['🙂', '👩🏽', '🧔🏻'], tint: '#F5E3C8' },
];

function LibraryCard({ library, index, onPledge, onOpen, pledgeAmount }: { library: Library; index: number; onPledge: () => void; onOpen: () => void; pledgeAmount?: string }) {
  return (
    <Pressable onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Open ${library.title}`} style={({ pressed }) => [styles.library, pressed && styles.libraryPressed]}>
      <View style={[styles.folder, { backgroundColor: library.tint }]}>
        <View style={styles.photoRow}>
          {library.photos.map((photo, photoIndex) => <View key={`${photo}-${photoIndex}`} style={[styles.photo, { transform: [{ rotate: `${photoIndex === 1 ? 4 : photoIndex === 2 ? -7 : -2}deg` }, { translateY: photoIndex * 3 }] }]}>{typeof photo === 'string' ? <View style={[StyleSheet.absoluteFill, { backgroundColor: photo }]}><Text style={styles.photoGlyph}>{['◒', '✦', '◉'][photoIndex]}</Text></View> : <Image source={photo} resizeMode="cover" style={{ width: '100%', height: '100%' }} />}</View>)}
        </View>
        <View style={styles.folderFace}>
          <View style={styles.avatars}>{library.avatars.map((avatar, i) => <View key={`${avatar}-${i}`} style={[styles.avatar, { marginLeft: i ? -8 : 0, backgroundColor: ['#FFD3DA', '#D9D0F4', '#BFE6D5'][i] }]}><Text>{avatar}</Text></View>)}</View>
        </View>
        {pledgeAmount ? <View style={styles.pledgeBadge}><Text style={styles.pledgeBadgeText}>Pledged {pledgeAmount}</Text></View> : null}
        <Pressable accessibilityRole="button" accessibilityLabel={`Pledge ${library.title}`} onPress={onPledge} style={styles.folderAdd}><Text style={styles.folderAddText}>$</Text></Pressable>
      </View>
      <Text style={styles.libraryTitle}>{library.title}</Text>
      <Text style={styles.libraryCount}>Jan 2, 2026  •  {library.count} Memories</Text>
    </Pressable>
  );
}

export type HomeTab = 'vision' | 'libraries' | 'statistics' | 'me';

export function Home({ onPledge, onOpen, pledges }: { onPledge: (library: Library) => void; onOpen: (challenge: Challenge) => void; pledges: Record<string, number> }) {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: width >= 700 ? 150 : 126 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}><View style={styles.userAvatar}><Text style={styles.userEmoji}>👩🏻</Text></View><View style={styles.tools}><Pressable style={styles.tool}><Text style={styles.toolText}>⌕</Text></Pressable></View></View>
        <View style={styles.header}><View><Text style={styles.eyebrow}>YOUR COLLECTION</Text><Text style={styles.heading}>Challenges</Text></View></View>
        <View style={[styles.grid, { columnGap: width >= 700 ? 28 : 12, rowGap: width >= 700 ? 28 : 30 }]}>
          {LIBRARIES.map((library, index) => <LibraryCard key={library.title} library={library} index={index} onPledge={() => onPledge(library)} onOpen={() => onOpen(library)} pledgeAmount={pledges[library.title] ? `$${pledges[library.title] / 100}` : undefined} />)}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F6F6F4' },
  content: { paddingHorizontal: 24, paddingTop: 48 },
  topbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  userAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E8E8E8', alignItems: 'center', justifyContent: 'center' },
  userEmoji: { fontSize: 26 },
  tools: { flexDirection: 'row', gap: 12 },
  tool: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  toolText: { fontSize: 30, color: '#14151A', lineHeight: 32 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  eyebrow: { color: '#A0A0A2', fontSize: 11, fontWeight: '700', letterSpacing: 1.8 },
  heading: { color: '#171820', fontSize: 38, fontWeight: '800', letterSpacing: -1.5, marginTop: 7 },
  intro: { color: '#929296', fontSize: 15, lineHeight: 22, maxWidth: 350, marginTop: 12, marginBottom: 28 },
  addButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#191C28', alignItems: 'center', justifyContent: 'center', ...shadow.soft },
  addText: { color: '#FFF', fontSize: 28, fontWeight: '300', marginTop: -3 },
  grid: { gap: 32 },
  library: { width: '100%', alignItems: 'center' },
  libraryPressed: { opacity: 0.78, transform: [{ scale: 0.98 }] },
  libraryTitle: { color: '#191A20', fontSize: 25, fontWeight: '800', textAlign: 'center', letterSpacing: -0.7, marginTop: 12 },
  libraryCount: { color: '#8D8E93', fontSize: 15, marginTop: 5, marginBottom: 16 },
  folder: { width: '100%', aspectRatio: 1.65, borderRadius: 28, justifyContent: 'flex-end', overflow: 'hidden', ...shadow.soft },
  photoRow: { position: 'absolute', top: 12, left: 14, right: 14, height: '75%', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' },
  photo: { width: '34%', height: '100%', borderRadius: 28, borderWidth: 3, borderColor: '#FFF', alignItems: 'center', justifyContent: 'center', marginHorizontal: -8, overflow: 'hidden' },
  photoGlyph: { color: 'rgba(255,255,255,.7)', fontSize: 24 },
  folderFace: { height: '52%', backgroundColor: 'rgba(255,255,255,.55)', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 18, ...shadow.soft },
  avatars: { flexDirection: 'row', position: 'absolute', bottom: 14, left: 18 },
  avatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  folderAdd: { position: 'absolute', right: 18, bottom: 18, width: 52, height: 52, borderRadius: 26, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  folderAddText: { color: '#111217', fontSize: 23, fontWeight: '800', marginTop: -1 },
  pledgeBadge: { position: 'absolute', top: 16, left: 16, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: '#79A98A', ...shadow.soft },
  pledgeBadgeText: { color: '#FFF', fontSize: 13, fontWeight: '800' },
});
