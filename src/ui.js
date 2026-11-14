import { useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { C, STATUS } from './theme';
const spring = (s, v) => Animated.spring(s, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 12 }).start();
export const Btn = ({ title, onPress, kind = 'primary', disabled, style, icon }) => {
  const s = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={[{ transform: [{ scale: s }] }, style]}>
      <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} onPressIn={() => spring(s, 0.94)} onPressOut={() => spring(s, 1)}
        style={{ minHeight: 56, borderRadius: 22, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, opacity: disabled ? 0.5 : 1,
          backgroundColor: kind === 'primary' ? C.primary : kind === 'accent' ? C.accent : C.card, borderWidth: kind === 'ghost' ? 2 : 0, borderColor: C.primary,
          elevation: kind === 'ghost' ? 0 : 4, shadowColor: '#4A2E1F', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } }}>
        {!!icon && <Text style={{ fontSize: 20 }}>{icon}</Text>}
        <Text style={{ fontSize: 17, fontWeight: '800', color: kind === 'ghost' ? C.primary : kind === 'accent' ? C.text : '#fff' }}>{title}</Text>
      </Pressable>
    </Animated.View>);
};
export const Tile = ({ icon, label, onPress, tint = '#FDE7D3' }) => {
  const s = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={{ transform: [{ scale: s }] }}>
      <Pressable onPress={onPress} onPressIn={() => spring(s, 0.9)} onPressOut={() => spring(s, 1)}
        style={{ width: 92, height: 92, borderRadius: 26, backgroundColor: tint, alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 1.5, borderColor: C.border }}>
        <Text style={{ fontSize: 32 }}>{icon}</Text><Text style={{ fontSize: 13, fontWeight: '800', color: C.text }}>{label}</Text>
      </Pressable>
    </Animated.View>);
};
export const Badge = ({ status }) => (
  <View style={{ alignSelf: 'flex-start', backgroundColor: STATUS[status], borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 }}>
    <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>{status}</Text></View>);
export const when = (r) => r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString('fr-TN') : 'à l’instant';
