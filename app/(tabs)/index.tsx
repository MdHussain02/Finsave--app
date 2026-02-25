import CarIcon from '@/assets/icons/Car.svg';
import GroceriesIcon from '@/assets/icons/Groceries_light.svg';
import NotificationIcon from '@/assets/icons/Notification-icon-text-black.svg';
import RentIcon from '@/assets/icons/Rent_light.svg';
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

const PAGE_BG = 'white';
const BANNER_COLOR = '#559BFF';

export default function HomeScreen() {
  const router = useRouter();
  const [activePeriod, setActivePeriod] = useState<Period>('Weekly');

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: BANNER_COLOR }}>
      {/* Blue Banner */}
      <View style={{ backgroundColor: BANNER_COLOR }} className="pb-8 px-7">
        {/* Header */}
        <View className="flex-row justify-between items-center pt-4 pb-2">
          <View>
            <Text className="text-2xl font-bold text-[#091930]">Hi, Welcome Back</Text>
            <Text className="text-md font-semibold text-[#091930]">Good Morning</Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications')}
          >
            <NotificationIcon width={30} height={30} />
          </Pressable>
        </View>

        {/* Balance Section */}
        <View className="py-4">
          <BalanceCard totalBalance="$7,783.00" totalExpense="-$1,187.40" />
          <ProgressBar
            percentage={40}
            total="$20,000.00"
            message="30% Of Your Expenses, Looks Good."
          />
        </View>
      </View>

      {/* Content area with top border radius — curves into the banner */}
      <View
        className="flex-1 pb-5"
        style={{
          backgroundColor: PAGE_BG,
          borderTopLeftRadius: 55,
          borderTopRightRadius: 55,
        }}
      >
        {/* Savings Card */}
        <View className="px-6">
          <SavingsCard
            savingsLabel="Savings on Goals"
            savingsPercentage={50}
            savingsIcon={<CarIcon width={28} height={28} />}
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


        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          {/* Recent Transactions */}
          <View className="px-10 pb-8">
            <TransactionItem
              icon={<RentIcon width={50} height={50} />}
              title="Salary"
              time="18:27 - April 30"
              category="Monthly"
              amount="$4,000,00"
            />
            <TransactionItem
              icon={<GroceriesIcon width={50} height={50} />}
              title="Groceries"
              time="17:00 - April 24"
              category="Groceries"
              amount="-$100,00"
              isExpense
            />
            <TransactionItem
              icon={<RentIcon width={50} height={50} />}
              title="Rent"
              time="8:30 - April 15"
              category="Rent"
              amount="-$674,40"
              isExpense
            />
            <TransactionItem
              icon={<RentIcon width={50} height={50} />}
              title="Rent"
              time="8:30 - April 15"
              category="Rent"
              amount="-$674,40"
              isExpense
            />
            <TransactionItem
              icon={<RentIcon width={50} height={50} />}
              title="Rent"
              time="8:30 - April 15"
              category="Rent"
              amount="-$674,40"
              isExpense
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView >
  );
}
