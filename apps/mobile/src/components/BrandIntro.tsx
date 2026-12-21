import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Image, StyleSheet, Text, View } from 'react-native';
import { animation, colors, spacing, typography } from '../theme/tokens';

export default function BrandIntro({ onDone }: { onDone: () => void }) {
  const [reduceMotion, setReduceMotion] = useState(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.94)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const doneRef = useRef(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion).catch(() => setReduceMotion(false));
  }, []);

  useEffect(() => {
    const finish = () => {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
    };
    if (reduceMotion) {
      finish();
      return;
    }
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]),
      Animated.timing(textOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(finish, 100);
    });
  }, [onDone, opacity, scale, textOpacity, reduceMotion]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
        <Image source={require('../../assets/sabiglow-logo.png')} style={styles.logo} resizeMode="contain" accessible accessibilityLabel="SabiGlow logo" />
        <View style={styles.highlight} />
      </Animated.View>
      <Animated.View style={{ opacity: textOpacity, alignItems: 'center' }}>
        <Text style={styles.brand}>SabiGlow</Text>
        <Text style={styles.tagline}>Your Glow. Your Style. Your Status.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep, alignItems: 'center', justifyContent: 'center', padding: spacing.xxl },
  logoWrap: { alignItems: 'center', justifyContent: 'center' },
  logo: { width: 180, height: 180 },
  highlight: { position: 'absolute', width: 190, height: 190, borderRadius: 95, borderWidth: 1, borderColor: colors.roseGold, opacity: 0.35 },
  brand: { fontSize: typography.brand, fontWeight: '800', color: colors.text, marginTop: spacing.xl, letterSpacing: 0.5 },
  tagline: { fontSize: typography.bodySm, color: colors.textMuted, marginTop: spacing.sm, textAlign: 'center' },
});
