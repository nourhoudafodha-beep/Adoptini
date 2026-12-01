import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { C, STATES } from '../theme';
import { Btn, Tile } from '../ui';
import { Bounce, PetWalk, Pulse, Wiggle } from '../components/Cute';
import Section from '../components/Section';
import { AdoptCard, EmptyReel, ExampleAdopt, ReelCard, StatsRow, TipCard, VetCard } from '../components/HomeCards';
import LeafletMap from '../components/LeafletMap';
import { TIPS } from '../data/tips';
import { URGENCES, VETS } from '../data/vets';
import useReels from '../useReels';
import useReports from '../useReports';
const row = { gap: 12, paddingHorizontal: 16 };
export default function Home({ navigation }) {
  const ins = useSafeAreaInsets();
  const reports = useReports();
  const reels = useReels();
  const [filter, setFilter] = useState('tous');
  const [center, setCenter] = useState(null);
  useEffect(() => { (async () => {
    let c = [36.8065, 10.1815];
    try { const p = await Location.requestForegroundPermissionsAsync();
      if (p.granted) { const l = await Location.getCurrentPositionAsync({}); c = [l.coords.latitude, l.coords.longitude]; } } catch (e) {}
    setCenter(c); })(); }, []);
  const shown = reports.filter((r) => r.status !== 'adopté' && (filter === 'tous' || r.state === filter));
  const adoptable = reports.filter((r) => r.status !== 'adopté' && (r.state === 'à adopter' || r.status === 'soigné')).slice(0, 8);
  const tips = TIPS.flatMap((s) => s.data), tip = tips[new Date().getDate() % tips.length];
  const go = (n, p) => () => navigation.navigate(n, p);
  const name = auth.currentUser?.displayName;
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <LinearGradient colors={[C.primary, C.leaf]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={{ paddingTop: ins.top + 6, paddingBottom: 14, paddingHorizontal: 16, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Bounce amp={5}><View style={{ backgroundColor: '#fff', borderRadius: 28, padding: 3 }}><Image source={require('../../assets/logo.png')} style={{ width: 46, height: 46 }} /></View></Bounce>
          <View style={{ flex: 1 }}><Text style={{ fontSize: 26, fontWeight: '900', color: '#fff' }}>Adoptini</Text>
            <Text style={{ color: '#FFE3EC', fontSize: 13 }}>Ensemble pour les animaux errants 🐾</Text></View>
          <Pressable onPress={() => signOut(auth)} style={{ padding: 10 }}><Text style={{ color: '#fff', fontWeight: '800' }}>Quitter</Text></Pressable>
        </View>
      </LinearGradient>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: ins.bottom + 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingTop: 14 }}>
          <Text style={{ fontSize: 20, fontWeight: '900', color: C.text }}>Bonjour{name ? ' ' + name : ''}</Text><Wiggle><Text style={{ fontSize: 22 }}>👋</Text></Wiggle></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, padding: 12, paddingHorizontal: 16 }}>
          {['tous', ...STATES].map((s) => (
            <Pressable key={s} onPress={() => setFilter(s)} style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: 24, backgroundColor: filter === s ? C.accent : C.card, borderWidth: 1.5, borderColor: filter === s ? C.accent : C.border }}>
              <Text style={{ fontWeight: '800', color: C.text }}>{s}</Text></Pressable>))}
        </ScrollView>
        <View style={{ height: 340, marginHorizontal: 12, borderRadius: 28, overflow: 'hidden', borderWidth: 2, borderColor: C.border }}>
          {center && <LeafletMap center={center} reports={shown} onPick={(id) => navigation.navigate('Detail', { id })} />}
          <View style={{ position: 'absolute', right: 14, bottom: 14 }}><Pulse><Btn kind="accent" icon="📸" title="Signaler" onPress={go('Report')} /></Pulse></View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, padding: 16 }}>
          <Tile icon="📋" label="Suivis" tint="#FFE0EA" onPress={go('MyReports')} />
          <Tile icon="🎬" label="Reels" tint="#FDE3CF" onPress={go('Reels')} />
          <Tile icon="🏠" label="Adopter" tint="#FFE0EA" onPress={go('Adopt')} />
          <Tile icon="🩺" label="Vétos" tint="#FDE3CF" onPress={go('Vets')} />
          <Tile icon="🛍️" label="Boutiques" tint="#FFE0EA" onPress={go('Shop')} />
          <Tile icon="💡" label="Conseils" tint="#FDE3CF" onPress={go('Tips')} />
        </ScrollView>
        <StatsRow reports={reports} />
        <Section emoji="🏠" title="Animaux à adopter" onMore={go('Adopt')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={row}>
            {adoptable.length ? adoptable.map((r) => <AdoptCard key={r.id} r={r} onPress={go('Detail', { id: r.id })} />) : <ExampleAdopt onPress={go('Adopt')} />}
          </ScrollView>
        </Section>
        <Section emoji="🩺" title="Vétérinaires et urgences" onMore={go('Vets')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={row}>
            {[...URGENCES, ...VETS.slice(0, 6)].map((v) => <VetCard key={v.name} v={v} />)}
          </ScrollView>
        </Section>
        <Section emoji="🎬" title="Reels récents" onMore={go('Reels')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={row}>
            {reels.length ? reels.map((r) => <ReelCard key={r.id} r={r} onPress={go('Reels')} />) : <EmptyReel onPress={go('Reels')} />}
          </ScrollView>
        </Section>
        <Section emoji="💡" title="Conseil du jour"><TipCard tip={tip} onPress={go('Tips')} /></Section>
        <View style={{ marginTop: 24 }}><PetWalk />
          <Text style={{ textAlign: 'center', color: C.muted, fontWeight: '700', paddingBottom: 8 }}>Merci d’aider les animaux errants 💗</Text></View>
      </ScrollView>
    </View>);
}
