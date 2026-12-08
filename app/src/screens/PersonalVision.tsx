import React, { useRef, useState } from 'react';
import { PointerEvent as WheelPointerEvent, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, radius, space, type } from '../theme/tokens';
import { Goal } from '../data/mock';
import { addUserSector, createWheelSliceLayout, MAX_WHEEL_SECTORS, VisionSector } from '../domain/vision';
import Svg, { G, Path, Text as SvgText } from 'react-native-svg';

const DEFAULT_SECTORS: VisionSector[] = [
  { id: 'career', label: 'Career', source: 'ai', score: null },
  { id: 'creativity', label: 'Creativity', source: 'ai', score: null },
  { id: 'growth', label: 'Growth', source: 'ai', score: null },
  { id: 'freedom', label: 'Freedom', source: 'ai', score: null },
  { id: 'relationships', label: 'Relationships', source: 'ai', score: null },
];

const BLOCKS = [
  { title: 'Make one small move', body: 'Choose one action that moves this dream forward today.', tag: 'Flexible' },
  { title: 'Create a weekly rhythm', body: 'Turn your vision into a simple weekly practice you can repeat.', tag: 'Weekly' },
  { title: 'Share your progress', body: 'Use a trusted circle to make one meaningful step visible.', tag: 'Community-ready' },
];

function point(radius: number, angle: number) {
  const radians = angle * Math.PI / 180;
  return [160 + radius * Math.cos(radians), 160 + radius * Math.sin(radians)];
}

// Round the four corners where each radial edge meets the inner and outer arcs.
function wedge(start: number, end: number, outer: number) {
  const inner = 22;
  const corner = Math.min(9, (outer - inner) / 3);
  const inset = (r: number) => corner / r * 180 / Math.PI;
  const p = (r: number, a: number) => point(r, a).join(' ');
  return [
    `M ${p(inner + corner, start)} L ${p(outer - corner, start)}`,
    `Q ${p(outer, start)} ${p(outer, start + inset(outer))}`,
    `A ${outer} ${outer} 0 0 1 ${p(outer, end - inset(outer))}`,
    `Q ${p(outer, end)} ${p(outer - corner, end)} L ${p(inner + corner, end)}`,
    `Q ${p(inner, end)} ${p(inner, end - inset(inner))}`,
    `A ${inner} ${inner} 0 0 0 ${p(inner, start + inset(inner))}`,
    `Q ${p(inner, start)} ${p(inner + corner, start)} Z`,
  ].join(' ');
}

function WheelVisual({ sectors, onRate, active, onAdd }: {
  sectors: VisionSector[];
  onRate: (index: number, score: number) => void;
  active?: number;
  onAdd: () => void;
}) {
  const size = useRef({ width: 320, height: 320 });
  const drag = useRef<{ pointer: number; sector: number } | null>(null);

  function paint(event: WheelPointerEvent, start: boolean) {
    const { pointerId, offsetX, offsetY } = event.nativeEvent;
    const { width, height } = size.current;
    const scale = Math.min(width, height) / 320;
    if (!scale) return;
    const x = (offsetX - width / 2) / scale;
    const y = (offsetY - height / 2) / scale;
    const radius = Math.hypot(x, y);
    if (start) {
      if (drag.current || radius < 22 || radius > 156) return;
      const angle = (Math.atan2(y, x) + Math.PI * 2.5) % (Math.PI * 2);
      drag.current = { pointer: pointerId, sector: Math.floor(angle * sectors.length / (Math.PI * 2)) };
      if (typeof event.currentTarget !== 'number') event.currentTarget.setPointerCapture(pointerId);
    }
    if (drag.current?.pointer === pointerId) {
      onRate(drag.current.sector, Math.max(1, Math.min(10, Math.round((radius - 22) * 10 / 134))));
    }
  }

  function endDrag(event: WheelPointerEvent) {
    if (drag.current?.pointer === event.nativeEvent.pointerId) drag.current = null;
  }

  return (
    <View style={styles.wheelWrap}>
      <View style={styles.wheelStage} onLayout={({ nativeEvent }) => { size.current = nativeEvent.layout; }}>
      <Svg width="100%" height="100%" viewBox="0 0 320 320">
        {createWheelSliceLayout(sectors).map((sector) => {
          const start = sector.startAngle + 0.8;
          const end = sector.endAngle - 0.8;
          const track = wedge(start, end, 156);
          const [x, y] = point(105, sector.centerAngle);
          return (
            <G key={sector.id}
              accessible
              accessibilityLabel={`${sector.label}, ${sector.score ?? 'unrated'}`}>
              <Path d={track} fill="#C2BEC5" />
              {sector.score !== null && (
                <Path d={wedge(start, end, 22 + 134 * sector.score / 10)}
                  fill={sector.index % 2 ? '#EAE2F1' : '#F4EBE2'} />
              )}
              <SvgText x={x} y={y + 4} textAnchor="middle" fontSize={13}>
                {sector.label.length > 11 ? sector.label.slice(0, 10) + '…' : sector.label}
              </SvgText>
            </G>
          );
        })}
      </Svg>
      <View style={gestureSurface} onStartShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false} onPointerDown={(e) => paint(e, true)}
        onPointerMove={(e) => paint(e, false)} onPointerUp={endDrag} onPointerCancel={endDrag} />
      </View>
      {sectors.length < MAX_WHEEL_SECTORS && (
        <Pressable accessibilityRole="button" accessibilityLabel="Add an area"
          onPress={onAdd} style={styles.addSectorButton}>
          <Text style={{ color: colors.accent, fontSize: 26 }}>+</Text>
        </Pressable>
      )}
    </View>
  );
}

