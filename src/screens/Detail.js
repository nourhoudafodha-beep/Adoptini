import { useEffect, useState } from 'react';
import { Alert, Image, Linking, ScrollView, Text, TextInput, View } from 'react-native';
import { addDoc, arrayUnion, collection, deleteDoc, doc, getDoc, onSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { C } from '../theme';
import { Badge, Btn, when } from '../ui';
import { Stepper, Timeline, dur, histOf } from '../components/Tracking';
const field = { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 14, padding: 12, fontSize: 16, color: C.text };
const h2 = { fontSize: 19, fontWeight: '900', color: C.primary, marginTop: 6 };
export default function Detail({ route, navigation }) {
  const { id } = route.params;
  const me = auth.currentUser;
  const who = me.displayName || 'Bénévole';
  const [r, setR] = useState(null);
  const [health, setHealth] = useState('');
  const [chara, setChara] = useState('');
  const [note, setNote] = useState('');
  useEffect(() => onSnapshot(doc(db, 'reports', id), (s) => {
    if (!s.exists()) return setR(null);
    const d = { id: s.id, ...s.data() };
    setR(d); setHealth((h) => h || d.health || ''); setChara((c) => c || d.character || '');
  }), [id]);
  if (!r) return <Text style={{ padding: 24, color: C.muted }}>Chargement…</Text>;
  const ref = doc(db, 'reports', id);
  const fail = () => Alert.alert('Action impossible', 'Cet animal vient peut-être d’être pris en charge par quelqu’un d’autre, ou la connexion a échoué.');
  const entry = (kind, status, text) => ({ kind, status, name: who, at: Date.now(), ...(text ? { note: text } : {}) });
  const run = (p, e) => updateDoc(ref, { ...p, ...(e ? { history: arrayUnion(e) } : {}) }).catch(fail);
  const take = async () => { const u = await getDoc(doc(db, 'users', me.uid));
    run({ status: 'pris en charge', handlerId: me.uid, handlerName: who, handlerContact: u.data()?.phone || '' }, entry('status', 'pris en charge')); };
  const release = () => Alert.alert('Libérer l’animal', 'Il redeviendra « signalé » pour que quelqu’un d’autre le prenne en charge.', [{ text: 'Annuler' },
    { text: 'Libérer', style: 'destructive', onPress: () => run({ status: 'signalé', handlerId: '', handlerName: '', handlerContact: '' }, entry('release', 'signalé')) }]);
  const addNote = () => { if (!note.trim()) return; run({}, entry('note', r.status, note.trim())); setNote(''); };
  const abuse = () => Alert.alert('Signaler un abus', 'Ce signalement est faux, en double ou choquant ?', [{ text: 'Annuler' },
    { text: 'Signaler', onPress: () => addDoc(collection(db, 'abuses'), { reportId: id, reporterId: me.uid, createdAt: serverTimestamp() }).then(() => Alert.alert('Merci', 'Votre alerte est enregistrée.')).catch(fail) }]);
  const del = () => Alert.alert('Supprimer', 'Supprimer définitivement ce signalement ?', [{ text: 'Annuler' },
    { text: 'Supprimer', style: 'destructive', onPress: () => deleteDoc(ref).then(() => navigation.goBack()).catch(fail) }]);
  const mine = r.handlerId === me.uid, author = r.authorId === me.uid, hist = histOf(r);
  const took = hist.find((e) => e.kind === 'status' && e.status === 'pris en charge');
  const delay = took ? { t: 'Pris en charge en ' + dur(hist[0].at, took.at), c: C.primary, e: '⏱️' }
    : r.status === 'signalé' ? { t: 'En attente de prise en charge depuis ' + dur(hist[0].at, Date.now()), c: Date.now() - hist[0].at > 864e5 ? '#B3361B' : '#B7791F', e: '⏳' } : null;
  const line = (t, v) => !!v && <Text style={{ fontSize: 16, color: C.text }}><Text style={{ fontWeight: '800' }}>{t} : </Text>{v}</Text>;
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <Image source={{ uri: r.photo }} style={{ height: 260, borderRadius: 24, backgroundColor: C.border }} />
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Badge status={r.status} /><Text style={{ fontSize: 18, fontWeight: '800', color: C.text }}>{r.state}</Text><Text style={{ color: C.muted }}>{when(r)}</Text></View>
      {delay && <View style={{ backgroundColor: delay.c + '22', borderRadius: 16, padding: 12 }}><Text style={{ color: delay.c, fontWeight: '800', fontSize: 15 }}>{delay.e} {delay.t}</Text></View>}
      <View style={{ backgroundColor: C.card, borderRadius: 22, padding: 14, borderWidth: 1, borderColor: C.border }}><Stepper status={r.status} /></View>
      {!!r.description && <Text style={{ fontSize: 17, color: C.text }}>{r.description}</Text>}
      {line('Santé', r.health)}{line('Caractère', r.character)}
      {!!r.handlerName && <Text style={{ fontSize: 16, color: C.text }}>🤝 Pris en charge par {r.handlerName}</Text>}
      {r.status === 'signalé' && <Btn kind="accent" icon="🤝" title="Je prends en charge" onPress={take} />}
      {mine && r.status === 'pris en charge' && <Btn icon="🩺" title="Marquer comme soigné" onPress={() => run({ status: 'soigné' }, entry('status', 'soigné'))} />}
      {mine && r.status === 'soigné' && <Btn icon="🏠" title="Marquer comme adopté" onPress={() => run({ status: 'adopté' }, entry('status', 'adopté'))} />}
      {mine && r.status !== 'adopté' && <Btn kind="ghost" icon="↩️" title="Je ne peux plus m’en occuper" onPress={release} />}
      {!!r.handlerContact && <Btn kind="ghost" icon="📞" title="Contacter le responsable" onPress={() => Linking.openURL('tel:' + r.handlerContact)} />}
      <Text style={h2}>Historique du suivi</Text>
      <Timeline items={hist} />
      {(mine || author) && (<View style={{ gap: 8 }}>
        <TextInput style={field} placeholder="Ajouter une note (ex. vacciné, mangé, visite chez le véto…)" value={note} maxLength={200} onChangeText={setNote} />
        <Btn kind="ghost" icon="📝" title="Ajouter à l’historique" onPress={addNote} />
        {r.status !== 'adopté' && <>
          <TextInput style={field} placeholder="Santé (vacciné, stérilisé, blessures…)" value={health} maxLength={300} onChangeText={setHealth} />
          <TextInput style={field} placeholder="Caractère (doux, craintif, bon avec les enfants…)" value={chara} maxLength={300} onChangeText={setChara} />
          <Btn kind="ghost" title="Enregistrer la fiche" onPress={() => run({ health: health.trim(), character: chara.trim() })} /></>}</View>)}
      {r.status !== 'adopté' && <Btn kind="ghost" icon="🩺" title="Trouver un vétérinaire" onPress={() => navigation.navigate('Vets')} />}
      {author ? <Btn kind="ghost" title="Supprimer mon signalement" onPress={del} /> : <Btn kind="ghost" title="Signaler un abus" onPress={abuse} />}
    </ScrollView>);
}
