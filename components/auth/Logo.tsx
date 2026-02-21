import LogoSvg from '@/assets/logos/logo_splash.svg';
import { View } from 'react-native';

interface LogoProps {
    size?: 'sm' | 'md' | 'lg';
    color?: string;
}

const sizeMap = {
    sm: { width: 80, height: 73 },
    md: { width: 130, height: 119 },
    lg: { width: 180, height: 165 },
};

export function Logo({ size = 'md', color = '#FFFFFF' }: LogoProps) {
    const { width, height } = sizeMap[size];

    return (
        <View className="items-center">
            <LogoSvg width={width} height={height} color={color} />
        </View>
    );
}
