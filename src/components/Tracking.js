import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import { C, ORDER, STATUS } from '../theme';
const ICON = { 'signalé': '📍', 'pris en charge': '🤝', 'soigné': '🩺', 'adopté': '🏠' };
const TXT = { 'signalé': 'Signalé', 'pris en charge': 'Pris en charge', 'soigné': 'Soigné', 'adopté': 'Adopté' };
export const histOf = (r) => (r.history?.length ? [...r.history] : [{ kind: 'status', status: 'signalé', name: 'Un citoyen', at: r.createdAt?.toMillis?.() || Date.now() }]).sort((a, b) => a.at - b.at);
export const dur = (a, b) => { const m = Math.max(1, Math.round((b - a) / 60000)); if (m < 60) return m + ' min'; const h = Math.floor(m / 60); if (h < 24) return h + ' h ' + (m % 60) + ' min'; return Math.floor(h / 24) + ' j ' + (h % 24) + ' h'; };
export const ago = (ms) => { const m = Math.round((Date.now() - ms) / 60000); if (m < 1) return 'à l’instant'; if (m < 60) return 'il y a ' + m + ' min'; const h = Math.round(m / 60); return h < 24 ? 'il y a ' + h + ' h' : 'il y a ' + Math.round(h / 24) + ' j'; };
export const fmt = (ms) => new Date(ms).toLocaleString('fr-TN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
export function Stepper({ status }) {
  const step = ORDER.indexOf(status);
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.loop(Animated.sequence([
    Animated.timing(pulse, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    Animated.timing(pulse, { toValue: 0, duration: 800, easing: Easing.inOut(Easing.quad), useNativeDriver: true })])).start(); }, []);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
      {ORDER.map((s, i) => (
        <View key={s} style={{ flexDirection: 'row', flex: i < 3 ? 1 : 0 }}>
          <View style={{ width: 66, alignItems: 'center', gap: 4 }}>
            <Animated.View style={{ width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: i <= step ? STATUS[s] : '#F6E1E8',
              transform: [{ scale: i === step ? pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.14] }) : 1 }] }}>
              <Text style={{ fontSize: 22 }}>{ICON[s]}</Text></Animated.View>
            <Text style={{ fontSize: 12, fontWeight: i === step ? '900' : '600', color: i <= step ? C.text : C.muted, textAlign: 'center' }}>{TXT[s]}</Text></View>
          {i < 3 && <View style={{ flex: 1, height: 6, borderRadius: 3, marginTop: 20, marginHorizontal: -4, backgroundColor: i < step ? STATUS[ORDER[i + 1]] : '#F6E1E8' }} />}
        </View>))}
    </View>);
}
export function Timeline({ items }) {
  const list = [...items].reverse();
  return (<View>{list.map((e, i) => (
    <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ alignItems: 'center', width: 18 }}>
        <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: STATUS[e.status], marginTop: 3 }} />
        {i < list.length - 1 && <View style={{ flex: 1, width: 3, backgroundColor: C.border }} />}</View>
      <View style={{ flex: 1, paddingBottom: 16 }}>
        <Text style={{ fontSize: 16, fontWeight: '800', color: C.text }}>{e.kind === 'note' ? '📝 ' + e.note : e.kind === 'release' ? '↩️ Libéré : de nouveau en attente' : ICON[e.status] + ' ' + TXT[e.status]}</Text>
        <Text style={{ color: C.muted, fontSize: 13 }}>{e.name} · {fmt(e.at)} ({ago(e.at)})</Text></View>
    </View>))}</View>);
}
