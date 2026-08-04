import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

export async function prepareOrderNotifications() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('orders', {
      name: 'Order updates',
      importance: Notifications.AndroidImportance.DEFAULT,
    })
  }
  return Notifications.requestPermissionsAsync()
}

export async function scheduleLocalOrderReminder(orderId: string) {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Order update',
      body: `Check the latest status for ${orderId}.`,
      data: { orderId },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 10,
    },
  })
}
