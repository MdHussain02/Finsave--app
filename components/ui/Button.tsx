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
        primary: 'bg-fin-primary-blue',
        secondary: 'bg-fin-light-blue',
        outline: 'bg-transparent border border-fin-primary-blue',
    };

    const textClasses = {
        primary: 'text-white text-lg font-bold',
        secondary: 'text-fin-primary-blue text-lg font-bold',
        outline: 'text-fin-primary-blue text-lg font-bold',
    };

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50' : ''} active:opacity-80 ${className}`}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'primary' ? '#fff' : '#0068FF'} />
            ) : (
                <Text className={textClasses[variant]}>{title}</Text>
            )}
        </Pressable>
    );
}
