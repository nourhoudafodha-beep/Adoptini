import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Btn } from '../ui';
import { Pulse } from '../components/Cute';
const MAX = 30;
const chip = { backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 };
export default function ReelCamera({ navigation }) {
  const ins = useSafeAreaInsets();
  const cam = useRef(null);
  const [cp, askC] = useCameraPermissions();
  const [mp, askM] = useMicrophonePermissions();
  const [facing, setFacing] = useState('back');
  const [rec, setRec] = useState(false);
  const [secs, setSecs] = useState(0);
  useEffect(() => { if (!rec) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  if (!cp || !mp) return <View style={{ flex: 1, backgroundColor: '#000' }} />;
  if (!cp.granted || !mp.granted) return (
    <View style={{ flex: 1, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 }}>
      <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>Adoptini a besoin de la caméra et du micro pour filmer votre reel.</Text>
      <Btn title="Autoriser" onPress={async () => { await askC(); await askM(); }} /><Btn kind="ghost" title="Retour" onPress={() => navigation.goBack()} /></View>);
  const toggle = async () => {
    if (rec) return cam.current?.stopRecording();
    setSecs(0); setRec(true);
    try { const v = await cam.current.recordAsync({ maxDuration: MAX }); setRec(false); if (v?.uri) navigation.replace('ReelNew', { uri: v.uri }); } catch (e) { setRec(false); }
  };
  const gallery = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['videos'], quality: 0.5 });
    if (r.canceled) return;
    if ((r.assets[0].duration || 0) > 60000) return Alert.alert('Vidéo trop longue', 'Choisissez une vidéo de 60 secondes maximum.');
    navigation.replace('ReelNew', { uri: r.assets[0].uri });
  };
  const btn = (<View style={{ width: 86, height: 86, borderRadius: 43, borderWidth: 5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ width: rec ? 34 : 64, height: rec ? 34 : 64, borderRadius: rec ? 8 : 32, backgroundColor: '#E5484D' }} /></View>);
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <CameraView ref={cam} style={{ flex: 1 }} facing={facing} mode="video" />
      <View style={{ position: 'absolute', top: ins.top + 8, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Pressable onPress={() => navigation.goBack()} style={chip}><Text style={{ color: '#fff', fontWeight: '900' }}>✕</Text></Pressable>
        <View style={chip}><Text style={{ color: '#fff', fontWeight: '900' }}>{rec ? '🔴 ' : ''}0:{String(secs).padStart(2, '0')} / 0:{MAX}</Text></View>
        <Pressable onPress={() => setFacing(facing === 'back' ? 'front' : 'back')} style={chip}><Text style={{ fontSize: 18 }}>🔄</Text></Pressable></View>
      <View style={{ position: 'absolute', bottom: ins.bottom + 24, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>
        <Pressable onPress={gallery} disabled={rec} style={chip}><Text style={{ color: '#fff', fontWeight: '800' }}>🖼 Galerie</Text></Pressable>
        <Pressable onPress={toggle}>{rec ? <Pulse>{btn}</Pulse> : btn}</Pressable>
        <View style={{ width: 90 }} /></View>
    </View>);
}
