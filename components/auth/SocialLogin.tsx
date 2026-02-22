import FacebookIcon from '@/assets/icons/Facebook.svg';
import GoogleIcon from '@/assets/icons/Google.svg';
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
                >
                    <FacebookIcon width={34} height={34} />
                </Pressable>
                <Pressable
                    onPress={onGooglePress}

                >
                    <GoogleIcon width={34} height={34} />
                </Pressable>
            </View>
        </View>
    );
}
