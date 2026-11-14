import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { auth } from '../firebase';
import { C } from '../theme';
import { Badge } from '../ui';
import { Bounce } from '../components/Cute';
import { ago, histOf } from '../components/Tracking';
import useReports from '../useReports';
export default function MyReports({ navigation }) {
  const me = auth.currentUser.uid;
  const list = useReports().filter((r) => r.authorId === me || r.handlerId === me)
    .map((r) => { const h = histOf(r); return { ...r, last: h[h.length - 1] }; }).sort((a, b) => b.last.at - a.last.at);
  return (
    <FlatList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }} data={list} keyExtractor={(r) => r.id}
      ListEmptyComponent={<View style={{ alignItems: 'center', gap: 8, marginTop: 30 }}><Bounce><Text style={{ fontSize: 60 }}>🐾</Text></Bounce>
        <Text style={{ fontSize: 17, color: C.muted, textAlign: 'center' }}>Vos signalements et les animaux dont vous vous occupez apparaîtront ici.</Text></View>}
      renderItem={({ item: r }) => {
        const stale = r.handlerId === me && ['pris en charge', 'soigné'].includes(r.status) && Date.now() - r.last.at > 172800000;
        return (<Pressable onPress={() => navigation.navigate('Detail', { id: r.id })} style={{ flexDirection: 'row', gap: 12, backgroundColor: C.card, borderRadius: 22, padding: 12, borderWidth: 1, borderColor: C.border }}>
          <Image source={{ uri: r.photo }} style={{ width: 84, height: 84, borderRadius: 18, backgroundColor: C.border }} />
          <View style={{ flex: 1, gap: 6 }}><Badge status={r.status} />
            <Text style={{ fontWeight: '800', color: C.text }}>{r.authorId === me ? '📍 Mon signalement' : '🤝 Je m’en occupe'} · {r.state}</Text>
            <Text style={{ color: C.muted, fontSize: 13 }}>Dernière mise à jour {ago(r.last.at)}</Text>
            {stale && <Text style={{ color: '#B3361B', fontWeight: '800', fontSize: 13 }}>⚠️ Sans nouvelle depuis plus de 2 jours</Text>}</View>
        </Pressable>); }} />);
}
