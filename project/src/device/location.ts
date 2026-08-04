import * as Location from 'expo-location'

export async function requestDeliveryLocation() {
  const permission = await Location.requestForegroundPermissionsAsync()
  if (permission.status !== 'granted') {
    return { status: 'denied' as const }
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  })

  return {
    status: 'granted' as const,
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  }
}
