import CircleDot1 from "@/assets/animated/circle_dot_1.svg";
import CircleDot2 from "@/assets/animated/circle_dot_2.svg";
import CircleDot3 from "@/assets/animated/circle_dot_3.svg";
import CircleTick from "@/assets/animated/circle_tick.svg";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const BANNER_COLOR = "#559BFF";

export default function PinSuccessScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState<"loading" | "success">("loading");
  const [dotFrame, setDotFrame] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDotFrame((current) =>
        current === 3 ? 1 : ((current + 1) as 1 | 2 | 3),
      );
    }, 350);

    const timer = setTimeout(() => {
      setPhase("success");
      clearInterval(interval);
    }, 1600);

    const navigateTimer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 2600);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      clearTimeout(navigateTimer);
    };
  }, [router]);

  return (
    <SafeAreaView
      className="flex-1 items-center justify-center"
      style={{ backgroundColor: BANNER_COLOR }}
    >
      <View className="items-center">
        {phase === "loading" ? (
          <View className="items-center justify-center">
            {dotFrame === 1 && <CircleDot1 width={110} height={110} />}
            {dotFrame === 2 && <CircleDot2 width={110} height={110} />}
            {dotFrame === 3 && <CircleDot3 width={110} height={110} />}
          </View>
        ) : (
          <CircleTick width={110} height={110} />
        )}
        <Text className="text-white text-base font-semibold mt-6 text-center">
          Pin Has Created{"\n"}Successfully
        </Text>
      </View>
    </SafeAreaView>
  );
}
