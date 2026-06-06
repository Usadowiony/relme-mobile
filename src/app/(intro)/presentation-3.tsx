import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

/** Prezentacja 3 — ostatni slajd przed quizem. */
export default function Presentation3() {
  const router = useRouter();

  const startQuiz = () => {
    // Czyścimy historię — użytkownik nie cofnie się do prezentacji
    if (router.canDismiss()) router.dismissAll();
    router.replace('/quiz');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Prezentacja 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Rozpocznij ankietę" onPress={startQuiz} color="green" />
      </View>
    </View>
  );
}
