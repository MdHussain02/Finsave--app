import { Text, View } from 'react-native';

interface ProgressBarProps {
    percentage: number;
    total: string;
    message?: string;
}

export function ProgressBar({ percentage, total, message }: ProgressBarProps) {
    return (
        <View className="mt-3">
            <View className="flex-row items-center">
                <View className="bg-fin-brand rounded-full px-3 py-1 z-10">
                    <Text className="text-white text-xs font-bold">{percentage}%</Text>
                </View>
                <View className="flex-1 h-8 bg-white rounded-full -ml-2 flex-row items-center justify-end pr-3">
                    <View
                        className="absolute left-0 top-0 bottom-0 bg-primary-100 rounded-full"
                        style={{ width: `${percentage}%` }}
                    />
                    <Text className="text-xs font-semibold text-gray-700">{total}</Text>
                </View>
            </View>
            {message && (
                <View className="flex-row items-center mt-2 gap-1">
                    <Text className="text-xs text-gray-600">☑ {message}</Text>
                </View>
            )}
        </View>
    );
}
