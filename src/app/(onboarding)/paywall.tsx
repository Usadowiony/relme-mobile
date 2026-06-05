import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Paywall() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>8. Ekran Sprzedażowy (Wybór planu)</Text>
      <Button title="Wybierz Premium -> Płatność" onPress={() => router.push('/premium')} />
      <Button title="Kontynuuj za darmo -> Darmowy moduł" onPress={() => router.replace('/free-module')} />
    </View>
  );
}
