import { View, Text, TextInput, Button, ActivityIndicator } from 'react-native';
import { useRegister, RegisterFieldErrors } from '../../hooks/useRegister';

/**
 * Ekran rejestracji.
 *
 * Dostępny tylko dla niezalogowanych (guard blokuje zalogowanych).
 * Per-field walidacja z komunikatami pod inputami.
 */
export default function Register() {
  const {
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    isLoading, errors,
    handleEmailRegister, handleGoogleRegister,
  } = useRegister();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>Rejestracja</Text>

      {errors.general && (
        <Text style={{ color: 'red', textAlign: 'center' }}>{errors.general}</Text>
      )}

      <Text>Adres e-mail</Text>
      <TextInput
        placeholder="jan@example.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          borderColor: errors.email ? 'red' : 'gray',
        }}
      />
      {errors.email && <Text style={{ color: 'red', fontSize: 12 }}>{errors.email}</Text>}

      <Text>Hasło</Text>
      <TextInput
        placeholder="Minimum 6 znaków"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          borderColor: errors.password ? 'red' : 'gray',
        }}
      />
      {errors.password && <Text style={{ color: 'red', fontSize: 12 }}>{errors.password}</Text>}

      <Text>Powtórz hasło</Text>
      <TextInput
        placeholder="Powtórz hasło"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          borderColor: errors.confirmPassword ? 'red' : 'gray',
        }}
      />
      {errors.confirmPassword && (
        <Text style={{ color: 'red', fontSize: 12 }}>{errors.confirmPassword}</Text>
      )}

      {isLoading ? (
        <ActivityIndicator size="large" color="blue" style={{ marginTop: 10 }} />
      ) : (
        <View style={{ gap: 15, marginTop: 10 }}>
          <Button title="Zarejestruj się" onPress={handleEmailRegister} />
          <Button title="Kontynuuj z Google" onPress={handleGoogleRegister} color="#DB4437" />
        </View>
      )}
    </View>
  );
}