import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { colors } from '../theme/tokens';

// Web preview only: shows the app inside a phone-sized frame on wide screens.
// On native devices, and on narrow browser windows, the app renders as-is.
const DEVICE = { width: 390, height: 844, bezel: 10, radius: 56 };
const MARGIN = 32;

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();

  if (Platform.OS !== 'web' || width < DEVICE.width + MARGIN * 2) {
    return <>{children}</>;
  }

  const outerHeight = DEVICE.height + DEVICE.bezel * 2;
  const scale = Math.min(1, (height - MARGIN) / outerHeight);

  return (
    <View style={styles.backdrop}>
      <View
        style={[
          styles.device,
          { width: DEVICE.width + DEVICE.bezel * 2, height: outerHeight, transform: [{ scale }] },
        ]}
      >
        <View style={styles.screen}>{children}</View>
        <View pointerEvents="none" style={styles.island} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  device: {
    backgroundColor: '#1D1D1F',
    borderRadius: DEVICE.radius + DEVICE.bezel,
    padding: DEVICE.bezel,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 20 },
  },
  screen: {
    flex: 1,
    borderRadius: DEVICE.radius,
    overflow: 'hidden',
    backgroundColor: colors.bg,
  },
  island: {
    position: 'absolute',
    top: DEVICE.bezel + 12,
    alignSelf: 'center',
    width: 110,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1D1D1F',
  },
});
