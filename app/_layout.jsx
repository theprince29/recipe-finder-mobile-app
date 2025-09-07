import { Stack } from "expo-router";

export default function RootLayout() {
  return (
   <Stack
      screenOptions={{ headerShown: false }}
    >
      {/* Home screen */}
      <Stack.Screen
        name="index"
        options={{ title: "All Recipes" }}
      />

      {/* Recipe screen */}
      <Stack.Screen
        name="recipe/[id]"
        options={{ title: "Recipe" }} // default title before fetch
      />
    </Stack>
  );
}
