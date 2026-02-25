import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BANNER_COLOR = "#559BFF";
const FORM_BG = "#FFF";

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = () => {
    router.push("/(auth)/create-pin");
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: BANNER_COLOR }}
      edges={["top"]}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          className="items-center pt-6 pb-10"
          style={{ backgroundColor: BANNER_COLOR }}
        >
          <Text className="text-fin-fence-blue text-2xl font-bold">
            Create Account
          </Text>
        </View>

        <View
          className="flex-1"
          style={{
            backgroundColor: FORM_BG,
            borderTopLeftRadius: 55,
            borderTopRightRadius: 55,
          }}
        >
          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              paddingHorizontal: 36,
              paddingTop: 28,
              paddingBottom: 32,
            }}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <Input
              label="Full Name"
              placeholder="example.com"
              value={fullName}
              onChangeText={setFullName}
            />
            <Input
              label="Email"
              placeholder="example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <Input
              label="Mobile Number"
              placeholder="example.com"
              value={phone}
              onChangeText={setPhone}
              keyboardType="numeric"
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <Input
              label="Confirm Password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            <View className="mt-4">
              <Button title="Signup" onPress={handleSignup} />
            </View>

            <Pressable
              className="mt-4"
              onPress={() => router.push("/(auth)/login")}
            >
              <Text className="text-gray-500 text-sm text-center">
                Already Have an{"\n"}account?{" "}
                <Text className="text-fin-primary-blue font-semibold">
                  Login
                </Text>
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
