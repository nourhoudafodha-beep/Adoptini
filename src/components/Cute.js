import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
const loop = (v, ms, delay = 0) => Animated.loop(Animated.sequence([Animated.delay(delay),
  Animated.timing(v, { toValue: 1, duration: ms, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
  Animated.timing(v, { toValue: 0, duration: ms, easing: Easing.inOut(Easing.quad), useNativeDriver: true })]));
export function Bounce({ children, amp = 8, ms = 800, delay = 0 }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { loop(v, ms, delay).start(); }, []);
  return <Animated.View style={{ transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -amp] }) }] }}>{children}</Animated.View>;
}
export function Wiggle({ children, delay = 0 }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { loop(v, 350, delay).start(); }, []);
  return <Animated.View style={{ transform: [{ rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['-12deg', '12deg'] }) }] }}>{children}</Animated.View>;
}
export function PetRow() {
  return (<View style={{ flexDirection: 'row', justifyContent: 'center', gap: 18 }}>
    {['🐶', '🐾', '🐱', '🐾', '🐰'].map((e, i) => <Wiggle key={i} delay={i * 120}><Text style={{ fontSize: 34 }}>{e}</Text></Wiggle>)}</View>);
}
export function Hearts({ onEnd }) {
  const vs = useRef([0, 1, 2, 3, 4, 5, 6].map(() => new Animated.Value(0))).current;
  useEffect(() => { Animated.stagger(120, vs.map((v) => Animated.timing(v, { toValue: 1, duration: 1300, useNativeDriver: true }))).start(() => onEnd && onEnd()); }, []);
  return (<View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 80, height: 300 }}>
    {vs.map((v, i) => <Animated.Text key={i} style={{ position: 'absolute', left: `${8 + i * 13}%`, bottom: 0, fontSize: 30, opacity: v.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -260] }) }] }}>{i % 2 ? '🧡' : '💚'}</Animated.Text>)}</View>);
}

export function Pulse({ children }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { loop(v, 700).start(); }, []);
  return <Animated.View style={{ transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.09] }) }] }}>{children}</Animated.View>;
}
const X = [8, 22, 38, 54, 68, 82, 92];
export function FloatingPaws() {
  const vs = useRef(X.map(() => new Animated.Value(0))).current;
  useEffect(() => { vs.forEach((v, i) => Animated.loop(Animated.timing(v, { toValue: 1, duration: 7000 + i * 900, easing: Easing.linear, useNativeDriver: true })).start()); }, []);
  return (<View pointerEvents="none" style={StyleSheet.absoluteFill}>
    {vs.map((v, i) => <Animated.Text key={i} style={{ position: 'absolute', left: `${X[i]}%`, bottom: -40, fontSize: 24 + (i % 3) * 8, opacity: 0.2,
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -900] }) }, { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', i % 2 ? '40deg' : '-40deg'] }) }] }}>🐾</Animated.Text>)}</View>);
}

export function PetWalk() {
  const { width } = useWindowDimensions();
  const pets = ['🐕', '🐈', '🐇', '🐾'];
  const vs = useRef(pets.map(() => new Animated.Value(0))).current;
  useEffect(() => { vs.forEach((v, i) => Animated.loop(Animated.timing(v, { toValue: 1, duration: 9000 + i * 2500, delay: i * 900, easing: Easing.linear, useNativeDriver: true })).start()); }, []);
  return (<View style={{ height: 60, overflow: 'hidden' }}>
    {vs.map((v, i) => <Animated.Text key={i} style={{ position: 'absolute', bottom: 4, fontSize: 34, transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [-50, width + 10] }) }] }}>{pets[i]}</Animated.Text>)}</View>);
}
