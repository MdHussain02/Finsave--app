import { Text, View } from 'react-native';

interface SavingsCardProps {
    savingsLabel: string;
    revenueLabel: string;
    revenueAmount: string;
    expenseLabel: string;
    expenseAmount: string;
}

export function SavingsCard({
    savingsLabel,
    revenueLabel,
    revenueAmount,
    expenseLabel,
    expenseAmount,
}: SavingsCardProps) {
    return (
        <View className="bg-fin-card rounded-2xl p-5 flex-row items-center mt-4">
            {/* Savings circle */}
            <View className="items-center mr-4">
                <View className="w-16 h-16 rounded-full border-4 border-purple-400 items-center justify-center bg-primary-50">
                    <Text className="text-2xl">🚗</Text>
                </View>
                <Text className="text-xs text-gray-600 mt-2 text-center font-medium">{savingsLabel}</Text>
            </View>

            <View className="border-l border-gray-300 h-16 mx-2" />

            {/* Revenue and expense */}
            <View className="flex-1 ml-2">
                <View className="flex-row items-center mb-3">
                    <Text className="text-lg mr-2">📦</Text>
                    <View>
                        <Text className="text-xs text-gray-500">{revenueLabel}</Text>
                        <Text className="text-base font-bold text-gray-900">{revenueAmount}</Text>
                    </View>
                </View>
                <View className="flex-row items-center">
                    <Text className="text-lg mr-2">🍴</Text>
                    <View>
                        <Text className="text-xs text-gray-500">{expenseLabel}</Text>
                        <Text className="text-base font-bold text-fin-red">{expenseAmount}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
