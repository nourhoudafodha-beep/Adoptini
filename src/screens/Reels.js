import { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, Linking, Pressable, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import { arrayRemove, arrayUnion, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { C } from '../theme';
import { Btn } from '../ui';
import { Bounce, Pulse } from '../components/Cute';
const okUrl = (u) => /^https:\/\/res\.cloudinary\.com\//.test(u || '');
function Reel({ r, active, h }) {
  const player = useVideoPlayer(okUrl(r.videoUrl) ? r.videoUrl : null, (p) => { p.loop = true; });
  const me = auth.currentUser.uid, liked = (r.likes || []).includes(me), mine = r.authorId === me;
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (!okUrl(r.videoUrl)) return; if (active && !paused) player.play(); else player.pause(); }, [active, paused]);
  const like = () => updateDoc(doc(db, 'reels', r.id), { likes: liked ? arrayRemove(me) : arrayUnion(me) }).catch(() => {});
  const del = () => Alert.alert('Supprimer', 'Supprimer ce reel ?', [{ text: 'Annuler' }, { text: 'Supprimer', style: 'destructive', onPress: () => deleteDoc(doc(db, 'reels', r.id)) }]);
  const side = { alignItems: 'center', gap: 2 };
  return (
    <View style={{ height: h, backgroundColor: '#111' }}>
      {okUrl(r.videoUrl) ? (<Pressable style={{ flex: 1 }} onPress={() => setPaused(!paused)}>
        <VideoView player={player} contentFit="cover" nativeControls={false} style={{ flex: 1 }} />
        {paused && <View style={{ position: 'absolute', top: '45%', alignSelf: 'center' }}><Text style={{ fontSize: 70, color: '#fff' }}>▶</Text></View>}</Pressable>)
        : (<LinearGradient colors={[C.primary, C.accent]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 }}><Text style={{ fontSize: 72 }}>🐾</Text>
          <Btn title="Voir la vidéo" onPress={() => /^https:\/\//.test(r.link || '') && Linking.openURL(r.link)} /></LinearGradient>)}
      <LinearGradient pointerEvents="none" colors={['transparent', 'rgba(0,0,0,0.8)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, paddingBottom: 110, paddingRight: 90 }}>
        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '900' }}>@{r.authorName}</Text>
        {!!r.caption && <Text style={{ color: '#fff', fontSize: 15, marginTop: 4 }}>{r.caption}</Text>}</LinearGradient>
      <View style={{ position: 'absolute', right: 12, bottom: 130, gap: 22 }}>
        <Pressable onPress={like} style={side}><Text style={{ fontSize: 38 }}>{liked ? '❤️' : '🤍'}</Text><Text style={{ color: '#fff', fontWeight: '800' }}>{(r.likes || []).length}</Text></Pressable>
        {mine && <Pressable onPress={del} style={side}><Text style={{ fontSize: 32 }}>🗑️</Text></Pressable>}
      </View>
    </View>);
}
export default function Reels({ navigation }) {
  const ins = useSafeAreaInsets();
  const [list, setList] = useState([]);
  const [h, setH] = useState(0);
  const [idx, setIdx] = useState(0);
  const onView = useRef(({ viewableItems }) => { if (viewableItems[0]) setIdx(viewableItems[0].index); }).current;
  useEffect(() => onSnapshot(query(collection(db, 'reels'), orderBy('createdAt', 'desc')), (s) => setList(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {}), []);
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 && list.length > 0 && <FlatList data={list} keyExtractor={(r) => r.id} pagingEnabled showsVerticalScrollIndicator={false} onViewableItemsChanged={onView}
        viewabilityConfig={{ itemVisiblePercentThreshold: 80 }} getItemLayout={(_, i) => ({ length: h, offset: h * i, index: i })} windowSize={3}
        renderItem={({ item, index }) => <Reel r={item} active={index === idx} h={h} />} />}
      {list.length === 0 && (<LinearGradient colors={[C.primary, C.leaf]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 30 }}>
        <Bounce amp={16}><Text style={{ fontSize: 80 }}>🐶</Text></Bounce>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900', textAlign: 'center' }}>Aucun reel pour l’instant</Text>
        <Text style={{ color: '#FFE3EC', fontSize: 16, textAlign: 'center' }}>Soyez le premier à filmer une histoire d’adoption ou de protection des animaux !</Text></LinearGradient>)}
      <Pressable onPress={() => navigation.goBack()} style={{ position: 'absolute', top: ins.top + 8, left: 14, backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 }}>
        <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>← Reels</Text></Pressable>
      <View style={{ position: 'absolute', bottom: ins.bottom + 18, alignSelf: 'center' }}><Pulse>
        <Pressable onPress={() => navigation.navigate('ReelCamera')} style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: '#fff' }}>
          <Text style={{ fontSize: 34 }}>🎥</Text></Pressable></Pulse></View>
    </View>);
}
