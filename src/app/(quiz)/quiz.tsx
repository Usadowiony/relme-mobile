import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Quiz() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>2. Pytania Quizu</Text>
      <Button title="Zakończ -> Rejestracja" onPress={() => router.replace('/register')} />
    </View>
  );
}
