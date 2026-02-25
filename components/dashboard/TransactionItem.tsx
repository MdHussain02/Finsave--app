import React from 'react';
import { Text, View } from 'react-native';

interface TransactionItemProps {
    icon: React.ReactNode;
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
            <View className=" items-center justify-center mr-3">
                {icon}
            </View>

            {/* Title & time */}
            <View className="flex-1">
                <Text className="text-base font-bold text-gray-900">{title}</Text>
                <View className="flex-row items-center gap-1">
                    <Text className="text-xs text-fin-primary-blue">{time}</Text>
                </View>
            </View>
            {/* Divider */}
            <View className="border-l border-fin-primary-blue h-8 mx-3" />
            {/* Category */}
            <Text className="text-sm text-gray-500 w-16">{category}</Text>
            <View className="border-l border-fin-primary-blue h-8 mx-3" />
            {/* Amount */}
            <Text className={`text-base font-bold ${isExpense ? 'text-fin-danger-red' : 'text-gray-900'}`}>
                {amount}
            </Text>
        </View>
    );
}