export function PersonalVision({ onDone }: { onDone: (goal: Goal) => void }) {
  const [step, setStep] = useState<'dream' | 'wheel' | 'blocks' | 'ready'>('dream');
  const [dream, setDream] = useState('');
  const [sectors, setSectors] = useState<VisionSector[]>(DEFAULT_SECTORS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const [recording, setRecording] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState<number | null>(null);

  const canContinue = dream.trim().length > 2;
  const rated = sectors.every(sector => sector.score !== null);
  function rate(index: number, score: number) {
    setActive(index);
    setSectors(previous => previous[index].score === score ? previous :
      previous.map((sector, i) => i === index ? { ...sector, score } : sector));
  }

  function tap() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }

  function next() {
    tap();
    if (step === 'dream') setStep('wheel');
    else if (step === 'wheel' && rated) onDone({
      id: 'vision-1',
      title: dream.trim().slice(0, 60) || 'My life vision',
      minimumAction: 'Make one small move',
      frequency: 'daily',
      endDate: new Date(Date.now() + 90 * 86400000).toISOString(),
    });
    else if (step === 'blocks' && selectedBlock !== null) setStep('ready');
  }

  function back() {
    tap();
    if (step === 'wheel') setStep('dream');
    else if (step === 'blocks') { setStep('wheel'); }
    else if (step === 'ready') setStep('blocks');
  }

  function addSector() {
    const updated = addUserSector(sectors, 'New area');
    if (updated === sectors) return;
    setSectors(updated);
    setActive(updated.length - 1);
    setEditingId(updated[updated.length - 1].id);
    tap();
  }

  if (step === 'dream') {
    return (
      <View style={styles.hero}>
        <ScrollView contentContainerStyle={styles.heroContent} keyboardShouldPersistTaps="handled">
          <View style={styles.brand}><View style={styles.brandMark} /><Text style={styles.brandText}>Pledge</Text></View>
          <Text style={styles.heroTitle}>Tell me your{ '\n' }wildest dream.</Text>
          <TextInput
            multiline
            value={dream}
            onChangeText={setDream}
            placeholder=""
            placeholderTextColor="transparent"
            style={styles.dreamInput}
            accessibilityLabel="Your wildest dream"
          />
          <Pressable
            onPressIn={() => { setRecording(true); tap(); }}
            onPressOut={() => setRecording(false)}
            accessibilityRole="button"
            accessibilityLabel="Press and hold to speak"
            style={[styles.micButton, recording && styles.micButtonActive]}
          >
            <Text style={styles.micGlyph}>◉</Text>
          </Pressable>
          <Text style={styles.micLabel}>{recording ? 'LISTENING…' : 'PRESS AND HOLD'}</Text>
          <Pressable disabled={!canContinue} onPress={next} style={[styles.heroContinue, !canContinue && { opacity: 0.4 }]}>
            <Text style={styles.heroContinueText}>Continue</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={back} style={styles.backButton}><Text style={styles.backText}>‹  Back</Text></Pressable>
        <Text style={styles.eyebrow}>PERSONAL VISION</Text>
        {step === 'wheel' && <>
          <Text style={styles.title}>Here’s what your dream touches.</Text>
          <Text style={styles.subtitle}>Drag inside each area to show where you are today.</Text>
          <WheelVisual sectors={sectors} active={active} onRate={rate} onAdd={addSector} />
          {editingId && (
            <TextInput key={editingId} autoFocus selectTextOnFocus accessibilityLabel="Area name"
              value={sectors.find(sector => sector.id === editingId)?.label}
              style={styles.input} returnKeyType="done"
              onChangeText={label => setSectors(previous => previous.map(sector =>
                sector.id === editingId ? { ...sector, label } : sector))}
              onBlur={() => {
                setSectors(previous => previous.map(sector => sector.id === editingId
                  ? { ...sector, label: sector.label.trim() || 'New area' } : sector));
                setEditingId(null);
              }} />
          )}
        </>}
        {step === 'blocks' && <>
          <Text style={styles.title}>Your dream, in doable steps.</Text>
          <Text style={styles.subtitle}>Pick the first block in a path that can move you toward this goal.</Text>
          <View style={styles.pathVisual} accessibilityLabel="Challenge path visualisation">
            <View style={styles.pathLine} />
            <View style={styles.pathStart}><Text style={styles.pathStartText}>VISION</Text><Text style={styles.pathStartTitle}>{dream.trim().slice(0, 28) || 'Your wildest dream'}</Text></View>
            <View style={styles.pathArrow}>↓</View>
            <View style={styles.pathEnd}><Text style={styles.pathEndText}>MOMENTUM</Text><Text style={styles.pathEndTitle}>A goal you can feel</Text></View>
          </View>
          <Text style={styles.sectionLabel}>CHOOSE YOUR FIRST BLOCK</Text>
          <View style={{ gap: space.md }}>{BLOCKS.map((block, i) => <Pressable key={block.title} onPress={() => { setSelectedBlock(i); tap(); }} style={[styles.block, selectedBlock === i && styles.blockSelected]}>
            <View style={styles.blockHeader}><View style={[styles.blockDot, selectedBlock === i && styles.blockDotSelected]} /><Text style={styles.blockTag}>{block.tag}</Text>{selectedBlock === i && <Text style={styles.selectedMark}>✓</Text>}</View>
            <Text style={styles.blockTitle}>{block.title}</Text><Text style={styles.blockBody}>{block.body}</Text>
            <View style={styles.blockMeta}><Text style={styles.blockMetaText}>{i === 0 ? '1 action · today' : i === 1 ? '15 min · weekly' : '1 update · each week'}</Text><Text style={styles.blockMetaText}>{i === 0 ? 'Proof: note' : i === 1 ? 'Proof: streak' : 'Proof: circle'}</Text></View>
          </Pressable>)}</View>
        </>}
        {step === 'ready' && selectedBlock !== null && <>
          <Text style={styles.title}>Your first block is ready.</Text>
          <Text style={styles.subtitle}>You can shape it into a commitment when you’re ready. It can later become a community challenge.</Text>
          <View style={[styles.block, styles.blockSelected, { marginTop: 32 }]}>
            <Text style={styles.blockTag}>{BLOCKS[selectedBlock].tag}</Text>
            <Text style={styles.blockTitle}>{BLOCKS[selectedBlock].title}</Text>
            <Text style={styles.blockBody}>{BLOCKS[selectedBlock].body}</Text>
          </View>
          <Pressable onPress={() => onDone({ id: 'vision-1', title: dream.trim().slice(0, 60) || BLOCKS[selectedBlock].title, minimumAction: BLOCKS[selectedBlock].title, frequency: 'daily', endDate: new Date(Date.now() + 90 * 86400000).toISOString() })} style={styles.bottomButtonInline}><Text style={styles.bottomButtonText}>Continue to commitment</Text></Pressable>
        </>}
      </ScrollView>
      {step !== 'ready' && <Pressable onPress={next} disabled={(step === 'wheel' && !rated) || (step === 'blocks' && selectedBlock === null)} style={[styles.bottomButton, ((step === 'wheel' && !rated) || (step === 'blocks' && selectedBlock === null)) && { opacity: 0.4 }]}><Text style={styles.bottomButtonText}>{step === 'blocks' ? 'Select challenge' : 'Continue'}</Text></Pressable>}
    </View>
  );
}

const gestureSurface = { position: 'absolute', inset: 0, touchAction: 'none' } as const;

const styles = StyleSheet.create({
  addSectorButton: { alignSelf: 'center', width: 44, height: 44, marginTop: 12, borderRadius: 22,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, zIndex: 2, elevation: 2 },
  hero: { flex: 1, backgroundColor: '#F5F5F7' },
  heroContent: { flexGrow: 1, padding: 24, paddingTop: 46, paddingBottom: 28 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 30, height: 18, borderRadius: 16, backgroundColor: colors.accent, transform: [{ skewX: '-25deg' }] },
  brandText: { color: colors.text, fontSize: 26, fontWeight: '700', letterSpacing: -0.6 },
  heroTitle: { color: colors.text, fontSize: 40, lineHeight: 44, fontWeight: '800', letterSpacing: -1.2, marginTop: 82 },
  dreamInput: { minHeight: 220, marginTop: 32, borderWidth: 1, borderColor: colors.border, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.82)', color: colors.text, fontSize: 18, padding: 20, textAlignVertical: 'top', outlineWidth: 0, shadowColor: '#8E8E93', shadowOpacity: 0.12, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 3 },
  micButton: { width: 112, height: 112, borderRadius: 56, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 38, shadowColor: colors.accent, shadowOpacity: 0.3, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  micButtonActive: { backgroundColor: colors.success, transform: [{ scale: 1.06 }] },
  micGlyph: { color: colors.accentText, fontSize: 32 },
  micLabel: { color: colors.textMuted, letterSpacing: 4, fontSize: 12, textAlign: 'center', marginTop: 18 },
  heroContinue: { marginTop: 'auto', minHeight: 56, borderRadius: 28, backgroundColor: colors.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, shadowColor: '#191C28', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 4 },
  heroContinueText: { color: colors.accentText, fontSize: 17, fontWeight: '700' },
  arrow: { color: colors.accentText, fontSize: 26 },
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, paddingTop: 50, paddingBottom: 120 },
  eyebrow: { color: colors.accent, fontSize: 12, letterSpacing: 2, fontWeight: '700' },
  backButton: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginBottom: 8 },
  backText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  title: { ...type.title, marginTop: 14, lineHeight: 34 },
  subtitle: { ...type.body, color: colors.textMuted, marginTop: 10, lineHeight: 23 },
  helper: { ...type.caption, textAlign: 'center', marginTop: 18 },
  wheelWrap: { width: '100%', maxWidth: 360, alignSelf: 'center', marginTop: 24, alignItems: 'center' },
  wheelStage: { width: '100%', height: 320 },
  input: { ...type.body, marginTop: 30, minHeight: 56, borderWidth: 1, borderColor: colors.border, borderRadius: radius.inner, paddingHorizontal: 16, color: colors.text, backgroundColor: colors.surface },
  outlineButton: { minHeight: 52, borderRadius: radius.inner, borderWidth: 1, borderColor: colors.accent, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  outlineText: { color: colors.accent, fontWeight: '700' },
  textButton: { alignItems: 'center', padding: 18 },
  textButtonLabel: { color: colors.textMuted },
  ratingWheel: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 16 },
  layer: { width: '20%', minHeight: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  layerSelected: { backgroundColor: '#F4D6D9' },
  layerNumber: { color: colors.textMuted, fontSize: 11 },
  ratingValue: { color: colors.text, fontSize: 24, textAlign: 'center', fontWeight: '700', marginTop: 22 },
  block: { padding: 18, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  blockSelected: { borderColor: colors.accent, backgroundColor: colors.surfaceRaised },
  blockTag: { color: colors.accent, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' },
  blockTitle: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 10 },
  blockBody: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginTop: 6 },
  pathVisual: { marginTop: 28, borderRadius: 24, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, padding: 20, overflow: 'hidden' },
  pathLine: { position: 'absolute', left: 35, top: 42, bottom: 42, width: 2, backgroundColor: colors.accent },
  pathStart: { paddingLeft: 34 },
  pathStartText: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  pathStartTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 4 },
  pathArrow: { color: colors.accent, fontSize: 24, marginLeft: 24, marginVertical: 8 },
  pathEnd: { paddingLeft: 34 },
  pathEndText: { color: colors.success, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  pathEndTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 4 },
  sectionLabel: { color: colors.textMuted, fontSize: 11, letterSpacing: 1.5, fontWeight: '700', marginTop: 28, marginBottom: 12 },
  blockHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  blockDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.border },
  blockDotSelected: { backgroundColor: colors.accent },
  selectedMark: { marginLeft: 'auto', color: colors.accent, fontSize: 18, fontWeight: '700' },
  blockMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  blockMetaText: { color: colors.textMuted, fontSize: 11 },
  bottomButton: { position: 'absolute', left: 24, right: 24, bottom: 24, minHeight: 56, borderRadius: 28, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  bottomButtonText: { color: colors.accentText, fontSize: 16, fontWeight: '700' },
  bottomButtonInline: { minHeight: 56, borderRadius: 28, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', marginTop: 28 },
});
