import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Profile2() {
  const router = useRouter();
  
  const finishProfile = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/pres1');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Uzupełnianie profilu 2</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Wstecz" onPress={() => router.back()} />
        <Button title="Dalej" onPress={finishProfile} />
      </View>
    </View>
  );
}
