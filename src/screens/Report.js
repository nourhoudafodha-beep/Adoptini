import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as Location from 'expo-location';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { C, STATES } from '../theme';
import { Btn } from '../ui';
import { Bounce, Hearts } from '../components/Cute';
export default function Report({ navigation }) {
  const [photo, setPhoto] = useState(null); // base64 compressé
  const [state, setState] = useState(null);
  const [pos, setPos] = useState(null);
  const [desc, setDesc] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => { (async () => {
    const p = await Location.requestForegroundPermissionsAsync();
    if (!p.granted) return Alert.alert('Position refusée', 'Autorisez la localisation pour signaler un animal.');
    const l = await Location.getCurrentPositionAsync({}); setPos([l.coords.latitude, l.coords.longitude]); })(); }, []);
  const pick = async (camera) => {
    const perm = camera ? await ImagePicker.requestCameraPermissionsAsync() : { granted: true }; // la galerie passe par le sélecteur système, sans permission
    if (!perm.granted) return Alert.alert('Accès refusé', 'Autorisez l’accès pour ajouter une photo.');
    const r = await (camera ? ImagePicker.launchCameraAsync : ImagePicker.launchImageLibraryAsync)({ quality: 0.7 });
    if (r.canceled) return;
    const ctx = ImageManipulator.manipulate(r.assets[0].uri); ctx.resize({ width: 640 });
    const img = await (await ctx.renderAsync()).saveAsync({ compress: 0.5, format: SaveFormat.JPEG, base64: true });
    setPhoto(img.base64); };
  const send = async () => {
    setBusy(true);
    try {
      await addDoc(collection(db, 'reports'), { authorId: auth.currentUser.uid, photo: 'data:image/jpeg;base64,' + photo,
        lat: pos[0], lng: pos[1], state, description: desc.trim(), status: 'signalé', history: [{ kind: 'status', status: 'signalé', name: 'Un citoyen', at: Date.now() }], createdAt: serverTimestamp() });
      setDone(true); setBusy(false); return;
    } catch (e) { Alert.alert('Envoi impossible', 'Vérifiez votre connexion et réessayez.'); }
    setBusy(false); };
  if (done) return (<View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
    <Bounce amp={14}><Text style={{ fontSize: 72 }}>🐶</Text></Bounce>
    <Text style={{ fontSize: 22, fontWeight: '900', color: C.primary }}>Merci, signalement envoyé !</Text>
    <Hearts onEnd={() => navigation.goBack()} /></View>);
  const h = { fontSize: 19, fontWeight: '800', color: C.text };
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={h}>1. Photo de l’animal</Text>
      {photo && <Image source={{ uri: 'data:image/jpeg;base64,' + photo }} style={{ height: 220, borderRadius: 18 }} />}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Btn style={{ flex: 1 }} title="Prendre une photo" onPress={() => pick(true)} />
        <Btn style={{ flex: 1 }} kind="ghost" title="Galerie" onPress={() => pick(false)} />
      </View>
      <Text style={h}>2. État de l’animal</Text>
      {STATES.map((s) => <Btn key={s} kind={state === s ? 'primary' : 'ghost'} title={s} onPress={() => setState(s)} />)}
      <TextInput placeholder="Précisions (facultatif)" multiline maxLength={500} value={desc} onChangeText={setDesc}
        style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 14, padding: 14, fontSize: 16, minHeight: 80 }} />
      <Text style={h}>3. Envoyer</Text>
      <Text style={{ color: C.muted, fontSize: 15 }}>{pos ? 'Position GPS détectée. Seul le lieu de l’animal sera visible, jamais votre contact.' : 'Recherche de votre position…'}</Text>
      <Btn kind="accent" title={busy ? 'Envoi…' : 'Envoyer le signalement'} disabled={!photo || !state || !pos || busy} onPress={send} />
    </ScrollView>);
}
