import { Logo } from '@/components/auth/Logo';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-fin-light">
            <View className="flex-1 items-center justify-center px-8">
                {/* Logo section */}
                <View className="items-center mb-8">
                    <Logo size="lg" color="#1572F1" />
                    <Text className="text-gray-500 text-sm text-center mt-4 leading-5">
                        Lorem ipsum dolor sit amet, consectetur{'\n'}adipiscing elit, sed do eiusmod.
                    </Text>
                </View>

                {/* Buttons */}
                <View className="w-full max-w-xs gap-3 mt-6">
                    <Button
                        title="Login"
                        variant="primary"
                        onPress={() => router.push('/(auth)/login')}
                    />
                    <Button
                        title="Sign Up"
                        variant="secondary"
                        onPress={() => { }}
                    />
                    <Text className="text-fin-brand text-sm font-semibold text-center mt-2">
                        Forgot Password?
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}
