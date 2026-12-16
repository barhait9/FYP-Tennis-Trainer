// components/ui/AccuracyChart.tsx
import { useState } from 'react';
import {
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Svg, { Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';
import { colours } from '../../constants/colours';

type Props = {
  data: number[]; // accuracy % per session, oldest first (0-100)
  labels: string[]; // one label per data point, e.g. ['Mon', 'Tue', ...]
  style?: StyleProp<ViewStyle>;
};

const CHART_HEIGHT = 140;
const PAD = 8; // keeps the line from touching the top/bottom edge

type Point = { x: number; y: number };

// Builds a smooth curve through the points using cubic bezier curves
function buildLinePath(points: Point[]) {
  if (points.length === 0) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export function AccuracyChart({ data, labels, style }: Props) {
  const [width, setWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  // Converts a percentage into a y position (0% = bottom, 100% = top)
  const toY = (value: number) =>
    PAD + (1 - value / 100) * (CHART_HEIGHT - PAD * 2);

  const points: Point[] = data.map((value, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * width : 0,
    y: toY(value),
  }));

  const linePath = buildLinePath(points);
  const last = points[points.length - 1];
  // Same line, closed off along the bottom so it can be filled
  const areaPath = last
    ? `${linePath} L ${last.x} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`
    : '';

  return (
    <View style={style}>
      {/* Chart */}
      <View style={styles.chart} onLayout={onLayout}>
        {width > 0 && (
          <Svg width={width} height={CHART_HEIGHT}>
            <Defs>
              <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colours.neonGreen} stopOpacity={0.45} />
                <Stop offset="1" stopColor={colours.neonGreen} stopOpacity={0.05} />
              </LinearGradient>
            </Defs>

            {/* Grid lines at 50% and 75% */}
            {[50, 75].map((v) => (
              <Line
                key={v}
                x1={0}
                x2={width}
                y1={toY(v)}
                y2={toY(v)}
                stroke="#FFFFFF"
                strokeOpacity={0.08}
                strokeWidth={1}
              />
            ))}

            <Path d={areaPath} fill="url(#fill)" />
            <Path
              d={linePath}
              stroke={colours.neonGreen}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
            />
          </Svg>
        )}
      </View>

      {/* Day labels */}
      <View style={styles.labelsRow}>
        {labels.map((label, i) => {
          const isLast = i === labels.length - 1;
          return (
            <Text key={i} style={[styles.label, isLast && styles.labelActive]}>
              {label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    height: CHART_HEIGHT,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  label: {
    color: colours.lightGrey,
    fontSize: 13,
  },
  labelActive: {
    color: colours.neonGreen,
    fontWeight: '700',
  },
});