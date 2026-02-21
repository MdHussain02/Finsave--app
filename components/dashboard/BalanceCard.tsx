import { Text, View } from 'react-native';

interface BalanceCardProps {
    totalBalance: string;
    totalExpense: string;
}

export function BalanceCard({ totalBalance, totalExpense }: BalanceCardProps) {
    return (
        <View className="flex-row justify-between px-1">
            <View>
                <View className="flex-row items-center gap-1 mb-1">
                    <Text className="text-xs text-gray-600">☑ Total Balance</Text>
                </View>
                <Text className="text-2xl font-bold text-fin-brand">{totalBalance}</Text>
            </View>
            <View className="border-l border-gray-300 mx-4" />
            <View>
                <View className="flex-row items-center gap-1 mb-1">
                    <Text className="text-xs text-gray-600">☑ Total Expense</Text>
                </View>
                <Text className="text-2xl font-bold text-fin-red">{totalExpense}</Text>
            </View>
        </View>
    );
}
