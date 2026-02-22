import CheckIcon from '@/assets/stroke-icons/check.svg';
import { Text, View } from 'react-native';

interface ProgressBarProps {
    percentage: number;
    total: string;
    message?: string;
}

export function ProgressBar({ percentage = 50, total, message }: ProgressBarProps) {
    const barHeight = 30;
    const radius = barHeight / 2;

    return (
        <View style={{ marginTop: 12, marginHorizontal: 20 }}>
            {/* Layered progress bar */}
            <View style={{ height: barHeight, position: 'relative' }}>
                {/* Layer 1: White capsule background (no children = clean render) */}
                <View
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: '#FFFFFF',
                        borderRadius: radius,
                        elevation: 1,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.1,
                        shadowRadius: 2,
                    }}
                />

                {/* Layer 2: Dark filled pill */}
                <View
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        bottom: 0,
                        width: `${Math.max(percentage, 20)}%`,
                        backgroundColor: '#091930',
                        borderRadius: radius,
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2,
                        elevation: 2,
                    }}
                >
                    <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>
                        {percentage}%
                    </Text>
                </View>

                {/* Layer 3: Total text on the right */}
                <View
                    style={{
                        position: 'absolute',
                        top: 0,
                        right: 16,
                        bottom: 0,
                        justifyContent: 'center',
                        zIndex: 1,
                    }}
                >
                    <Text style={{ color: '#091930', fontSize: 14, fontWeight: '600' }}>
                        {total}
                    </Text>
                </View>
            </View>

            {message && (
                <View className="flex-row items-center justify-center mt-3 gap-1.5">
                    <CheckIcon width={14} height={14} color="#091930" />
                    <Text className="text-md text-[#091930]">{message}</Text>
                </View>
            )}
        </View>
    );
}
