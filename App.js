import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase';
import { C } from './src/theme';
import Auth from './src/screens/Auth';
import Home from './src/screens/Home';
import Report from './src/screens/Report';
import Detail from './src/screens/Detail';
import Adopt from './src/screens/Adopt';
import Vets from './src/screens/Vets';
import Tips from './src/screens/Tips';
import MyReports from './src/screens/MyReports';
import Shop from './src/screens/Shop';
import Reels from './src/screens/Reels';
import ReelNew from './src/screens/ReelNew';
import ReelCamera from './src/screens/ReelCamera';
const Stack = createNativeStackNavigator();
export default function App() {
  const [user, setUser] = useState(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return <View style={{ flex: 1, justifyContent: 'center', backgroundColor: C.bg }}><ActivityIndicator size="large" color={C.primary} /></View>;
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: C.bg }, headerTintColor: C.primary, headerTitleStyle: { fontWeight: '800' }, contentStyle: { backgroundColor: C.bg } }}>
        {user ? (<>
          <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
          <Stack.Screen name="Report" component={Report} options={{ title: 'Signaler un animal' }} />
          <Stack.Screen name="Detail" component={Detail} options={{ title: 'Fiche animal' }} />
          <Stack.Screen name="Adopt" component={Adopt} options={{ title: 'Animaux à adopter' }} />
          <Stack.Screen name="Vets" component={Vets} options={{ title: 'Vétérinaires et urgences' }} />
          <Stack.Screen name="Tips" component={Tips} options={{ title: 'Conseils pratiques' }} />
          <Stack.Screen name="MyReports" component={MyReports} options={{ title: 'Mes suivis' }} />
          <Stack.Screen name="Shop" component={Shop} options={{ title: 'Boutiques pour animaux' }} />
          <Stack.Screen name="Reels" component={Reels} options={{ headerShown: false }} />
          <Stack.Screen name="ReelCamera" component={ReelCamera} options={{ headerShown: false }} />
          <Stack.Screen name="ReelNew" component={ReelNew} options={{ title: 'Publier un reel' }} />
        </>) : <Stack.Screen name="Auth" component={Auth} options={{ headerShown: false }} />}
      </Stack.Navigator>
    </NavigationContainer>);
}
