import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function OTPChoice() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Wybór: Weryfikacja e-mail</Text>
      <Button title="Zweryfikuj email teraz" onPress={() => router.push('/email-verify')} />
      <Button title="Zrób to potem -> Profil" onPress={() => router.replace('/profile1')} />
    </View>
  );
}
