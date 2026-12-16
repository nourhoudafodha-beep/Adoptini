// Stockage chiffré (Android Keystore) pour la session Firebase, à la place d'AsyncStorage.
// SecureStore limite la taille d'une valeur : on découpe donc en morceaux.
import * as SecureStore from 'expo-secure-store';
const SIZE = 1800;
const k = (key) => key.replace(/[^A-Za-z0-9._-]/g, '_');
async function removeItem(key) {
  const n = await SecureStore.getItemAsync(k(key) + '_n');
  if (n == null) return;
  for (let i = 0; i < Number(n); i++) await SecureStore.deleteItemAsync(k(key) + '_' + i);
  await SecureStore.deleteItemAsync(k(key) + '_n');
}
async function getItem(key) {
  const n = await SecureStore.getItemAsync(k(key) + '_n');
  if (n == null) return null;
  let s = '';
  for (let i = 0; i < Number(n); i++) s += (await SecureStore.getItemAsync(k(key) + '_' + i)) ?? '';
  return s;
}
async function setItem(key, value) {
  await removeItem(key);
  const parts = value.match(new RegExp('.{1,' + SIZE + '}', 'gs')) || [''];
  for (let i = 0; i < parts.length; i++) await SecureStore.setItemAsync(k(key) + '_' + i, parts[i]);
  await SecureStore.setItemAsync(k(key) + '_n', String(parts.length));
}
export default { getItem, setItem, removeItem };
