import { Text, View } from 'react-native'
export default function ProfileScreen() {
  return <View style={{ flex:1, padding:16 }}><Text accessibilityRole="header" style={{ fontSize:28, fontWeight:'800' }}>Profile</Text><Text>Fictional customer profile. No real identity is stored.</Text></View>
}
