import { useState } from 'react';
import { Linking, Text, TextInput, View } from 'react-native';
import { C } from '../theme';
import { Btn } from '../ui';
import { URGENCES, VETS } from '../data/vets';
import NearbyList from '../components/NearbyList';
const tel = (p) => 'tel:' + (p.length === 3 ? p : '+216' + p);
const Card = ({ v }) => (
  <View style={{ backgroundColor: C.card, borderRadius: 22, padding: 16, gap: 8, borderWidth: 1, borderColor: C.border }}>
    <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>🩺 {v.name}</Text>
    <Text style={{ color: C.muted }}>{v.city}{v.address ? ' · ' + v.address : ''}</Text>
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <Btn style={{ flex: 1 }} icon="📞" title={v.phone.length === 3 ? 'Appeler ' + v.phone : 'Appeler'} onPress={() => Linking.openURL(tel(v.phone))} />
      {!!v.address && <Btn style={{ flex: 1 }} kind="ghost" icon="🧭" title="Itinéraire" onPress={() => Linking.openURL('geo:0,0?q=' + encodeURIComponent(v.name + ' ' + v.address + ' Tunisie'))} />}</View>
  </View>);
export default function Vets() {
  const [q, setQ] = useState('');
  const k = q.trim().toLowerCase();
  const list = VETS.filter((v) => !k || (v.name + v.city + v.address).toLowerCase().includes(k));
  return <NearbyList kind="vet" header={<View style={{ gap: 12 }}>
    {URGENCES.map((v) => <Card key={v.name} v={v} />)}
    <Text style={{ fontSize: 20, fontWeight: '900', color: C.primary }}>Vétérinaires (Ariana et Grand Tunis)</Text>
    <TextInput value={q} onChangeText={setQ} placeholder="Chercher : Ariana, Soukra, Ennasr, Menzah…" style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 16, padding: 14, fontSize: 16 }} />
    {list.map((v) => <Card key={v.name} v={v} />)}
    <Text style={{ color: C.muted, fontSize: 13 }}>Contacts issus d’annuaires publics : vérifiez par téléphone avant de vous déplacer.</Text></View>} />;
}
