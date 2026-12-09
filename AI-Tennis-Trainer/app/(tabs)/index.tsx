import { StyleSheet, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { colours } from '../../constants/colours'
import { PracticeButtons, Weekday } from '../../components/ui/PracticeButtons'
import { Card } from '../../components/ui/Card'

const Home = () => {
  const [practiceDays, setPracticeDays] = React.useState<Weekday[]>([]);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.sectionHeading}>Serve Practice Days</Text>
      <PracticeButtons style={styles.practiceButtonsContainer} selected={practiceDays} onChange={setPracticeDays} />
      <Card>
        <Text style={styles.accountOverviewTitle}>Account overview</Text>
        <Text style={styles.accountOverviewSubtitle}>Serve accuracy and streak</Text>
      </Card>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: colours.background,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colours.primary,
    textShadowColor: colours.primary,
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 20,
    marginTop: 12,
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '600',
    color: colours.primary,
    marginBottom: 12,
  },
  practiceButtonsContainer: {
    marginBottom: 24,
  },
  accountOverviewTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colours.text,
    marginBottom: 5,
  },
  accountOverviewSubtitle: {
    fontSize: 16,
    color: '#8A8A8A',
  },
})