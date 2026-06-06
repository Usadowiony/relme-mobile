import { useState } from 'react';
import { View, Text, Button, ActivityIndicator, Platform, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useProfileForm } from '../../hooks/useProfileForm';

const getEighteenYearsAgo = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date;
};

/**
 * Uzupełnianie profilu — krok 2: Data urodzenia + Płeć.
 *
 * Po udanym zapisie guard automatycznie przekieruje dalej
 * (na plan-intro-1 jeśli brak subskrypcji, lub dashboard).
 */
export default function ProfileDetails() {
  const router = useRouter();
  const { initialProfile, isLoading, errors, submitStep2 } = useProfileForm();

  const [gender, setGender] = useState(initialProfile?.gender || '');
  const maxDate = getEighteenYearsAgo();
  const [dob, setDob] = useState<Date>(
    initialProfile?.date_of_birth ? new Date(initialProfile.date_of_birth) : maxDate,
  );
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowPicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  const handleSubmit = async () => {
    const formattedDate = dob.toISOString().split('T')[0];
    const success = await submitStep2(gender, formattedDate);
    if (success) {
      // Profil kompletny — nawiguj do prezentacji planów
      if (router.canDismiss()) router.dismissAll();
      router.replace('/plan-intro-1');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', gap: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Krok 2: Szczegóły</Text>

      <Text>Data urodzenia</Text>
      <Pressable onPress={() => setShowPicker(true)}>
        <View
          style={{
            borderWidth: 1,
            padding: 15,
            borderColor: errors.date_of_birth ? 'red' : 'gray',
            borderRadius: 5,
          }}
        >
          <Text>{dob.toISOString().split('T')[0]}</Text>
        </View>
      </Pressable>

      {(showPicker || Platform.OS === 'ios') && (
        <DateTimePicker
          value={dob}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          maximumDate={maxDate}
          onChange={handleDateChange}
        />
      )}

      {Platform.OS === 'ios' && showPicker && (
        <Button title="Gotowe" onPress={() => setShowPicker(false)} />
      )}

      {errors.date_of_birth && <Text style={{ color: 'red', fontSize: 12 }}>{errors.date_of_birth}</Text>}

      <Text>Płeć</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button
          title="Mężczyzna"
          color={gender === 'male' ? 'blue' : 'gray'}
          onPress={() => setGender('male')}
        />
        <Button
          title="Kobieta"
          color={gender === 'female' ? 'blue' : 'gray'}
          onPress={() => setGender('female')}
        />
      </View>
      {errors.gender && <Text style={{ color: 'red', fontSize: 12 }}>{errors.gender}</Text>}

      {errors.form && <Text style={{ color: 'red' }}>{errors.form}</Text>}

      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View style={{ marginTop: 20, gap: 10 }}>
          <Button title="Wróć" onPress={() => router.back()} color="gray" />
          <Button title="Dalej" onPress={handleSubmit} color="green" />
        </View>
      )}
    </View>
  );
}
