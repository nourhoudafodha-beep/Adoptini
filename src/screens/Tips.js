import { SectionList, Text, View } from 'react-native';
import { C } from '../theme';
import { TIPS } from '../data/tips';
export default function Tips() {
  return (
    <SectionList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 10 }} sections={TIPS} keyExtractor={(i) => i.title}
      renderSectionHeader={({ section }) => <Text style={{ fontSize: 22, fontWeight: '900', color: C.primary, marginTop: 10 }}>{section.title}</Text>}
      renderItem={({ item }) => (
        <View style={{ backgroundColor: C.card, borderRadius: 18, padding: 16, gap: 6, borderWidth: 1, borderColor: C.border }}>
          <Text style={{ fontSize: 18, fontWeight: '800', color: C.text }}>{item.title}</Text>
          <Text style={{ fontSize: 16, lineHeight: 23, color: C.text }}>{item.body}</Text></View>)}
      ListFooterComponent={<Text style={{ color: C.muted, marginTop: 12 }}>Ces conseils ne remplacent pas l’avis d’un vétérinaire.</Text>} />);
}
