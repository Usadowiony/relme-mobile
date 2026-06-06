import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Prezentacja 2 — drugi slajd wprowadzenia przed quizem. */
export default function Presentation2() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Prezentacja 2</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={() => router.push('/presentation-3')} />
      </View>
    </View>
  );
}
