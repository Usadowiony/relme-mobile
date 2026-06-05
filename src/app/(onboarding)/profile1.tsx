import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Profile1() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Uzupełnianie profilu 1</Text>
      <Button title="Dalej" onPress={() => router.push('/profile2')} />
    </View>
  );
}
