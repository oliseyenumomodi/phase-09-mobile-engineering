import { useLocalSearchParams, useRouter } from 'expo-router'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { restaurants } from '../../src/data/restaurants'
import { useCart } from '../../src/state/CartContext'

export default function RestaurantScreen() {
  const { restaurantId } = useLocalSearchParams<{ restaurantId: string }>()
  const router = useRouter()
  const { dispatch } = useCart()
  const restaurant = restaurants.find((item) => item.id === restaurantId)

  if (!restaurant) return <View style={styles.screen}><Text>Restaurant not found.</Text></View>

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>{restaurant.name}</Text>
      <FlatList
        data={restaurant.menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text>₦{(item.priceMinor / 100).toLocaleString()}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add ${item.name} to cart`}
              style={styles.button}
              onPress={() => dispatch({
                type: 'add',
                restaurantId: restaurant.id,
                item: { id: item.id, name: item.name, priceMinor: item.priceMinor },
              })}
            >
              <Text style={styles.buttonText}>Add</Text>
            </Pressable>
          </View>
        )}
      />
      <Pressable style={styles.button} onPress={() => router.push('/cart')}>
        <Text style={styles.buttonText}>Open cart</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f5f7fb' },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderColor: '#dde2ee' },
  itemTitle: { fontSize: 17, fontWeight: '700' },
  button: { minHeight: 48, justifyContent: 'center', alignItems: 'center', backgroundColor: '#5636d6', paddingHorizontal: 18, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '700' },
})
