import { Pressable, StyleSheet, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Svg, { Path } from 'react-native-svg'
import React from 'react'
import { colours } from '../../constants/colours'
import { Card } from '../../components/ui/Card'

const PlusIcon = ({ size = 24, color = colours.text }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" style={styles.icon}>
    <Path
      d="M12 5v14M5 12h14"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
)

const Record = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Record</Text>
      <Card style={styles.videoCard}>
        <PlusIcon />
        <Text style={styles.videocardTitle}>Record your serves</Text>
        <Text style={styles.videocardText}>
          Capture your serves and get feedback on your serve technique.
        </Text>
        <Pressable style={({ pressed }) => [styles.button,styles.primaryButton,pressed && styles.pressed,]} onPress={() => {}}>
          <Text style={styles.primaryButtonText}>Start recording</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [ styles.button, styles.secondaryButton, pressed && styles.pressed, ]} onPress={() => {}}>
          <Text style={styles.secondaryButtonText}>Upload a video</Text>
        </Pressable>
      </Card>
      <Card style={styles.infoCard}>
        <Text style={styles.infoTitle}>Before you start</Text>
        <Text style={styles.infoText}>Keep your full body, ball toss and racket visible throughout your serve.</Text>
      </Card>
    </SafeAreaView>
  )
}

export default Record

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colours.background,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colours.neonGreen,
    textShadowColor: colours.neonGreen,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 25,
    marginTop: 12,
  },
  videoCard: {
    marginTop: 30,
  },
  icon: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  videocardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colours.text,
    textAlign: 'center',
  },
  videocardText: {
    fontSize: 14,
    lineHeight: 20,
    color: colours.lightGrey,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  button: {
    alignSelf: 'stretch',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: colours.neonGreen,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colours.forestGreen,
  },
  secondaryButton: {
    backgroundColor: colours.forestGreen,
    marginTop: 16,
    marginBottom: 28,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colours.neonGreen,
  },
  pressed: {
    opacity: 0.7,
  },
  infoCard: {
    marginTop: 23,
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colours.text,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: colours.lightGrey,
    lineHeight: 20,
  },
})