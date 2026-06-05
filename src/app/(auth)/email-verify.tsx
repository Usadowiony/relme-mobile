import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function EmailVerify() {
  const router = useRouter();
  
  const proceedToProfile = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/profile1');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Ekran weryfikacji e-mail</Text>
      <Button title="Zweryfikuj" onPress={proceedToProfile} />
      <Button title="Zrób to potem" onPress={proceedToProfile} />
    </View>
  );
}
