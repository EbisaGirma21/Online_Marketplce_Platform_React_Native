import { Redirect } from "expo-router";

// Entry point — redirect to the home tab inside the drawer
export default function StartPage() {
  return <Redirect href="/(drawer)/(tabs)/home" />;
}
