import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Step3() {
  const router = useRouter();
  
  const startQuiz = () => {
    // DismissAll czyści całą historię nawigacji, a replace wgrywa quiz.
    // Dzięki temu użytkownik nie cofnie się już do Prezentacji 1, 2 ani 3.
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.replace('/quiz');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Prezentacja 3</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Rozpocznij ankietę" onPress={startQuiz} color="green" />
      </View>
    </View>
  );
}
