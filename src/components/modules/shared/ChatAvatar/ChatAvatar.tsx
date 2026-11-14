import { View, Image } from 'react-native';
import UserRound from 'lucide-react-native/icons/user-round';
import { useAuthStore } from '../../../../store/authStore';
import { colors } from '../../../../theme';
import {
  styles,
  AVATAR_SIZE,
  PLACEHOLDER_ICON_SIZE,
  PLACEHOLDER_ICON_STROKE,
} from './ChatAvatar.styles';

// ─────────────────────────────────────────────────────────────
// Awatar rozmówcy (Messenger, Komunikat JA). Postać dobiera aplikacja
// wg płci użytkownika (nie ma jej w danych modułu).
// TYMCZASOWO (14.11.2026): w Figmie jest tylko rozmówczyni – dla
// użytkowniczki pokazujemy neutralne kółko z ikoną, do czasu awatara
// mężczyzny (docelowo postacie z Rive).
// ─────────────────────────────────────────────────────────────

const CONTACT_FEMALE = require('../../../../../assets/images/modules/messenger/contact-female.png');

export function ChatAvatar({ size = AVATAR_SIZE }: { size?: number }) {
  const userGender = useAuthStore((s) => s.profile?.gender ?? null);
  const box = { width: size, height: size, borderRadius: size / 2 };

  if (userGender === 'female') {
    return (
      <View style={[box, styles.placeholder]}>
        <UserRound
          size={Math.round(size * (PLACEHOLDER_ICON_SIZE / AVATAR_SIZE))}
          color={colors.textMuted}
          strokeWidth={PLACEHOLDER_ICON_STROKE}
          absoluteStrokeWidth
        />
      </View>
    );
  }

  return <Image source={CONTACT_FEMALE} style={box} accessibilityIgnoresInvertColors />;
}
