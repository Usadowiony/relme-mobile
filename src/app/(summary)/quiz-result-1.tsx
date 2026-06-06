import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Wynik quizu — slajd 1. */
export default function QuizResult1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Wynik Quizu — Slajd 1</Text>
      <Button title="Dalej" onPress={() => router.push('/quiz-result-2')} />
    </View>
  );
}
