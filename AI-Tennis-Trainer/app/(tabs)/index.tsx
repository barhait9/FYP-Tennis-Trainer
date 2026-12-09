import { StyleSheet, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { colours } from '../../constants/colours'
import { PracticeButtons, Weekday } from '../../components/ui/PracticeButtons'

const Home = () => {
  const [practiceDays, setPracticeDays] = React.useState<Weekday[]>([]);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.sectionHeading}>Serve Practice Days</Text>
      <PracticeButtons selected={practiceDays} onChange={setPracticeDays} />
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
})