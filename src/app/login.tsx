import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Logowanie</Text>
      <Button title="Zaloguj -> Dashboard" onPress={() => router.replace('/dashboard')} />
    </View>
  );
}
