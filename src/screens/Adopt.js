import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { C } from '../theme';
import { Bounce } from '../components/Cute';
import { Badge, when } from '../ui';
import useReports from '../useReports';
export default function Adopt({ navigation }) {
  const list = useReports().filter((r) => r.status !== 'adopté' && (r.state === 'à adopter' || r.status === 'soigné'));
  return (
    <FlatList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 14 }} data={list} keyExtractor={(r) => r.id}
      ListEmptyComponent={<View style={{ alignItems: 'center', gap: 8 }}><Bounce><Text style={{ fontSize: 60 }}>🐱</Text></Bounce><Text style={{ fontSize: 17, color: C.muted }}>Aucun animal à adopter pour le moment. Revenez bientôt.</Text></View>}
      renderItem={({ item: r }) => (
        <Pressable onPress={() => navigation.navigate('Detail', { id: r.id })} style={{ backgroundColor: C.card, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: C.border }}>
          <Image source={{ uri: r.photo }} style={{ height: 180 }} />
          <View style={{ padding: 14, gap: 8 }}><Badge status={r.status} />
            <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{r.description || r.state}</Text>
            {!!r.health && <Text style={{ color: C.text }}>Santé : {r.health}</Text>}
            {!!r.character && <Text style={{ color: C.text }}>Caractère : {r.character}</Text>}
            <Text style={{ color: C.muted }}>Signalé {when(r)}</Text></View>
        </Pressable>)} />);
}
