import { useFonts } from "expo-font";
import { Stack } from "expo-router";
export default function Layout() {
  const [fontsLoaded] = useFonts({
    Montserrat: require("./../assets/fonts/Montserrat-Medium.ttf"),
    Regular: require("./../assets/fonts/Montserrat-Regular.ttf"),
    Bold: require("./../assets/fonts/Montserrat-Bold.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="index" options={{ title: "Ana Sayfa" }} />
      <Stack.Screen name="home" options={{ title: "Ev" }} /> */}
      <Stack.Screen name="screen/welcome" />
      <Stack.Screen name="screen/notes" />
      <Stack.Screen name="screen/details" />
    </Stack>
  );
}
