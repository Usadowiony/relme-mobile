import { Modal, View, Text, Pressable } from 'react-native';
import { styles } from './ConfirmDialog.styles';

/**
 * Popup z treścią i dwoma przyciskami (anuluj / potwierdź), opcjonalnie
 * z trzecim, tekstowym pod spodem (`dismissLabel`). `onDismiss` = „wstecz”
 * Androida i trzeci przycisk; bez niego działają jak anuluj.
 * Wygląd przycisków na wewnętrznym View (NativeWind 4 gubi `style` jako funkcję).
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  dismissLabel,
  onDismiss = onCancel,
}: {
  visible: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  dismissLabel?: string;
  onDismiss?: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.actions}>
            <Pressable onPress={onCancel} style={styles.flex} accessibilityRole="button">
              <View style={[styles.button, styles.cancel]}>
                <Text style={styles.cancelText}>{cancelLabel}</Text>
              </View>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.flex} accessibilityRole="button">
              <View style={[styles.button, styles.confirm]}>
                <Text style={styles.confirmText}>{confirmLabel}</Text>
              </View>
            </Pressable>
          </View>

          {dismissLabel ? (
            <Pressable onPress={onDismiss} hitSlop={8} accessibilityRole="button">
              <Text style={styles.dismissText}>{dismissLabel}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
