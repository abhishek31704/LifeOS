import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import HealthScreen from '../screens/HealthScreen';
import FoodScreen from '../screens/FoodScreen';
import FinanceScreen from '../screens/FinanceScreen';
import LearnScreen from '../screens/LearnScreen';
import HabitsScreen from '../screens/HabitsScreen';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Home', component: HomeScreen, icon: 'home', label: 'Home', color: COLORS.primary },
  { name: 'Health', component: HealthScreen, icon: 'heart', label: 'Health', color: COLORS.teal },
  { name: 'Food', component: FoodScreen, icon: 'restaurant', label: 'Food', color: COLORS.coral },
  { name: 'Finance', component: FinanceScreen, icon: 'wallet', label: 'Finance', color: COLORS.green },
  { name: 'Learn', component: LearnScreen, icon: 'school', label: 'Learn', color: COLORS.blue },
  { name: 'Habits', component: HabitsScreen, icon: 'checkmark-circle', label: 'Habits', color: COLORS.amber },
];

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => {
          const tabInfo = TABS.find(t => t.name === route.name);
          return {
            headerShown: false,
            tabBarShowLabel: true,
            tabBarStyle: styles.tabBar,
            tabBarActiveTintColor: tabInfo?.color || COLORS.primary,
            tabBarInactiveTintColor: COLORS.textTertiary,
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? tabInfo?.icon : `${tabInfo?.icon}-outline`}
                size={22}
                color={color}
              />
            ),
          };
        }}
      >
        {TABS.map(tab => (
          <Tab.Screen
            key={tab.name}
            name={tab.name}
            component={tab.component}
            options={{ tabBarLabel: tab.label }}
          />
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.card,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
    height: 80,
    paddingBottom: 16,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
});
