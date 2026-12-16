import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { CLOUDINARY } from '../config';
import { C } from '../theme';
import { Btn } from '../ui';
export default function ReelNew({ route, navigation }) {
  const { uri } = route.params;
  const player = useVideoPlayer(uri, (p) => { p.loop = true; p.play(); });
  const [caption, setCaption] = useState('');
  const [busy, setBusy] = useState(false);
  const ok = !!CLOUDINARY.cloud && !!CLOUDINARY.preset;
  const publish = async () => {
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('file', { uri, name: 'reel.mp4', type: 'video/mp4' }); fd.append('upload_preset', CLOUDINARY.preset);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY.cloud}/video/upload`, { method: 'POST', body: fd });
      const j = await res.json(); if (!j.secure_url) throw new Error('upload');
      await addDoc(collection(db, 'reels'), { authorId: auth.currentUser.uid, authorName: auth.currentUser.displayName || 'anonyme',
        caption: caption.trim(), videoUrl: j.secure_url, likes: [], createdAt: serverTimestamp() });
      navigation.goBack();
    } catch (e) { Alert.alert('Publication impossible', 'Vérifiez votre connexion et la configuration Cloudinary (src/config.js).'); }
    setBusy(false);
  };
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <VideoView player={player} contentFit="cover" nativeControls style={{ height: 420, borderRadius: 24, backgroundColor: '#000' }} />
      <TextInput value={caption} onChangeText={setCaption} multiline maxLength={300} placeholder="Racontez l’histoire : adoption, sauvetage, conseil… #adoptini"
        style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 16, padding: 14, fontSize: 16, minHeight: 80 }} />
      {!ok && <Text style={{ color: '#B3361B' }}>L’envoi est désactivé : remplissez src/config.js (compte gratuit Cloudinary).</Text>}
      <Btn kind="accent" icon="🚀" title={busy ? 'Publication…' : 'Publier le reel'} disabled={!ok || busy} onPress={publish} />
      <Btn kind="ghost" title="Refaire la vidéo" onPress={() => navigation.replace('ReelCamera')} />
    </ScrollView>);
}
