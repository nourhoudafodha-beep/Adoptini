import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { C, STATES } from '../theme';
import { Btn, Tile } from '../ui';
import { Bounce, Pulse } from '../components/Cute';
import useReports from '../useReports';
import LeafletMap from '../components/LeafletMap';
export default function Home({ navigation }) {
  const ins = useSafeAreaInsets();
  const reports = useReports();
  const [filter, setFilter] = useState('tous');
  const [center, setCenter] = useState(null);
  useEffect(() => { (async () => {
    let c = [36.8065, 10.1815];
    try { const p = await Location.requestForegroundPermissionsAsync();
      if (p.granted) { const l = await Location.getCurrentPositionAsync({}); c = [l.coords.latitude, l.coords.longitude]; } } catch (e) {}
    setCenter(c); })(); }, []);
  const shown = reports.filter((r) => r.status !== 'adopté' && (filter === 'tous' || r.state === filter));
  const go = (n) => () => navigation.navigate(n);
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <LinearGradient colors={[C.primary, C.leaf]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={{ paddingTop: ins.top + 6, paddingBottom: 14, paddingHorizontal: 16, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Bounce amp={5}><View style={{ backgroundColor: '#fff', borderRadius: 28, padding: 3 }}><Image source={require('../../assets/logo.png')} style={{ width: 46, height: 46 }} /></View></Bounce>
          <View style={{ flex: 1 }}><Text style={{ fontSize: 26, fontWeight: '900', color: '#fff' }}>Adoptini</Text>
            <Text style={{ color: '#E7F3DF', fontSize: 13 }}>Ensemble pour les animaux errants 🐾</Text></View>
          <Pressable onPress={() => signOut(auth)} style={{ padding: 10 }}><Text style={{ color: '#fff', fontWeight: '800' }}>Quitter</Text></Pressable>
        </View>
      </LinearGradient>
      <View style={{ height: 58 }}><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, padding: 10 }}>
        {['tous', ...STATES].map((s) => (
          <Pressable key={s} onPress={() => setFilter(s)} style={{ paddingHorizontal: 18, justifyContent: 'center', borderRadius: 24, backgroundColor: filter === s ? C.accent : C.card, borderWidth: 1.5, borderColor: filter === s ? C.accent : C.border }}>
            <Text style={{ fontWeight: '800', color: C.text }}>{s}</Text></Pressable>))}
      </ScrollView></View>
      <View style={{ flex: 1, marginHorizontal: 12, borderRadius: 28, overflow: 'hidden', borderWidth: 2, borderColor: C.border }}>
        {center && <LeafletMap center={center} reports={shown} onPick={(id) => navigation.navigate('Detail', { id })} />}
        <View style={{ position: 'absolute', right: 14, bottom: 14 }}><Pulse><Btn kind="accent" icon="📸" title="Signaler" onPress={go('Report')} /></Pulse></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, padding: 12, paddingBottom: 12 + ins.bottom }}>
        <Tile icon="📋" label="Suivis" tint="#DDEBD5" onPress={go('MyReports')} />
        <Tile icon="🎬" label="Reels" tint="#FDE0CC" onPress={go('Reels')} />
        <Tile icon="🏠" label="Adopter" tint="#DDEBD5" onPress={go('Adopt')} />
        <Tile icon="🩺" label="Vétos" tint="#FDE0CC" onPress={go('Vets')} />
        <Tile icon="🛍️" label="Boutiques" tint="#DDEBD5" onPress={go('Shop')} />
        <Tile icon="💡" label="Conseils" tint="#FDE0CC" onPress={go('Tips')} />
      </ScrollView>
    </View>);
}
