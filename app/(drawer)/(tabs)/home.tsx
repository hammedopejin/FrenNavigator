import { useRouter } from 'expo-router';
import React, { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import { Button, Text, View } from 'react-native';

const HomeScreen = React.memo(() => {
  const router = useRouter();
  const buttonRef = useRef(null);

  const message = useMemo(() => 'Hello from Home!', []);

  const navigateToDetails = useCallback(() => {
    router.push(`/details?message=${encodeURIComponent(message)}`);
  }, [router, message]);

  useLayoutEffect(() => {
    console.log('Layout effect triggered');
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>🏠 Home Screen</Text>
      <Button title="Go to Details" onPress={navigateToDetails} ref={buttonRef} />
    </View>
  );
});

export default HomeScreen;
