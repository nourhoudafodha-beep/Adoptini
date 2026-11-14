import { useEffect, useState } from 'react';
import { FlatList, Linking, Pressable, Text, TextInput, View } from 'react-native';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { C } from '../theme';
import { Btn } from '../ui';
import { STORES } from '../data/stores';
import { PRODUCTS } from '../data/products';
import NearbyList from '../components/NearbyList';
const CATS = ['tous', 'chien', 'chat', 'autre'];
function Online() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('tous');
  useEffect(() => onSnapshot(collection(db, 'products'), (s) => setList(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {}), []);
  const shown = [...PRODUCTS.map((p) => ({ id: 'l-' + p.name, ...p })), ...list].filter((p) => (cat === 'tous' || p.category === cat) && (p.name || '').toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
  const card = { backgroundColor: C.card, borderRadius: 18, padding: 16, gap: 8, borderWidth: 1, borderColor: C.border };
  return (
    <FlatList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }} data={shown} keyExtractor={(p) => p.id}
      ListHeaderComponent={<View style={{ gap: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: '900', color: C.primary }}>Boutiques en ligne</Text>
        {STORES.map((s) => <View key={s.url} style={card}><Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{s.name}</Text>
          <Text style={{ color: C.muted }}>{s.desc}</Text><Btn kind="ghost" title="Ouvrir la boutique" onPress={() => Linking.openURL(s.url)} /></View>)}
        <Text style={{ fontSize: 20, fontWeight: '900', color: C.primary, marginTop: 6 }}>Chercher un produit</Text>
        <TextInput value={q} onChangeText={setQ} placeholder="Croquettes, litière, laisse…" style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 14, padding: 14, fontSize: 17 }} />
        <View style={{ flexDirection: 'row', gap: 8 }}>{CATS.map((c) => (
          <Pressable key={c} onPress={() => setCat(c)} style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20, backgroundColor: cat === c ? C.primary : C.card, borderWidth: 1.5, borderColor: C.primary }}>
            <Text style={{ fontWeight: '800', color: cat === c ? '#fff' : C.primary }}>{c}</Text></Pressable>))}</View></View>}
      ListEmptyComponent={<Text style={{ color: C.muted, fontSize: 16 }}>Aucun produit pour l’instant. Les produits des boutiques partenaires apparaîtront ici.</Text>}
      ListFooterComponent={<Text style={{ color: C.muted, fontSize: 13 }}>Prix relevés le 14/11/2026, promotions comprises : vérifiez-les sur le site du vendeur.</Text>}
      renderItem={({ item: p }) => (
        <View style={card}><Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{p.name}</Text>
          <Text style={{ fontSize: 16, color: C.text }}>{p.price != null ? p.price + ' DT' : (p.note || 'Prix sur le site')} · {p.store}</Text>
          <Btn title={'Voir chez ' + p.store} onPress={() => Linking.openURL(p.url)} /></View>)} />);
}
export default function Shop() {
  const [tab, setTab] = useState('near');
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 12 }}>
        <Btn style={{ flex: 1 }} kind={tab === 'near' ? 'primary' : 'ghost'} title="Près de moi" onPress={() => setTab('near')} />
        <Btn style={{ flex: 1 }} kind={tab === 'online' ? 'primary' : 'ghost'} title="En ligne" onPress={() => setTab('online')} /></View>
      {tab === 'near' ? <NearbyList kind="shop" /> : <Online />}
    </View>);
}
