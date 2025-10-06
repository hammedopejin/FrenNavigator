import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function DetailsScreen() {
  const { message } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Details Screen</Text>
      <Text>{message}</Text>
    </View>
  );
}
