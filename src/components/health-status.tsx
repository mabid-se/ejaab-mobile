import { useTheme } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import messages from '@/messages/en.json';

type HealthStatusProps = {
  status?: string;
  errorMessage?: string;
  isFetching: boolean;
  onRetry: () => void;
};

const HealthStatus = ({ status, errorMessage, isFetching, onRetry }: HealthStatusProps) => {
  const { colors } = useTheme();
  const textStyle = [styles.text, { color: colors.text }];

  if (isFetching) {
    return <Text style={textStyle}>{messages.home.checking}</Text>;
  }

  if (!errorMessage) {
    return <Text style={textStyle}>{status}</Text>;
  }

  return (
    <View style={styles.error}>
      <Text accessibilityRole="alert" style={textStyle}>
        {errorMessage}
      </Text>
      <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}>
        <Text style={textStyle}>{messages.home.retry}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  text: { fontSize: 16, textAlign: 'center' },
  error: { alignItems: 'center', gap: Spacing.two },
  button: {
    minHeight: 48,
    minWidth: 48,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
  },
});

export default HealthStatus;
