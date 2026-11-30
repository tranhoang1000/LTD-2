import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appColors } from '../constants/appColors';
import { getThemeColors } from '../constants/theme';
import { Text, Space } from '../components';
import { useAuth } from '../context/AuthContext';

// ─── SVG-like vector icons as inline components ─────────────────────────────

const IconProfile = ({ color = '#120D26', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.5,
        height: size * 0.5,
        borderRadius: (size * 0.5) / 2,
        borderWidth: 1.8,
        borderColor: color,
        marginBottom: 2,
      }}
    />
    <View
      style={{
        width: size * 0.72,
        height: size * 0.3,
        borderTopLeftRadius: (size * 0.72) / 2,
        borderTopRightRadius: (size * 0.72) / 2,
        borderWidth: 1.8,
        borderBottomWidth: 0,
        borderColor: color,
      }}
    />
  </View>
);

const IconMessage = ({ color = '#120D26', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.9,
        height: size * 0.65,
        borderRadius: 5,
        borderWidth: 1.8,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 3,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{
              width: size * 0.15,
              height: 2,
              backgroundColor: color,
              borderRadius: 1,
            }}
          />
        ))}
      </View>
    </View>
    <View
      style={{
        width: 8,
        height: 6,
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 6,
        borderStyle: 'solid',
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: color,
        marginTop: -1,
        marginLeft: -size * 0.3,
      }}
    />
  </View>
);

const IconCalendar = ({ color = '#120D26', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.85,
        height: size * 0.75,
        borderRadius: 4,
        borderWidth: 1.8,
        borderColor: color,
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: '100%',
          height: size * 0.22,
          backgroundColor: color,
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
          opacity: 0.15,
        }}
      />
    </View>
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: size * 0.2,
        width: 2.5,
        height: size * 0.25,
        backgroundColor: color,
        borderRadius: 2,
      }}
    />
    <View
      style={{
        position: 'absolute',
        top: 0,
        right: size * 0.2,
        width: 2.5,
        height: size * 0.25,
        backgroundColor: color,
        borderRadius: 2,
      }}
    />
  </View>
);

const IconBookmark = ({ color = appColors.primary, size = 22 }) => (
  <Image
    source={require('../../img/Vector.png')}
    style={{ width: size, height: size, tintColor: color }}
    resizeMode="contain"
  />
);

