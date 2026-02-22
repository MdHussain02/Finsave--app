import EyeOffIcon from '@/assets/icons/eye-close-icon.svg';
import EyeIcon from '@/assets/icons/eye-open-icon.svg';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

interface InputProps {
    label: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric';
    className?: string;
}

export function Input({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    className = '',
}: InputProps) {
    const [isSecure, setIsSecure] = useState(secureTextEntry);

    return (
        <View className={`mb-4 ${className}`}>
            <Text className="text-base font-bold text-fin-fence-blue mb-2">{label}</Text>
            <View className="flex-row items-center border border-fin-main-blue rounded-full px-5 py-0.5 bg-fin-light-blue">
                <TextInput
                    className="flex-1 text-base text-fin-fence-blue"
                    placeholder={placeholder}
                    placeholderTextColor="#091930"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={isSecure}
                    keyboardType={keyboardType}
                    autoCapitalize="none"
                />
                {secureTextEntry && (
                    <Pressable onPress={() => setIsSecure(!isSecure)} className="ml-2">
                        {isSecure ? <EyeOffIcon width={24} height={24} /> : <EyeIcon width={24} height={24} />}
                    </Pressable>
                )}
            </View>
        </View>
    );
}
