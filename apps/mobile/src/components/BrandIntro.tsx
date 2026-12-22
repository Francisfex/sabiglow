import { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, AccessibilityInfo, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../theme/tokens';
const { width } = Dimensions.get('window');
export default function BrandIntro({ onDone }: { onDone: () => void }) {
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const sweep = useRef(new Animated.Value(-width)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const tagOpacity = useRef(new Animated.Value(0)).current;
  const done = useRef(false);
  const finish = () => { if (!done.current) { done.current = true; onDone(); } };
  useEffect(() => {
    let reduced = false;
    AccessibilityInfo.isReduceMotionEnabled().then(v => { reduced = v; }).catch(() => {});
    const t = setTimeout(() => {
      if (reduced) { logoOpacity.setValue(1); nameOpacity.setValue(1); tagOpacity.setValue(1); finish(); return; }
      Animated.sequence([
        Animated.parallel([Animated.timing(logoOpacity, { toValue: 1, duration: 450, useNativeDriver: true }), Animated.spring(logoScale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true })]),
        Animated.parallel([Animated.timing(sweep, { toValue: width, duration: 700, useNativeDriver: true }), Animated.timing(nameOpacity, { toValue: 1, duration: 450, useNativeDriver: true })]),
        Animated.timing(tagOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.delay(350),
      ]).start(finish);
    }, 100);
    const fallback = setTimeout(finish, 2500);
    return () => { clearTimeout(t); clearTimeout(fallback); };
  }, []);
  return (
    <LinearGradient colors={['#FFF0F5', '#FFE4EE', '#FFFFFF']} style={s.wrap}>
      <View style={s.center}>
        <Animated.View style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}>
          <Image source={require('../../assets/sabiglow-logo.png')} style={s.logo} resizeMode="contain" accessibilityLabel="SabiGlow logo" />
        </Animated.View>
        <Animated.View style={[s.sweep, { transform: [{ translateX: sweep }] }]} pointerEvents="none" />
        <Animated.Text style={[s.brand, { opacity: nameOpacity }]}>SabiGlow</Animated.Text>
        <Animated.Text style={[s.tag, { opacity: tagOpacity }]}>Glow your way. Shine your story.</Animated.Text>
      </View>
      <Text style={s.footer}>SABIGLOW • BEAUTY • CREATIVITY</Text>
    </LinearGradient>
  );
}
const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', paddingHorizontal: spacing.xl },
  logo: { width: 170, height: 170 },
  sweep: { position: 'absolute', top: 0, bottom: 0, width: 60, backgroundColor: 'rgba(212,175,106,0.18)' },
  brand: { ...typography.h1, color: colors.purpleDeep, marginTop: spacing.xl, letterSpacing: 0.5, fontSize: 34 },
  tag: { ...typography.tagline, color: colors.greyDark, marginTop: spacing.sm, textAlign: 'center' },
  footer: { position: 'absolute', bottom: 32, ...typography.caption, color: colors.grey, letterSpacing: 1.5 },
});
