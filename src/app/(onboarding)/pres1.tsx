import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pres1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Prezentacja wartości 1</Text>
      <Button title="Dalej" onPress={() => router.push('/pres2')} />
    </View>
  );
}
