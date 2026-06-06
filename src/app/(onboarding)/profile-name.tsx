import { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfileForm } from '../../hooks/useProfileForm';
import { useAuthStore } from '../../store/authStore';

/**
 * Uzupełnianie profilu — krok 1: Imię i Nazwisko.
 *
 * Podpowiada dane z Google (user_metadata) jeśli dostępne.
 */
export default function ProfileName() {
  const router = useRouter();
  const { initialProfile, isLoading, errors, submitStep1 } = useProfileForm();
  const user = useAuthStore((s) => s.user);

  // Pre-fill z Google metadata lub istniejącego profilu
  const googleMeta = user?.user_metadata;
  const defaultFirst =
    initialProfile?.first_name ||
    googleMeta?.given_name ||
    googleMeta?.full_name?.split(' ')[0] ||
    '';
  const defaultLast =
    initialProfile?.last_name ||
    googleMeta?.family_name ||
    googleMeta?.full_name?.split(' ').slice(1).join(' ') ||
    '';

  const [firstName, setFirstName] = useState(defaultFirst);
  const [lastName, setLastName] = useState(defaultLast);

  const handleNext = async () => {
    const success = await submitStep1(firstName.trim(), lastName.trim());
    if (success) {
      router.push('/profile-details');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', gap: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Krok 1: Twoje dane</Text>

      <Text>Imię</Text>
      <TextInput
        value={firstName}
        onChangeText={setFirstName}
        placeholder="Jan"
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          borderColor: errors.first_name ? 'red' : 'gray',
        }}
      />
      {errors.first_name && <Text style={{ color: 'red', fontSize: 12 }}>{errors.first_name}</Text>}

      <Text>Nazwisko</Text>
      <TextInput
        value={lastName}
        onChangeText={setLastName}
        placeholder="Kowalski"
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          borderColor: errors.last_name ? 'red' : 'gray',
        }}
      />
      {errors.last_name && <Text style={{ color: 'red', fontSize: 12 }}>{errors.last_name}</Text>}

      {errors.form && <Text style={{ color: 'red' }}>{errors.form}</Text>}

      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Dalej" onPress={handleNext} />
      )}
    </View>
  );
}
