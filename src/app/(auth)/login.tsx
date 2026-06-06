import { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator } from 'react-native';
import { useLogin } from '../../hooks/useLogin';

/**
 * Ekran logowania.
 *
 * Po udanym logowaniu guard nawiguje na odpowiedni etap lejka.
 */
export default function Login() {
  const { isLoading, error, handleEmailLogin, handleGoogleLogin } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', gap: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>Logowanie</Text>

      {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}

      <Text>E-mail</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="jan@example.com"
        style={{ borderWidth: 1, padding: 10, borderRadius: 5, borderColor: 'gray' }}
      />

      <Text>Hasło</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="Twoje hasło"
        style={{ borderWidth: 1, padding: 10, borderRadius: 5, borderColor: 'gray' }}
      />

      {isLoading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <View style={{ gap: 15, marginTop: 10 }}>
          <Button title="Zaloguj" onPress={() => handleEmailLogin(email, password)} />
          <Button title="Zaloguj przez Google" onPress={handleGoogleLogin} color="#DB4437" />
        </View>
      )}
    </View>
  );
}
