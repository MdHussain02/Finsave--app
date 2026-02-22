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
        <View className="bg-fin-main-blue rounded-3xl p-5 flex-row items-center mt-5 mx-4">
            {/* Savings circle */}
            <View className="items-center mr-4">
                <View className="w-16 h-16 rounded-full border-4 border-purple-400 items-center justify-center bg-fin-light-blue">
                    <Text className="text-2xl">🚗</Text>
                </View>
                <Text className="text-xs text-white/80 mt-2 text-center font-medium">{savingsLabel}</Text>
            </View>

            <View className="border-l border-white/30 h-16 mx-2" />

            {/* Revenue and expense */}
            <View className="flex-1 ml-2">
                <View className="flex-row items-center mb-3">
                    <Text className="text-lg mr-2">📦</Text>
                    <View>
                        <Text className="text-xs text-white/70">{revenueLabel}</Text>
                        <Text className="text-base font-bold text-white">{revenueAmount}</Text>
                    </View>
                </View>
                <View className="flex-row items-center">
                    <Text className="text-lg mr-2">🍴</Text>
                    <View>
                        <Text className="text-xs text-white/70">{expenseLabel}</Text>
                        <Text className="text-base font-bold text-fin-danger-red">{expenseAmount}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
