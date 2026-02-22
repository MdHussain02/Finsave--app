import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransactionsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-fin-light-blue">
            <View className="flex-1 items-center justify-center px-6">
                <Text className="text-2xl font-bold text-gray-900 mb-2">Transactions</Text>
                <Text className="text-gray-500 text-center">Your transaction history will appear here.</Text>
            </View>
        </SafeAreaView>
    );
}
