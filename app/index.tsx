import { Logo } from '@/components/auth/Logo';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

export default function SplashScreen() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace('/(auth)/welcome');
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View className="flex-1 bg-fin-main-blue items-center justify-center">
            <Logo size="lg" color="#FFFFFF" />
        </View>
    );
}
