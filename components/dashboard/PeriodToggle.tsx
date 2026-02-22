import { Pressable, Text, View } from 'react-native';

type Period = 'Daily' | 'Weekly' | 'Monthly';

interface PeriodToggleProps {
    active: Period;
    onSelect: (period: Period) => void;
}

const periods: Period[] = ['Daily', 'Weekly', 'Monthly'];

export function PeriodToggle({ active, onSelect }: PeriodToggleProps) {
    return (
        <View className="flex-row items-center justify-center gap-2 my-4">
            {periods.map((period) => (
                <Pressable
                    key={period}
                    onPress={() => onSelect(period)}
                    className={`px-6 py-2.5 rounded-full ${active === period ? 'bg-fin-primary-blue' : 'bg-transparent'
                        }`}
                >
                    <Text
                        className={`text-sm font-semibold ${active === period ? 'text-white' : 'text-gray-500'
                            }`}
                    >
                        {period}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}
