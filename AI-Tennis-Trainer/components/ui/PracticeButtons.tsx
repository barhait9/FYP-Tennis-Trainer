// components/PracticeButtons.tsx
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colours } from '../../constants/colours';

//Created so that it can be used later to notify the user about a training session on a specific day of the week. The days are represented as numbers, with 1 being Sunday and 7 being Saturday.
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const DAYS: { label: string; value: Weekday }[] = [
  { label: 'M', value: 2 },
  { label: 'T', value: 3 },
  { label: 'W', value: 4 },
  { label: 'T', value: 5 },
  { label: 'F', value: 6 },
  { label: 'S', value: 7 },
  { label: 'S', value: 1 },
];

type Props = {
  selected: Weekday[];
  onChange: (days: Weekday[]) => void;
};

export function PracticeButtons({ selected, onChange }: Props) {
  const toggle = (day: Weekday) => {
    onChange(
      selected.includes(day)
        ? selected.filter((d) => d !== day)
        : [...selected, day]
    );
  };

  return (
    <View style={styles.row}>
      {DAYS.map(({ label, value }) => {
        const active = selected.includes(value);
        return (
          <Pressable
            key={value}
            onPress={() => toggle(value)}
            style={[styles.day, active && styles.dayActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const GREEN = colours.primary;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  day: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B0B0B',
    borderWidth: 1,
    borderColor: '#173321',
  },
  dayActive: {
    backgroundColor: GREEN,
    borderColor: GREEN,
  },
  label: {
    color: '#8E8E93',
    fontWeight: '600',
  },
  labelActive: {
    color: '#0B1F12',
  },
});
