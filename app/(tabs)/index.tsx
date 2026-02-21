import { useColorScheme } from '@/hooks/use-color-scheme';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface TransactionItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
}

const RECENT_TRANSACTIONS: TransactionItem[] = [
  { id: '1', title: 'Salary', category: 'Work', amount: 5200, type: 'income' },
  { id: '2', title: 'Groceries', category: 'Food', amount: 142.5, type: 'expense' },
  { id: '3', title: 'Netflix', category: 'Entertainment', amount: 15.99, type: 'expense' },
  { id: '4', title: 'Freelance Project', category: 'Work', amount: 800, type: 'income' },
  { id: '5', title: 'Electricity Bill', category: 'Utilities', amount: 89.0, type: 'expense' },
];

function SummaryCard({ title, amount, type }: { title: string; amount: string; type: 'income' | 'expense' | 'balance' }) {
  const bgClass =
    type === 'income'
      ? 'bg-primary-500'
      : type === 'expense'
        ? 'bg-red-500'
        : 'bg-accent-500';

  return (
    <View className={`${bgClass} rounded-2xl p-4 flex-1 min-w-[100px]`}>
      <Text className="text-white/80 text-xs font-medium uppercase tracking-wider">
        {title}
      </Text>
      <Text className="text-white text-xl font-bold mt-1">
        ${amount}
      </Text>
    </View>
  );
}

function TransactionRow({ item }: { item: TransactionItem }) {
  const isIncome = item.type === 'income';

  return (
    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
      <View className="flex-row items-center flex-1">
        <View
          className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${isIncome ? 'bg-primary-100 dark:bg-primary-900' : 'bg-red-100 dark:bg-red-900'
            }`}
        >
          <Text className={`text-lg ${isIncome ? 'text-primary-600' : 'text-red-600'}`}>
            {isIncome ? '↑' : '↓'}
          </Text>
        </View>
        <View>
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">
            {item.title}
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            {item.category}
          </Text>
        </View>
      </View>
      <Text
        className={`text-base font-bold ${isIncome ? 'text-primary-600 dark:text-primary-400' : 'text-red-500'
          }`}
      >
        {isIncome ? '+' : '-'}${item.amount.toFixed(2)}
      </Text>
    </View>
  );
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();

  const totalIncome = RECENT_TRANSACTIONS
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = RECENT_TRANSACTIONS
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-2">
          <Text className="text-gray-500 dark:text-gray-400 text-sm">
            Welcome back,
          </Text>
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            FinSave 💰
          </Text>
        </View>

        {/* Summary Cards */}
        <View className="px-6 py-4">
          <View className="flex-row gap-3">
            <SummaryCard title="Balance" amount={balance.toFixed(2)} type="balance" />
            <SummaryCard title="Income" amount={totalIncome.toFixed(2)} type="income" />
          </View>
          <View className="flex-row gap-3 mt-3">
            <SummaryCard title="Expenses" amount={totalExpense.toFixed(2)} type="expense" />
            <Pressable className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 flex-1 min-w-[100px] items-center justify-center active:opacity-70">
              <Text className="text-primary-600 dark:text-primary-400 text-2xl font-bold">
                +
              </Text>
              <Text className="text-gray-600 dark:text-gray-300 text-xs font-medium mt-1">
                Add New
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Recent Transactions */}
        <View className="px-6 pt-2 pb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">
              Recent Transactions
            </Text>
            <Pressable className="active:opacity-70">
              <Text className="text-primary-600 dark:text-primary-400 text-sm font-semibold">
                See All
              </Text>
            </Pressable>
          </View>

          <View className="bg-white dark:bg-surface-dark rounded-2xl px-4">
            {RECENT_TRANSACTIONS.map((item) => (
              <TransactionRow key={item.id} item={item} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
