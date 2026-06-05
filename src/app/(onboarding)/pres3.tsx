import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pres3() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Prezentacja wartości 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={() => router.push('/pres4')} />
      </View>
    </View>
  );
}
