import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Step1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Prezentacja 1</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        {/* router.back() cofnie nas bezpiecznie do index.tsx */}
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={() => router.push('/step2')} />
      </View>
    </View>
  );
}
