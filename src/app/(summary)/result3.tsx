import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Result3() {
  const router = useRouter();
  
  const finishSummary = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/otp-choice');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Wynik Quizu - Slajd 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={finishSummary} />
      </View>
    </View>
  );
}
