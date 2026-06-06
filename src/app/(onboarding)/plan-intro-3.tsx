import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Prezentacja planu — slajd 3 (ostatni przed wyborem). */
export default function PlanIntro3() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Prezentacja planu 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={() => router.push('/choose-plan')} />
      </View>
    </View>
  );
}
