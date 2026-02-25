import { Logo } from "@/components/auth/Logo";
import { PinInput } from "@/components/auth/PinInput";
import { Button } from "@/components/ui/Button";

import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BANNER_COLOR = "#559BFF";
const FORM_BG = "#ffffff";

export default function CreatePinScreen() {
  const router = useRouter();
  const [pin, setPin] = useState("");

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: BANNER_COLOR }}
      edges={["top"]}
    >
      <View
        className="items-center pt-6 pb-8"
        style={{ backgroundColor: BANNER_COLOR }}
      >
        <Text className="text-fin-fence-blue text-2xl font-bold">
          Security Pin
        </Text>
        <View className="mt-6 items-center">
          <Logo size="sm" color="#091930" />
          <Text className="text-white text-2xl font-bold mt-2">FinSave</Text>
        </View>
      </View>

      <View
        className="flex-1"
        style={{
          backgroundColor: FORM_BG,
          borderTopLeftRadius: 55,
          borderTopRightRadius: 55,
        }}
      >
        <View className="px-10 pt-12">
          <Text className="text-base font-bold text-fin-fence-blue text-center">
            Create Security Pin
          </Text>

          <PinInput value={pin} onChange={setPin} autoFocus className="mt-6" />

          <View className="mt-10">
            <Button
              title="Create"
              onPress={() => router.push("/(auth)/confirm-pin")}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
