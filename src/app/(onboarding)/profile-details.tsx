import { useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useProfileForm } from '../../hooks/useProfileForm';

// Kolory jak w quizie (QuizChoiceButton / QuizProgressBar).
const ACCENT = '#208AEF';
const TEXT = '#1A1A1A';
const TEXT_MUTED = '#60646C';
const BORDER = '#D0D0D0';
const ERROR = '#D93025';

const GENDERS = [
  { value: 'male', label: 'Mężczyzna' },
  { value: 'female', label: 'Kobieta' },
] as const;

/**
 * Pressable z wyglądem na wewnętrznym View. NativeWind 4 gubi `style`
 * podane jako funkcja ({ pressed }) => ..., przez co kafelki traciły tło.
 */
function Tile({
  onPress,
  style,
  children,
  selected,
  grow,
}: {
  onPress: () => void;
  style: StyleProp<ViewStyle>;
  children: React.ReactNode;
  selected?: boolean;
  /** Rozciąga kafelek w rzędzie (flex: 1). */
  grow?: boolean;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      accessibilityRole={selected === undefined ? 'button' : 'radio'}
      accessibilityState={selected === undefined ? undefined : { selected }}
      style={grow ? styles.tileWrapper : undefined}
    >
      <View style={[style, pressed && styles.pressed]}>{children}</View>
    </Pressable>
  );
}

const getEighteenYearsAgo = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date;
};

/** YYYY-MM-DD w czasie lokalnym (toISOString przesuwa datę o strefę czasową). */
const toDateString = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Parsuje YYYY-MM-DD jako lokalną datę (new Date('YYYY-MM-DD') bierze UTC). */
const fromDateString = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const formatDisplayDate = (d: Date) =>
  d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Uzupełnianie profilu — krok 2: Data urodzenia + Płeć.
 *
 * Kolory są ustawione na sztywno (jasny motyw), bo przy ciemnym trybie iOS
 * systemowy picker daty dostawał biały tekst na białym tle.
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
    initialProfile?.date_of_birth ? fromDateString(initialProfile.date_of_birth) : maxDate,
  );
  // Android: systemowy dialog otwierany po kliknięciu pola. iOS: koło zawsze widoczne.
  const [showAndroidPicker, setShowAndroidPicker] = useState(false);

  const handleDateChange = (_event: unknown, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowAndroidPicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  const handleSubmit = async () => {
    const success = await submitStep2(gender, toDateString(dob));
    if (success) {
      // Profil kompletny — nawiguj do prezentacji planów
      if (router.canDismiss()) router.dismissAll();
      router.replace('/plan-intro-1');
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.step}>Krok 2 z 2</Text>
      <Text style={styles.title}>Szczegóły</Text>

      {/* ── Data urodzenia ── */}
      <Text style={styles.label}>Data urodzenia</Text>
      {Platform.OS === 'ios' ? (
        <View style={[styles.card, errors.date_of_birth && styles.cardError]}>
          <DateTimePicker
            value={dob}
            mode="date"
            display="spinner"
            locale="pl-PL"
            themeVariant="light"
            textColor={TEXT}
            maximumDate={maxDate}
            onChange={handleDateChange}
            style={styles.iosPicker}
          />
        </View>
      ) : (
        <>
          <Tile
            onPress={() => setShowAndroidPicker(true)}
            style={[styles.card, styles.dateField, errors.date_of_birth && styles.cardError]}
          >
            <Text style={styles.dateText}>{formatDisplayDate(dob)}</Text>
          </Tile>
          {showAndroidPicker && (
            <DateTimePicker
              value={dob}
              mode="date"
              display="default"
              maximumDate={maxDate}
              onChange={handleDateChange}
            />
          )}
        </>
      )}
      {errors.date_of_birth && <Text style={styles.errorText}>{errors.date_of_birth}</Text>}

      {/* ── Płeć ── */}
      <Text style={styles.label}>Płeć</Text>
      <View style={styles.genderRow}>
        {GENDERS.map(({ value, label }) => {
          const selected = gender === value;
          return (
            <Tile
              key={value}
              onPress={() => setGender(value)}
              selected={selected}
              grow
              style={[styles.genderOption, selected && styles.genderOptionSelected]}
            >
              <Text style={[styles.genderText, selected && styles.genderTextSelected]}>
                {label}
              </Text>
            </Tile>
          );
        })}
      </View>
      {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}

      {errors.form && <Text style={styles.errorText}>{errors.form}</Text>}

      {/* ── Nawigacja ── */}
      {isLoading ? (
        <ActivityIndicator size="large" color={ACCENT} style={styles.loader} />
      ) : (
        <View style={styles.actions}>
          <Tile onPress={() => router.back()} grow style={[styles.button, styles.buttonSecondary]}>
            <Text style={styles.buttonSecondaryText}>Wróć</Text>
          </Tile>
          <Tile onPress={handleSubmit} grow style={[styles.button, styles.buttonPrimary]}>
            <Text style={styles.buttonPrimaryText}>Dalej</Text>
          </Tile>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  step: {
    color: ACCENT,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    color: TEXT,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  label: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  card: {
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: '#FAFAFA',
    overflow: 'hidden',
  },
  cardError: {
    borderColor: ERROR,
  },
  iosPicker: {
    height: 180,
  },
  dateField: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  dateText: {
    color: TEXT,
    fontSize: 16,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  tileWrapper: {
    flex: 1,
  },
  genderOption: {
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  genderOptionSelected: {
    borderColor: ACCENT,
    backgroundColor: ACCENT,
  },
  genderText: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '500',
  },
  genderTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  errorText: {
    color: ERROR,
    fontSize: 13,
    marginTop: 6,
  },
  loader: {
    marginTop: 32,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: ACCENT,
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: '#F0F0F3',
  },
  buttonSecondaryText: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
});
