import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

export default function OrderDetailsScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>()
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Order received</Text>
      <Text>{orderId}</Text>
      <Text>This is a simulated order. No payment or real delivery was created.</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#f5f7fb' },
  title: { fontSize: 28, fontWeight: '800' },
})
