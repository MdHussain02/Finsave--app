import { Tabs } from 'expo-router';
import { View } from 'react-native';

import AiActive from '@/assets/navabar/Ai-active.svg';
import AiInactive from '@/assets/navabar/Ai-incative.svg';
import AnalyticsActive from '@/assets/navabar/Analytics-active.svg';
import AnalyticsInactive from '@/assets/navabar/Analytics-inactive.svg';
import HomeActive from '@/assets/navabar/home-active.svg';
import HomeInactive from '@/assets/navabar/home-inactive.svg';
import ProfileActive from '@/assets/navabar/Profile-active.svg';
import ProfileInactive from '@/assets/navabar/Profile-incative.svg';
import TransactionsActive from '@/assets/navabar/Transactions-active.svg';
import TransactionsInactive from '@/assets/navabar/Transactions-inactive.svg';

function TabBarIcon({ focused, ActiveIcon, InactiveIcon }: {
  focused: boolean;
  ActiveIcon: React.FC<{ width: number; height: number }>;
  InactiveIcon: React.FC<{ width: number; height: number }>;
}) {
  return (
    <View className="items-center justify-center  " style={{ width: 50, height: 51 }}>
      {focused ? (
        <ActiveIcon width={50} height={47} />
      ) : (
        <InactiveIcon width={27} height={30} />
      )}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#D4F6FF',
          borderTopWidth: 0,
          height: 112,
          marginHorizontal: 0,
          paddingHorizontal: 20,
          marginBottom: 0,
          borderTopLeftRadius: 75,
          borderTopRightRadius: 75,
          paddingTop: 40,
          position: 'absolute',
          elevation: 0,
          shadowColor: 'transparent',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} ActiveIcon={HomeActive} InactiveIcon={HomeInactive} />
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} ActiveIcon={TransactionsActive} InactiveIcon={TransactionsInactive} />
          ),
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} ActiveIcon={AiActive} InactiveIcon={AiInactive} />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} ActiveIcon={AnalyticsActive} InactiveIcon={AnalyticsInactive} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} ActiveIcon={ProfileActive} InactiveIcon={ProfileInactive} />
          ),
        }}
      />
    </Tabs>
  );
}
