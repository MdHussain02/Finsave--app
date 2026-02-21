import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { PeriodToggle } from '@/components/dashboard/PeriodToggle';
import { ProgressBar } from '@/components/dashboard/ProgressBar';
import { SavingsCard } from '@/components/dashboard/SavingsCard';
import { TransactionItem } from '@/components/dashboard/TransactionItem';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Period = 'Daily' | 'Weekly' | 'Monthly';

export default function HomeScreen() {
  const router = useRouter();
  const [activePeriod, setActivePeriod] = useState<Period>('Weekly');

  return (
    <SafeAreaView className="flex-1 bg-fin-cyan">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4 pb-2">
          <View>
            <Text className="text-xl font-bold text-gray-900">Hi, Welcome Back</Text>
            <Text className="text-sm text-gray-500">Good Morning</Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications')}
            className="w-10 h-10 rounded-full bg-white items-center justify-center active:opacity-70"
          >
            <Text className="text-lg">🔔</Text>
          </Pressable>
        </View>

        {/* Balance Section */}
        <View className="px-6 py-4">
          <BalanceCard totalBalance="$7,783.00" totalExpense="-$1,187.40" />
          <ProgressBar
            percentage={30}
            total="$20,000.00"
            message="30% Of Your Expenses, Looks Good."
          />
        </View>

        {/* Savings Card */}
        <View className="px-6">
          <SavingsCard
            savingsLabel="Savings\nOn Goals"
            revenueLabel="Revenue Last Week"
            revenueAmount="$4,000.00"
            expenseLabel="Food Last Week"
            expenseAmount="-$100.00"
          />
        </View>

        {/* Period Toggle */}
        <View className="px-6">
          <PeriodToggle active={activePeriod} onSelect={setActivePeriod} />
        </View>

        {/* Recent Transactions */}
        <View className="px-6 pb-8">
          <TransactionItem
            icon="💰"
            title="Salary"
            time="18:27 - April 30"
            category="Monthly"
            amount="$4,000,00"
          />
          <TransactionItem
            icon="🛒"
            title="Groceries"
            time="17:00 - April 24"
            category="Pantry"
            amount="-$100,00"
            isExpense
          />
          <TransactionItem
            icon="🏠"
            title="Rent"
            time="8:30 - April 15"
            category="Rent"
            amount="-$674,40"
            isExpense
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
