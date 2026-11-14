import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { C } from '../theme';
import { Btn } from '../ui';
import { nearby } from '../nearby';
const RADII = [3, 10, 25];
export default function NearbyList({ kind, header }) {
  const [pos, setPos] = useState(null);
  const [ri, setRi] = useState(0);
  const [items, setItems] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { (async () => {
    try {
      const p = await Location.requestForegroundPermissionsAsync();
      if (!p.granted) return setErr('Autorisez la localisation pour voir les adresses proches de vous.');
      const l = await Location.getCurrentPositionAsync({}); setPos([l.coords.latitude, l.coords.longitude]);
    } catch (e) { setErr('Position introuvable. Activez le GPS.'); } })(); }, []);
  useEffect(() => {
    if (!pos) return; setItems(null); setErr('');
    nearby(kind, pos[0], pos[1], RADII[ri] * 1000).then(setItems).catch(() => { setItems([]); setErr('Connexion impossible : vérifiez Internet puis réessayez.'); });
  }, [pos, ri, kind]);
  const call = (p) => Linking.openURL('tel:' + p.split(';')[0].replace(/\s/g, ''));
  const go = (x) => Linking.openURL(`geo:${x.lat},${x.lng}?q=${x.lat},${x.lng}(${encodeURIComponent(x.name)})`);
  return (
    <FlatList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }} data={items || []} keyExtractor={(x) => x.id}
      ListHeaderComponent={<View style={{ gap: 10 }}>{header}
        <Text style={{ fontSize: 20, fontWeight: '900', color: C.primary }}>Près de vous (rayon {RADII[ri]} km)</Text>
        {!items && !err && <ActivityIndicator color={C.primary} />}{!!err && <Text style={{ color: '#B3361B', fontSize: 15 }}>{err}</Text>}</View>}
      ListEmptyComponent={items && !err ? <Text style={{ color: C.muted, fontSize: 16 }}>Aucune adresse trouvée dans ce rayon. Élargissez la zone : la carte OpenStreetMap n’est pas toujours complète en Tunisie.</Text> : null}
      ListFooterComponent={<View style={{ gap: 8 }}><Btn kind="ghost" title="Élargir la zone" disabled={ri === 2} onPress={() => setRi(ri + 1)} />
        <Text style={{ color: C.muted, fontSize: 13 }}>Données © contributeurs OpenStreetMap. Vérifiez les horaires par téléphone.</Text></View>}
      renderItem={({ item: x }) => (
        <View style={{ backgroundColor: C.card, borderRadius: 18, padding: 16, gap: 8, borderWidth: 1, borderColor: C.border }}>
          <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{x.name}</Text>
          <Text style={{ color: C.muted }}>{x.km.toFixed(1)} km{x.address ? ' · ' + x.address : ''}</Text>
          {!!x.hours && <Text style={{ color: C.muted }}>{x.hours}</Text>}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn style={{ flex: 1 }} title={x.phone ? 'Appeler' : 'Pas de numéro'} disabled={!x.phone} onPress={() => call(x.phone)} />
            <Btn style={{ flex: 1 }} kind="ghost" title="Itinéraire" onPress={() => go(x)} /></View>
        </View>)} />);
}
