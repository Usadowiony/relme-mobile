import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Premium() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>9B. Bramka Płatności Premium</Text>
      <Button title="Zapłacono -> Przejdź na platformę" onPress={() => router.replace('/dashboard')} />
    </View>
  );
}
