import { Pressable, Text, View } from 'react-native';

type Period = 'Daily' | 'Weekly' | 'Monthly';

interface PeriodToggleProps {
    active: Period;
    onSelect: (period: Period) => void;
}

const ACTIVE_BG = '#559BFF';
const periods: Period[] = ['Daily', 'Weekly', 'Monthly'];

export function PeriodToggle({ active, onSelect }: PeriodToggleProps) {
    return (
        <View style={{ marginVertical: 16, paddingHorizontal: 8 }}>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#D6EAFF',
                    borderRadius: 20,
                    padding: 6,
                }}
            >
                {periods.map((period) => {
                    const isActive = active === period;
                    return (
                        <Pressable
                            key={period}
                            onPress={() => onSelect(period)}
                            style={{ flex: 1 }}
                        >
                            <View
                                style={{
                                    backgroundColor: isActive ? ACTIVE_BG : 'rgba(0,0,0,0)',
                                    borderRadius: 16,
                                    paddingVertical: 12,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '600',
                                        color: isActive ? '#FFFFFF' : '#9CA3AF',
                                    }}
                                >
                                    {period}
                                </Text>
                            </View>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

