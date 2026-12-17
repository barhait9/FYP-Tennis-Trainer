import { StyleSheet, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colours } from '../constants/colours'

const Recording = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>New recording</Text>
    </SafeAreaView>
  )
}

export default Recording

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: colours.background,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colours.neonGreen,
  },
})