import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Prezentacja 1 — pierwszy slajd wprowadzenia przed quizem. */
export default function Presentation1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Prezentacja 1</Text>
      <Button title="Dalej" onPress={() => router.push('/presentation-2')} />
    </View>
  );
}
