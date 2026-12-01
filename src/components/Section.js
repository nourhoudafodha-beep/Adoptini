import { Pressable, Text, View } from 'react-native';
import { C } from '../theme';
export default function Section({ emoji, title, onMore, children }) {
  return (
    <View style={{ marginTop: 24 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 10 }}>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: '900', color: C.text }}>{emoji} {title}</Text>
        {onMore && <Pressable onPress={onMore} hitSlop={12}><Text style={{ color: C.primary, fontWeight: '800', fontSize: 15 }}>Voir tout ›</Text></Pressable>}
      </View>
      {children}
    </View>);
}
