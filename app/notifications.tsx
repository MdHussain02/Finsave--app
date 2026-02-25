import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface NotificationItemProps {
    icon: string;
    iconBg: string;
    title: string;
    description: string;
    time: string;
    highlight?: string;
}

function NotificationItem({ icon, iconBg, title, description, time, highlight }: NotificationItemProps) {
    return (
        <View className="flex-row py-4 border-b border-gray-200">
            <View className={`w-12 h-12 rounded-full items-center justify-center mr-3 ${iconBg}`}>
                <Text className="text-xl">{icon}</Text>
            </View>
            <View className="flex-1">
                <Text className="text-base font-bold text-gray-900">{title}</Text>
                <Text className="text-sm text-gray-500 mt-0.5">{description}</Text>
                {highlight && (
                    <Text className="text-sm text-fin-primary-blue font-semibold mt-0.5">{highlight}</Text>
                )}
            </View>
            <Text className="text-xs text-fin-primary-blue ml-2 mt-1">{time}</Text>
        </View>
    );
}

function SectionHeader({ title }: { title: string }) {
    return (
        <Text className="text-sm font-semibold text-gray-500 mt-4 mb-1">{title}</Text>
    );
}

export default function NotificationsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-fin-light-blue">
            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-4">
                <Pressable onPress={() => router.back()} className="active:opacity-70">
                    <Text className="text-fin-primary-blue text-2xl">←</Text>
                </Pressable>
                <Text className="text-xl font-bold text-gray-900">Notification</Text>
                <View className="w-10 h-10 rounded-full bg-white items-center justify-center">
                    <Text className="text-lg">🔔</Text>
                </View>
            </View>

            <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                {/* Today */}
                <SectionHeader title="Today" />
                <NotificationItem
                    icon="🔔"
                    iconBg="bg-fin-light-blue"
                    title="Reminder!"
                    description="Set up your automatic savings to meet your savings goal..."
                    time="17:00 - April 24"
                />
                <NotificationItem
                    icon="⭐"
                    iconBg="bg-fin-light-blue"
                    title="New Update"
                    description="Set up your automatic savings to meet your savings goal..."
                    time="17:00 - April 24"
                />

                {/* Yesterday */}
                <SectionHeader title="Yesterday" />
                <NotificationItem
                    icon="💲"
                    iconBg="bg-fin-light-blue"
                    title="Transactions"
                    description="A new transaction has been registered"
                    highlight="Groceries | Pantry | -$100,00"
                    time="17:00 - April 24"
                />
                <NotificationItem
                    icon="🔔"
                    iconBg="bg-fin-light-blue"
                    title="Reminder!"
                    description="Set up your automatic savings to meet your savings goal..."
                    time="17:00 - April 24"
                />

                {/* This Weekend */}
                <SectionHeader title="This Weekend" />
                <NotificationItem
                    icon="📧"
                    iconBg="bg-fin-light-blue"
                    title="Expense Record"
                    description="We recommend that you be more attentive to your finances."
                    time="17:00 - April 24"
                />
                <NotificationItem
                    icon="💲"
                    iconBg="bg-fin-light-blue"
                    title="Transactions"
                    description="A new transaction has been registered"
                    highlight="Food | Dinner | -$70,40"
                    time="17:00 - April 24"
                />
            </ScrollView>
        </SafeAreaView>
    );
}
