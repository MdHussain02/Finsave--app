import ExpenseIcon from '@/assets/stroke-icons/Expense.svg';
import IncomeIcon from '@/assets/stroke-icons/Income.svg';
import { Text, View } from 'react-native';

interface BalanceCardProps {
    totalBalance: string;
    totalExpense: string;
}

export function BalanceCard({ totalBalance, totalExpense }: BalanceCardProps) {
    return (
        <View className="flex-row  justify-between">
            <View className="ml-12">
                <View className="flex-row items-center gap-1.5 mb-1 ">
                    <IncomeIcon width={14} height={14} color="#091930" />
                    <Text className="text-xs text-[#091930]">Total Balance</Text>
                </View>
                <Text className="text-2xl font-bold text-white">{totalBalance}</Text>
            </View>
            <View className="border-l border-white/30 mx-4" />
            <View className="mr-12">
                <View className="flex-row items-center gap-1.5 mb-1">
                    <ExpenseIcon width={14} height={14} color="#091930" />
                    <Text className="text-xs text-[#091930]">Total Expense</Text>
                </View>
                <Text className="text-2xl font-bold text-fin-danger-red">{totalExpense}</Text>
            </View>
        </View>
    );
}
