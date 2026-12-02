import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import EventsScreen from '../screens/EventsScreen';
import MapViewScreen from '../screens/MapViewScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

const Tab = createBottomTabNavigator();

function CustomTabBar({ state, navigation }) {
  const { setCreateEventVisible } = useApp();

  const renderTabItem = (routeName, label, iconName, index) => {
    const focused = state.index === index;
    return (
      <TouchableOpacity
        key={routeName}
        activeOpacity={0.8}
        onPress={() => navigation.navigate(routeName)}
        style={styles.tabBtn}
      >
        <Ionicons
          name={iconName}
          size={22}
          color={focused ? COLORS.primary : '#B5B7C5'}
        />
        <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.barWrap}>
      <View style={styles.bar}>
        {renderTabItem('ExploreTab', 'Explore', 'compass', 0)}
        {renderTabItem('EventsTab', 'Events', 'calendar', 1)}

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setCreateEventVisible(true)}
          style={styles.centerFab}
        >
          <MaterialIcons name="add-box" size={22} color={COLORS.white} />
        </TouchableOpacity>

        {renderTabItem('MapTab', 'Map', 'location', 2)}
        {renderTabItem('ProfileTab', 'Profile', 'person', 3)}
      </View>
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="ExploreTab" component={HomeScreen} />
      <Tab.Screen name="EventsTab" component={EventsScreen} />
      <Tab.Screen name="MapTab" component={MapViewScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  barWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  bar: {
    height: Platform.OS === 'ios' ? 78 : 68,
    paddingBottom: Platform.OS === 'ios' ? 14 : 6,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F2F2F6',
    ...SHADOWS.card,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 12,
    color: '#A5A7B6',
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  centerFab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -42,
    ...SHADOWS.button,
  },
});
