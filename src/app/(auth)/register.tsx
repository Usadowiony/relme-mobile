import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Register() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>4. Ekran Rejestracji</Text>
      <Button title="Zarejestruj -> Zobacz wyniki" onPress={() => router.replace('/result1')} />
    </View>
  );
}
