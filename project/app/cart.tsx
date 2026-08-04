import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { calculateTotals } from '../src/domain/cart'
import { restaurants } from '../src/data/restaurants'
import { useCart } from '../src/state/CartContext'

export default function CartScreen() {
  const router = useRouter()
  const { lines } = useCart()
  const restaurant = restaurants.find((item) => item.id === lines[0]?.restaurantId)
  const totals = calculateTotals(lines, restaurant?.deliveryMinor ?? 0)

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Cart</Text>
      {lines.length === 0 ? <Text>Your cart is empty.</Text> : lines.map((line) => (
        <Text key={line.item.id}>{line.item.name} × {line.quantity}</Text>
      ))}
      <Text style={styles.total}>Total: ₦{(totals.totalMinor / 100).toLocaleString()}</Text>
      <Pressable
        disabled={lines.length === 0}
        style={[styles.button, lines.length === 0 && { opacity: .5 }]}
        onPress={() => router.push('/checkout')}
      >
        <Text style={styles.buttonText}>Continue to checkout</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#f5f7fb' },
  title: { fontSize: 28, fontWeight: '800' },
  total: { fontSize: 20, fontWeight: '800', marginTop: 12 },
  button: { minHeight: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#5636d6', borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '800' },
})
