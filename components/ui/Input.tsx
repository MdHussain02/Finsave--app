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
            <Text className="text-sm font-semibold text-gray-800 mb-2">{label}</Text>
            <View className="flex-row items-center border border-fin-main-blue rounded-full px-5 py-3 bg-white">
                <TextInput
                    className="flex-1 text-base text-gray-800"
                    placeholder={placeholder}
                    placeholderTextColor="#9CA3AF"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={isSecure}
                    keyboardType={keyboardType}
                    autoCapitalize="none"
                />
                {secureTextEntry && (
                    <Pressable onPress={() => setIsSecure(!isSecure)} className="ml-2">
                        <Text className="text-gray-500 text-xl">{isSecure ? '👁️‍🗨️' : '👁️'}</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
}
