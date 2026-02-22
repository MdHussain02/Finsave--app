import { Text, View } from 'react-native';

interface TransactionItemProps {
    icon: string;
    title: string;
    time: string;
    category: string;
    amount: string;
    isExpense?: boolean;
}

export function TransactionItem({
    icon,
    title,
    time,
    category,
    amount,
    isExpense = false,
}: TransactionItemProps) {
    return (
        <View className="flex-row items-center py-3">
            {/* Icon */}
            <View className="w-12 h-12 rounded-xl bg-fin-light-blue items-center justify-center mr-3">
                <Text className="text-xl">{icon}</Text>
            </View>

            {/* Title & time */}
            <View className="flex-1">
                <Text className="text-base font-bold text-gray-900">{title}</Text>
                <Text className="text-xs text-fin-primary-blue">{time}</Text>
            </View>

            {/* Divider */}
            <View className="border-l border-fin-primary-blue h-8 mx-3" />

            {/* Category */}
            <Text className="text-sm text-gray-500 w-16">{category}</Text>

            {/* Amount */}
            <Text className={`text-base font-bold ${isExpense ? 'text-fin-danger-red' : 'text-gray-900'}`}>
                {amount}
            </Text>
        </View>
    );
}
