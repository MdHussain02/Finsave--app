import { Pressable, Text, View } from 'react-native';

interface SocialLoginProps {
    onFacebookPress: () => void;
    onGooglePress: () => void;
}

export function SocialLogin({ onFacebookPress, onGooglePress }: SocialLoginProps) {
    return (
        <View className="items-center mt-4">
            <Text className="text-gray-500 text-sm mb-4">or sign up with</Text>
            <View className="flex-row gap-6">
                <Pressable
                    onPress={onFacebookPress}
                    className="w-12 h-12 rounded-full border border-gray-300 items-center justify-center active:opacity-70"
                >
                    <Text className="text-xl">f</Text>
                </Pressable>
                <Pressable
                    onPress={onGooglePress}
                    className="w-12 h-12 rounded-full border border-gray-300 items-center justify-center active:opacity-70"
                >
                    <Text className="text-xl">G</Text>
                </Pressable>
            </View>
        </View>
    );
}
