import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Prezentacja planu — slajd 1. */
export default function PlanIntro1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Prezentacja planu 1</Text>
      <Button title="Dalej" onPress={() => router.push('/plan-intro-2')} />
    </View>
  );
}
