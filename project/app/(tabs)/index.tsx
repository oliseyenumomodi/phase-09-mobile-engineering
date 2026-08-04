import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { restaurants } from '../../src/data/restaurants'

export default function RestaurantListScreen() {
  const router = useRouter()
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Restaurants</Text>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${item.name}`}
            onPress={() => router.push(`/restaurants/${item.id}`)}
            style={styles.card}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text>{item.cuisine}</Text>
          </Pressable>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f5f7fb' },
  title: { fontSize: 30, fontWeight: '800', marginBottom: 12 },
  list: { gap: 12 },
  card: { minHeight: 76, padding: 16, borderRadius: 16, backgroundColor: '#fff' },
  cardTitle: { fontSize: 19, fontWeight: '700' },
})
