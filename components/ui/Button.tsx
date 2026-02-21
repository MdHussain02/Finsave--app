import { ActivityIndicator, Pressable, Text } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
    disabled?: boolean;
    className?: string;
}

export function Button({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    className = '',
}: ButtonProps) {
    const baseClasses = 'w-full py-4 rounded-full items-center justify-center';

    const variantClasses = {
        primary: 'bg-fin-brand',
        secondary: 'bg-primary-100',
        outline: 'bg-transparent border border-fin-brand',
    };

    const textClasses = {
        primary: 'text-white text-lg font-bold',
        secondary: 'text-fin-brand text-lg font-bold',
        outline: 'text-fin-brand text-lg font-bold',
    };

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50' : ''} active:opacity-80 ${className}`}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'primary' ? '#fff' : '#1572F1'} />
            ) : (
                <Text className={textClasses[variant]}>{title}</Text>
            )}
        </Pressable>
    );
}
