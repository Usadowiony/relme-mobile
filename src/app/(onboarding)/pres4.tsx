import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pres4() {
  const router = useRouter();

  const handleSelection = (route: '/free-module' | '/premium') => {
    if (router.canDismiss()) router.dismissAll();
    router.replace(route);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Prezentacja wartości 4</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Button title="Rozpocznij wersję darmową" onPress={() => handleSelection('/free-module')} />
        <Button title="Odblokuj pełny dostęp" onPress={() => handleSelection('/premium')} color="green" />
      </View>
    </View>
  );
}
