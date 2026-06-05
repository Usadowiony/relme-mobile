import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>1. Ekran Powitalny</Text>
      <Button title="Rozpocznij" onPress={() => router.push('/step1')} />
      <Button title="Mam już konto (Logowanie)" onPress={() => router.push('/login')} />
    </View>
  );
}
