import { Logo } from '@/components/auth/Logo';
import { SocialLogin } from '@/components/auth/SocialLogin';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BANNER_COLOR = '#559BFF';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        router.replace('/(tabs)');
    };

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: BANNER_COLOR }} edges={['top']}>
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                {/* Blue Banner — fixed at the top */}
                <View style={{ backgroundColor: BANNER_COLOR }} className="items-center pt-6 pb-10">
                    <Text className="text-white text-2xl font-bold mb-4">Welcome Back To</Text>
                    <Logo size="md" color="#091930" />
                </View>

                {/* White form section — fills remaining space */}
                <View
                    className="flex-1"
                    style={{
                        backgroundColor: 'white',
                        borderTopLeftRadius: 55,
                        borderTopRightRadius: 55,
                    }}
                >
                    <ScrollView
                        className="flex-1"
                        contentContainerStyle={{ paddingHorizontal: 40, paddingTop: 40, paddingBottom: 32 }}
                        showsVerticalScrollIndicator={false}
                        bounces={false}
                    >
                        <Input
                            label="User Id Or Email"
                            placeholder="example.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                        />
                        <Input
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <View className="mt-4">
                            <Button title="Login" onPress={handleLogin} />
                        </View>

                        <Text className="text-gray-400 text-sm text-center mt-4">
                            Forgot Password?
                        </Text>

                        <SocialLogin
                            onFacebookPress={() => { }}
                            onGooglePress={() => { }}
                        />
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
