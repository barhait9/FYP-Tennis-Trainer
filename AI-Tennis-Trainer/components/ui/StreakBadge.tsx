import { StyleSheet, Text } from 'react-native';
import { Card } from './Card';
import { colours } from '../../constants/colours';

type Props = {
  days: number;
};

export function StreakBadge({ days }: Props) {
  return (
    <Card style={styles.badge}>
      <Text style={styles.text}>
        {days}  day streak 🔥
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderColor: colours.neonGreen,
    backgroundColor: colours.forestGreen,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  text: {
    color: colours.neonGreen,
    fontWeight: '700',
    fontSize: 16,
  },
});