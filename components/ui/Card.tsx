import type { ReactNode } from 'react';
import { View } from 'react-native';

interface CardProps {
    children: ReactNode;
    className?: string;
}

export function Card({ children, className = '' }: CardProps) {
    return (
        <View className={`bg-fin-light-blue rounded-2xl p-4 ${className}`}>
            {children}
        </View>
    );
}
