import { StyleSheet, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { colours } from '../../constants/colours'

const Reports = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Reports</Text>
    </SafeAreaView>
  )
}

export default Reports

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colours.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colours.neonGreen,
  },
})