const IconMail = ({ color = '#120D26', size = 22 }) => (
  <View
    style={{
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <View
      style={{
        width: size * 0.82,
        height: size * 0.62,
        borderWidth: 1.8,
        borderColor: color,
        borderRadius: 2,
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* đường chéo bên trái */}
      <View
        style={{
          position: 'absolute',
          width: size * 0.55,
          height: 1.8,
          backgroundColor: color,
          transform: [{ rotate: '32deg' }],
          left: -size * 0.08,
          top: size * 0.20,
        }}
      />

      {/* đường chéo bên phải */}
      <View
        style={{
          position: 'absolute',
          width: size * 0.55,
          height: 1.8,
          backgroundColor: color,
          transform: [{ rotate: '-32deg' }],
          right: -size * 0.08,
          top: size * 0.20,
        }}
      />
    </View>
  </View>
);
const IconSettings = ({ color = '#120D26', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Text text="⚙" size={size * 0.9} color={color} />
  </View>
);

const IconHelp = ({ color = '#120D26', size = 22 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth: 1.8,
      borderColor: color,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Text text="?" size={size * 0.6} color={color} weight="700" />
  </View>
);

const IconMoon = ({ color = '#120D26', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Text text="🌙" size={size * 0.85} />
  </View>
);

const IconLogout = ({ color = '#F0635A', size = 22 }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Text text="→" size={size} color={color} weight="700" />
  </View>
);

// ─── Avatar placeholder ──────────────────────────────────────────────────────

const AvatarPlaceholder = ({ size = 72 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: '#E8EAFF',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}
  >
    {/* Simple person silhouette */}
    <View
      style={{
        width: size * 0.38,
        height: size * 0.38,
        borderRadius: (size * 0.38) / 2,
        backgroundColor: '#5669FF',
        marginBottom: 2,
      }}
    />
    <View
      style={{
        width: size * 0.6,
        height: size * 0.36,
        borderTopLeftRadius: (size * 0.6) / 2,
        borderTopRightRadius: (size * 0.6) / 2,
        backgroundColor: '#5669FF',
      }}
    />
  </View>
);

// ─── Menu Item ───────────────────────────────────────────────────────────────

const MenuItem = ({ icon, label, onPress, showArrow = true, rightContent, textColor, secondaryColor }) => (
  <TouchableOpacity
    style={styles.menuItem}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.menuIconWrap}>{icon}</View>
    <Text
      text={label}
      size={15}
      weight="500"
      color={textColor || appColors.text}
      style={{ flex: 1 }}
    />
    {rightContent ? (
      rightContent
    ) : showArrow ? (
      <Text text="›" size={22} color={secondaryColor || appColors.textSecondary} style={{ marginTop: -2 }} />
    ) : null}
  </TouchableOpacity>
);

// ─── Main Screen ─────────────────────────────────────────────────────────────

export const MenuScreen = ({ navigation, onNavigateBack, onNavigateTo }) => {
  const { user, logout, isDarkMode, toggleDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);

  const handleBack = () => {
    if (onNavigateBack) onNavigateBack();
    else navigation?.goBack();
  };

  const handleNavigate = (target) => {
    if (onNavigateTo) {
      onNavigateTo(target);
      return;
    }

    switch (target) {
      case 'profile':
        navigation?.navigate('EditProfile');
        break;
      case 'bookmarks':
        navigation?.navigate('Main', { screen: 'Favorites' });
        break;
      case 'calendar':
        navigation?.navigate('Main', { screen: 'Tickets' });
        break;
      case 'message':
        navigation?.navigate('Notifications');
        break;
      case 'contact':
        Alert.alert('Contact Us', 'EventHub Support\nEmail: support@eventhub.app\nDa Nang, Vietnam');
        break;
      case 'help':
        Alert.alert(
          'Help Center',
          '• Browse events on Explore or Search.\n• Tap ♡ to save favorites.\n• Book tickets in Event Detail and view them in Tickets.'
        );
        break;
      case 'logout':
        Alert.alert('Logout', 'Are you sure you want to log out?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Logout', style: 'destructive', onPress: logout },
        ]);
        break;
      default:
        Alert.alert('Settings', 'Dark Mode can be toggled directly below.');
        break;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.surface}
      />

      {/* Header */}
      <SafeAreaView style={[styles.safeHeader, { backgroundColor: theme.surface }]} edges={['top']}>
        <View style={[styles.header, { borderBottomColor: theme.line }]}>
          <TouchableOpacity
            onPress={handleBack}
            style={[styles.backBtn, { backgroundColor: theme.surfaceAlt }]}
            activeOpacity={0.7}
          >
            <Text text="‹" size={28} color={theme.ink} style={{ marginTop: -4 }} />
          </TouchableOpacity>
          <Text text="Menu" size={18} weight="700" color={theme.ink} />
          <View style={{ width: 40 }} />
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <AvatarPlaceholder size={80} />
            <View style={[styles.onlineBadge, { borderColor: theme.surface }]} />
          </View>
          <Space height={12} />
          <Text
            text={user?.name || 'Event Explorer'}
            size={20}
            weight="700"
            color={theme.ink}
          />
          <Space height={4} />
          <Text
            text={user?.email || 'guest@eventhub.app'}
            size={13}
            color={theme.muted}
          />
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: theme.line }]} />

        {/* Menu Items Group 1 */}
        <View style={styles.menuGroup}>
          <MenuItem
            icon={<IconProfile color={theme.primary} size={22} />}
            label="My Profile"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('profile')}
          />
          <MenuItem
            icon={<IconMessage color={theme.primary} size={22} />}
            label="Message"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('message')}
          />
          <MenuItem
            icon={<IconBookmark color={theme.primary} size={22} />}
            label="Bookmarks"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('bookmarks')}
          />
          <MenuItem
            icon={<IconCalendar color={theme.primary} size={22} />}
            label="Calendar"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('calendar')}
          />
          <MenuItem
            icon={<IconMail color={theme.primary} size={22} />}
            label="Contact Us"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('contact')}
          />
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: theme.line }]} />

        {/* Menu Items Group 2 */}
        <View style={styles.menuGroup}>
          <MenuItem
            icon={<IconSettings color={theme.primary} size={22} />}
            label="Settings"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('settings')}
          />
          <MenuItem
            icon={<IconHelp color={theme.primary} size={22} />}
            label="Help Center"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            onPress={() => handleNavigate('help')}
          />
          <MenuItem
            icon={<IconMoon color={theme.primary} size={22} />}
            label="Dark Mode"
            textColor={theme.ink}
            secondaryColor={theme.muted}
            showArrow={false}
            rightContent={
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: '#E4DFDF', true: theme.primary }}
                thumbColor={appColors.white}
                ios_backgroundColor="#E4DFDF"
              />
            }
          />
        </View>

        <Space height={24} />

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: theme.dangerSoft }]}
          activeOpacity={0.8}
          onPress={() => handleNavigate('logout')}
        >
          <View style={styles.logoutIconWrap}>
            <IconLogout color={appColors.danger} size={20} />
          </View>
          <Text text="Logout" size={15} weight="600" color={appColors.danger} />
        </TouchableOpacity>

        <Space height={40} />
      </ScrollView>
    </View>
  );
};

export default MenuScreen;

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.white,
  },
  safeHeader: {
    backgroundColor: appColors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingBottom: 20,
  },

  // Profile
  profileSection: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 28,
    paddingHorizontal: 24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 3,
    right: 3,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#29D697',
    borderWidth: 2,
    borderColor: appColors.white,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginHorizontal: 0,
  },

  // Menu
  menuGroup: {
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  menuIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },

  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#FFF0EF',
  },
  logoutIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE0DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
});
