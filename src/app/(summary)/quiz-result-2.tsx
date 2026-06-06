import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Wynik quizu — slajd 2. */
export default function QuizResult2() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Wynik Quizu — Slajd 2</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={() => router.push('/quiz-result-3')} />
      </View>
    </View>
  );
}
