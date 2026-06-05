import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Result1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Wynik Quizu - Slajd 1</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Dalej" onPress={() => router.push('/result2')} />
      </View>
    </View>
  );
}
