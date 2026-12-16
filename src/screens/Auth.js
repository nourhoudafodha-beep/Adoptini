import { useState } from 'react';
import { Image, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { C } from '../theme';
import { Btn } from '../ui';
import { Bounce, FloatingPaws, PetRow } from '../components/Cute';
const input = { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 14, padding: 14, fontSize: 17, color: C.text };
export default function Auth() {
  const [signup, setSignup] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', email: '', pw: '' });
  const [err, setErr] = useState('');
  const set = (k) => (v) => setF({ ...f, [k]: v });
  const go = async () => {
    setErr('');
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return setErr('Adresse e-mail invalide.');
    if (signup && f.pw.length < 8) return setErr('Mot de passe : 8 caractères minimum.');
    if (signup && f.phone.trim() && !/^[0-9+ ]{8,15}$/.test(f.phone.trim())) return setErr('Numéro de téléphone invalide.');
    try {
      if (signup) {
        const { user } = await createUserWithEmailAndPassword(auth, f.email.trim(), f.pw);
        await updateProfile(user, { displayName: f.name.trim() });
        await setDoc(doc(db, 'users', user.uid), { phone: f.phone.trim() });
      } else await signInWithEmailAndPassword(auth, f.email.trim(), f.pw);
    } catch (e) { setErr('Connexion impossible : vérifiez l’e-mail et le mot de passe (6 caractères minimum).'); }
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <LinearGradient colors={['#FFF5F8', '#FFE3EC', '#FDD9C6']} style={StyleSheet.absoluteFill} />
      <FloatingPaws />
      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 70, gap: 12 }} keyboardShouldPersistTaps="handled">
        <Bounce amp={10}><Image source={require('../../assets/logo.png')} style={{ width: 150, height: 150, alignSelf: 'center' }} /></Bounce>
        <Text style={{ fontSize: 34, fontWeight: '900', color: C.primary, textAlign: 'center' }}>Adoptini</Text>
        <Text style={{ fontSize: 16, color: C.muted, textAlign: 'center', marginBottom: 8 }}>Signalez, soignez et faites adopter les animaux errants.</Text>
        <PetRow />
        {signup && <TextInput style={input} placeholder="Votre prénom" maxLength={40} value={f.name} onChangeText={set('name')} />}
        {signup && <TextInput style={input} placeholder="Téléphone (visible seulement si vous prenez en charge)" keyboardType="phone-pad" maxLength={15} value={f.phone} onChangeText={set('phone')} />}
        <TextInput style={input} placeholder="E-mail" autoCapitalize="none" keyboardType="email-address" maxLength={80} value={f.email} onChangeText={set('email')} />
        <TextInput style={input} placeholder="Mot de passe" secureTextEntry maxLength={64} autoCapitalize="none" value={f.pw} onChangeText={set('pw')} />
        {!!err && <Text style={{ color: '#B3361B', fontSize: 15 }}>{err}</Text>}
        <Btn title={signup ? 'Créer mon compte' : 'Se connecter'} onPress={go} />
        <Btn kind="ghost" title={signup ? 'J’ai déjà un compte' : 'Créer un compte'} onPress={() => setSignup(!signup)} />
      </ScrollView>
    </KeyboardAvoidingView>);
}
