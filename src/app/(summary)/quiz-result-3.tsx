import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Wynik quizu — slajd 3 (ostatni, przejście do profilu). */
export default function QuizResult3() {
  const router = useRouter();

  const goToProfile = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/profile-name');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Wynik Quizu — Slajd 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Zacznij swoją zmianę" onPress={goToProfile} color="green" />
      </View>
    </View>
  );
}
