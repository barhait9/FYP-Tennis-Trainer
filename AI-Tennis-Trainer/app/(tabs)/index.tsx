import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { colours } from "../../constants/colours";
import { PracticeButtons, Weekday } from "../../components/ui/PracticeButtons";
import { Card } from "../../components/ui/Card";
import { StreakBadge } from "../../components/ui/StreakBadge";
import { AccuracyChart } from "../../components/ui/AccuracyChart";

const Home = () => {
  const [practiceDays, setPracticeDays] = React.useState<Weekday[]>([]);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.sectionHeading}>Serve Practice Days</Text>
      <PracticeButtons
        style={styles.practiceButtonsContainer}
        selected={practiceDays}
        onChange={setPracticeDays}
      />

      <Card style={{ flex: 1, marginBottom: 16 }}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.accountOverviewTitle}>Account Overview</Text>
            <Text style={styles.accountOverviewSubtitle}>
              Serve accuracy and streak
            </Text>
          </View>
          <View style={styles.streakBadge}>
            <StreakBadge days={5} />
          </View>
        </View>

        <Card style={{ flex: 1, marginTop: 16 }}>
          <Text style={styles.accuracyChartTitle}>Serve Accuracy over time</Text>
          <Text style={styles.accuracyChartSubtitle}>Last 7 days</Text>
          <AccuracyChart
            data={[75, 80, 85, 90, 95, 92, 96]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        </Card>

        <View style={styles.smallCardsRow}>
          <Card style={{ flex: 1 }}>
            <Text style={styles.smallCardLabel}>Avg Accuracy</Text>
            <Text style={styles.smallCardValue}>81%</Text>
            <Text style={{ color: colours.neonGreen }}>+4% this week</Text>
          </Card>
          <Card style={{ flex: 1 }}>
            <Text style={styles.smallCardLabel}>Best session</Text>
            <Text style={styles.smallCardValue}>92%</Text>
            <Text style={styles.smallCardLabel}>3 days ago</Text>
          </Card>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Recordings Sent</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>18</Text>
            <Text style={styles.statLabel}>Past week</Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.stat, styles.statRight]}>
            <Text style={styles.statValue}>248</Text>
            <Text style={styles.statLabel}>All-Time</Text>
          </View>
        </View>
      </Card>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colours.background,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colours.neonGreen,
    textShadowColor: colours.neonGreen,
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 25,
    marginTop: 12,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: "600",
    color: colours.neonGreen,
    marginBottom: 3,
  },
  practiceButtonsContainer: {
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  accountOverviewTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colours.text,
  },
  accountOverviewSubtitle: {
    fontSize: 15,
    fontWeight: "400",
    color: colours.lightGrey,
    marginTop: 4,
  },
  headerText: {
    paddingRight: 8,
  },
  streakBadge: {
    paddingTop: 8,
  },
  accuracyChartTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colours.text,
    marginBottom: 2,
  },
  accuracyChartSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: colours.lightGrey,
    marginBottom: 12,
  },
  smallCardsRow: {
    marginTop: 16,
    flexDirection: "row",
    gap: 12,
  },
  smallCardLabel: {
    color: colours.lightGrey,
  },
  smallCardValue: {
    color: colours.text,
    fontWeight: "600",
    fontSize: 18,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colours.text,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
  },
  stat: {
    flex: 1,
  },
  statRight: {
    paddingLeft: 20,
  },
  divider: {
    width: 1,
    backgroundColor: "#2C2C2E",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: colours.text,
  },
  statLabel: {
    fontSize: 14,
    color: colours.lightGrey,
    marginTop: 4,
  },
});
