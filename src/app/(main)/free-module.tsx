import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function FreeModule() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>9A. Pierwszy darmowy moduł powitalny</Text>
      <Button title="Zakończ -> Przejdź na platformę" onPress={() => router.replace('/dashboard')} />
    </View>
  );
}
