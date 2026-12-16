import { Image, Linking, Pressable, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C } from '../theme';
import { Badge, Btn } from '../ui';
import { Bounce } from './Cute';
const box = { width: 230, backgroundColor: C.card, borderRadius: 22, borderWidth: 1, borderColor: C.border, overflow: 'hidden' };
const line = { fontSize: 13, color: C.text };
export const AdoptCard = ({ r, onPress }) => (
  <Pressable onPress={onPress} style={box}>
    <Image source={{ uri: r.photo }} style={{ height: 130, backgroundColor: C.border }} />
    <View style={{ padding: 12, gap: 6 }}>
      <Badge status={r.status} />
      <Text numberOfLines={1} style={{ fontSize: 16, fontWeight: '800', color: C.text }}>{r.description || r.state}</Text>
      {!!r.health && <Text numberOfLines={1} style={line}>Santé : {r.health}</Text>}
      {!!r.character && <Text numberOfLines={1} style={line}>Caractère : {r.character}</Text>}
    </View>
  </Pressable>);
export const ExampleAdopt = ({ onPress }) => (
  <Pressable onPress={onPress} style={box}>
    <View style={{ height: 130, backgroundColor: '#FFE3EC', alignItems: 'center', justifyContent: 'center' }}><Bounce amp={12}><Text style={{ fontSize: 64 }}>🐈</Text></Bounce></View>
    <View style={{ padding: 12, gap: 6 }}>
      <View style={{ alignSelf: 'flex-start', backgroundColor: C.primary, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 }}><Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>Exemple de fiche</Text></View>
      <Text style={{ fontSize: 16, fontWeight: '800', color: C.text }}>Chaton roux, très joueur</Text>
      <Text style={line}>Santé : vacciné, stérilisé</Text><Text style={line}>Caractère : doux, sociable</Text>
      <Text style={{ fontSize: 12, color: C.muted }}>Les animaux soignés ou « à adopter » apparaîtront ici.</Text>
    </View>
  </Pressable>);
export const VetCard = ({ v }) => (
  <View style={[box, { padding: 14, gap: 6 }]}>
    <Text style={{ fontSize: 28 }}>🩺</Text>
    <Text numberOfLines={2} style={{ fontSize: 15, fontWeight: '800', color: C.text, minHeight: 40 }}>{v.name}</Text>
    <Text numberOfLines={1} style={{ color: C.muted, fontSize: 13 }}>{v.city}</Text>
    <Btn icon="📞" title={v.phone.length === 3 ? 'Appeler ' + v.phone : 'Appeler'} onPress={() => Linking.openURL('tel:' + (v.phone.length === 3 ? v.phone : '+216' + v.phone))} />
  </View>);
const thumb = (u) => (u && /^https:\/\/res\.cloudinary\.com\//.test(u) && u.includes('/video/upload/') ? u.replace(/\.[a-z0-9]+$/i, '.jpg') : null);
export const ReelCard = ({ r, onPress }) => (
  <Pressable onPress={onPress} style={{ width: 140, height: 210, borderRadius: 22, overflow: 'hidden', backgroundColor: C.primary }}>
    <LinearGradient colors={[C.primary, C.accent]} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 40 }}>🐾</Text></LinearGradient>
    {!!thumb(r.videoUrl) && <Image source={{ uri: thumb(r.videoUrl) }} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />}
    <Text style={{ position: 'absolute', top: '38%', alignSelf: 'center', fontSize: 38, color: '#fff' }}>▶</Text>
    <LinearGradient colors={['transparent', 'rgba(0,0,0,0.75)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 10 }}>
      <Text numberOfLines={2} style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{r.caption || '@' + r.authorName}</Text>
      <Text style={{ color: '#fff', fontSize: 12, marginTop: 2 }}>❤️ {(r.likes || []).length}</Text>
    </LinearGradient>
  </Pressable>);
export const EmptyReel = ({ onPress }) => (
  <Pressable onPress={onPress} style={{ width: 140, height: 210, borderRadius: 22, overflow: 'hidden' }}>
    <LinearGradient colors={[C.primary, C.leaf]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 12, gap: 8 }}>
      <Bounce amp={10}><Text style={{ fontSize: 44 }}>🎬</Text></Bounce>
      <Text style={{ color: '#fff', fontWeight: '800', textAlign: 'center', fontSize: 14 }}>Soyez le premier à publier un reel</Text></LinearGradient>
  </Pressable>);
export const TipCard = ({ tip, onPress }) => (
  <Pressable onPress={onPress} style={{ marginHorizontal: 16, backgroundColor: '#FFE3EC', borderRadius: 22, padding: 16, gap: 6, borderWidth: 1, borderColor: C.border }}>
    <Text style={{ fontSize: 17, fontWeight: '900', color: C.text }}>💡 {tip.title}</Text>
    <Text numberOfLines={4} style={{ fontSize: 15, lineHeight: 22, color: C.text }}>{tip.body}</Text>
    <Text style={{ color: C.primary, fontWeight: '800' }}>Tous les conseils ›</Text>
  </Pressable>);
export const StatsRow = ({ reports }) => {
  const s = [[reports.length, 'signalés'], [reports.filter((r) => r.status !== 'signalé').length, 'pris en charge'], [reports.filter((r) => r.status === 'adopté').length, 'adoptés']];
  return (<View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginTop: 16 }}>
    {s.map(([n, l]) => (<View key={l} style={{ flex: 1, backgroundColor: C.card, borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 12, alignItems: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: '900', color: C.primary }}>{n}</Text><Text style={{ fontSize: 13, color: C.muted, fontWeight: '700' }}>{l}</Text></View>))}
  </View>);
};
