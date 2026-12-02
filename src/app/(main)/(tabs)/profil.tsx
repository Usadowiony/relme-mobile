import { Pressable, Text, View } from 'react-native';
import LogOut from 'lucide-react-native/icons/log-out';
import { useLogout } from '../../../hooks/useLogout';
import { useAuthStore } from '../../../store/authStore';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { colors } from '../../../theme';
import { styles, LOGOUT_ICON } from '../../../styles/screens/profile.styles';

/** Profil – na razie tylko imię i wylogowanie (decyzja autora 01.12.2026). */
export default function ProfileScreen() {
  const { logout } = useLogout();
  const firstName = useAuthStore((s) => s.profile?.first_name);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Profil" />
      <View style={styles.body}>
        {!!firstName && <Text style={styles.greeting}>Cześć, {firstName}!</Text>}
        <Pressable onPress={logout} accessibilityRole="button">
          {({ pressed }) => (
            <View style={[styles.logout, pressed && styles.logoutPressed]}>
              <LogOut size={LOGOUT_ICON} color={colors.danger} strokeWidth={2.2} />
              <Text style={styles.logoutText}>Wyloguj się</Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}
