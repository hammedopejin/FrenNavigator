import { Tabs } from 'expo-router/tabs';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="details" options={{ title: 'Details' }} />
    </Tabs>
  );
}
