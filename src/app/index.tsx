import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>Witaj w RELME</Text>
      <Text style={{ color: 'gray', textAlign: 'center', paddingHorizontal: 40 }}>
        Odkryj swoją ścieżkę rozwoju
      </Text>
      <View style={{ gap: 15, marginTop: 20 }}>
        <Button title="Rozpocznij" onPress={() => router.push('/presentation-1')} />
        <Button title="Mam już konto (Logowanie)" onPress={() => router.push('/login')} />
      </View>
    </View>
  );
}
