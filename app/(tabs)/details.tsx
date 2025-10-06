import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function DetailsScreen() {
  const { message } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>📄 Details Screen</Text>
      <Text style={{ marginTop: 10 }}>{message}</Text>
    </View>
  );
}
