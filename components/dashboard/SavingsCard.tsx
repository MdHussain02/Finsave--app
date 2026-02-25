import Forkandknife from '@/assets/icons/Forkandknife.svg';
import SalaryIcon from '@/assets/icons/Salary-icon.svg';
import { CircularProgress } from '@/components/dashboard/CircularProgress';
import React from 'react';
import { Text, View } from 'react-native';

interface SavingsCardProps {
    savingsLabel: string;
    savingsPercentage: number;
    savingsIcon?: React.ReactNode;
    revenueLabel: string;
    revenueAmount: string;
    expenseLabel: string;
    expenseAmount: string;
}

export function SavingsCard({
    savingsLabel,
    savingsPercentage,
    savingsIcon,
    revenueLabel,
    revenueAmount,
    expenseLabel,
    expenseAmount,
}: SavingsCardProps) {
    return (
        <View className="bg-fin-main-blue  p-5 flex-row items-center mt-5 mx-4 " style={{ borderRadius: 30 }}>
            {/* Savings circle */}
            <View className="items-center mr-4 ">
                <CircularProgress
                    percentage={savingsPercentage}
                    label=""
                    icon={savingsIcon}
                    size={60}
                />
                <Text className="text-sm text-[#091930] mt-1 font-medium text-center w-20">{savingsLabel}</Text>
            </View>

            <View className="border-l border-white/30 h-20 mx-1" />

            {/* Revenue and expense */}
            <View className="flex-1 ml-2">
                <View className="flex-row items-center mb-3">
                    <SalaryIcon width={24} height={24} color="#FFFFFF" />
                    <View>
                        <Text className="text-sm ml-2 font-semibold text-[#091930]">{revenueLabel}</Text>
                        <Text className="text-base ml-2 font-bold text-[#091930]">{revenueAmount}</Text>
                    </View>
                </View>

                <View className="flex-row items-center">
                    <Forkandknife width={24} height={24} color="#FFFFFF" />
                    <View>
                        <Text className="text-sm ml-2 font-semibold text-[#091930]">{expenseLabel}</Text>
                        <Text className="text-base ml-2 font-bold text-fin-danger-red">{expenseAmount}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
