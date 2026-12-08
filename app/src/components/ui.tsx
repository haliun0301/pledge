import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, minTapTarget, radius, shadow, space, type } from '../theme/tokens';

export function Screen({
  title,
  subtitle,
  step,
  children,
  footer,
  onBack,
}: {
  title: string;
  subtitle?: string;
  step?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  onBack?: () => void;
}) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {onBack ? <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.backButton}><Text style={styles.backText}>‹  Back</Text></Pressable> : null}
        {step ? <Text style={type.caption}>{step}</Text> : null}
        <Text style={[type.title, { marginTop: space.xs }]}>{title}</Text>
        {subtitle ? (
          <Text style={[type.body, { color: colors.textMuted, marginTop: space.sm }]}>{subtitle}</Text>
        ) : null}
        <View style={{ marginTop: space.xl, gap: space.lg }}>{children}</View>
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  loading,
  disabled,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.buttonPrimary : styles.buttonSecondary,
        (disabled || loading) && { opacity: 0.5 },
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={primary ? colors.accentText : colors.text} />
      ) : (
        <Text style={[type.heading, { fontSize: 16, color: primary ? colors.accentText : colors.text }]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export function Field({ label, ...props }: { label: string } & TextInputProps) {
  return (
    <View style={{ gap: space.sm }}>
      <Text style={type.caption}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.textMuted}
        {...props}
        style={styles.input}
      />
    </View>
  );
}

export function Option({
  label,
  description,
  selected,
  onPress,
}: {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={[styles.option, selected && styles.optionSelected]}
    >
      <Text style={type.heading}>{label}</Text>
      {description ? <Text style={[type.caption, { marginTop: space.xs }]}>{description}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.xl, paddingTop: space.xxl * 2, paddingBottom: space.xxl * 3 },
  footer: { padding: space.xl, paddingBottom: space.xxl, gap: space.md },
  backButton: { minHeight: minTapTarget, justifyContent: 'center', alignSelf: 'flex-start', marginBottom: space.sm },
  backText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    padding: space.xl,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  button: {
    minHeight: minTapTarget + 8,
    borderRadius: radius.inner,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  buttonPrimary: { backgroundColor: colors.accent },
  buttonSecondary: { backgroundColor: colors.surfaceRaised, borderWidth: 1, borderColor: colors.border },
  input: {
    ...type.body,
    minHeight: minTapTarget + 8,
    backgroundColor: colors.surface,
    borderRadius: radius.inner,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
  },
  option: {
    minHeight: minTapTarget,
    backgroundColor: colors.surface,
    borderRadius: radius.inner,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
  },
  optionSelected: { borderColor: colors.accent, backgroundColor: colors.surfaceRaised },
});
