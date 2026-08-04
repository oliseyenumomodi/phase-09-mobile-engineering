import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from 'react-native'
import { router } from 'expo-router'
import { requestDeliveryLocation } from '../src/device/location'
import { scheduleLocalOrderReminder } from '../src/device/notifications'
import { useCart } from '../src/state/CartContext'

export default function CheckoutScreen() {
  const { dispatch } = useCart()
  const [address, setAddress] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  async function useLocation() {
    const result = await requestDeliveryLocation()
    if (result.status === 'denied') {
      setMessage('Location was not granted. Enter the address manually.')
      return
    }
    setAddress(`Coordinates ${result.latitude.toFixed(4)}, ${result.longitude.toFixed(4)} — edit this address`)
  }

  async function placeOrder() {
    if (!address.trim()) {
      setMessage('Delivery address is required.')
      return
    }
    if (pending) return
    setPending(true)
    const orderId = `ORD-${Date.now()}`
    await scheduleLocalOrderReminder(orderId).catch(() => undefined)
    dispatch({ type: 'clear' })
    router.replace(`/orders/${orderId}`)
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text accessibilityRole="header" style={styles.title}>Checkout</Text>
      <TextInput
        accessibilityLabel="Delivery address"
        multiline
        value={address}
        onChangeText={setAddress}
        placeholder="Enter delivery address"
        style={styles.input}
      />
      <Pressable style={styles.secondary} onPress={useLocation}>
        <Text>Use my current location</Text>
      </Pressable>
      <Pressable disabled={pending} style={styles.button} onPress={placeOrder}>
        <Text style={styles.buttonText}>{pending ? 'Placing order…' : 'Place simulated order'}</Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite">{message}</Text>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#f5f7fb' },
  title: { fontSize: 28, fontWeight: '800' },
  input: { minHeight: 120, borderWidth: 1, borderColor: '#aeb8ca', borderRadius: 12, padding: 12, backgroundColor: '#fff' },
  secondary: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#5636d6', borderRadius: 12 },
  button: { minHeight: 52, justifyContent: 'center', alignItems: 'center', backgroundColor: '#5636d6', borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '800' },
})
