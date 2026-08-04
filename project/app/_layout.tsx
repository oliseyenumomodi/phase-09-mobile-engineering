import { Stack } from 'expo-router'
import { CartProvider } from '../src/state/CartContext'

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="restaurants/[restaurantId]" options={{ title: 'Menu' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
        <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
        <Stack.Screen name="orders/[orderId]" options={{ title: 'Order' }} />
      </Stack>
    </CartProvider>
  )
}
