import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeColors } from '@/hooks/use-theme-colors';

const ProfileScreen = () => {
  const router = useRouter();
  const { logout } = useAuth();
  const colors = useThemeColors();
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  // Removed darkMode state since dark mode is disabled

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          onPress: async () => {
            try {
              await logout();
              router.replace('/');
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          }
        }
      ]
    );
  };

  const menuItems = [
    { id: 1, title: "Account Settings", icon: "⚙️", action: () => console.log("Account Settings") },
    { id: 2, title: "Payment Methods", icon: "💳", action: () => console.log("Payment Methods") },
    { id: 3, title: "Security", icon: "🔒", action: () => console.log("Security") },
    { id: 4, title: "Privacy Policy", icon: "📜", action: () => console.log("Privacy Policy") },
    { id: 5, title: "Help & Support", icon: "❓", action: () => console.log("Help & Support") },
    { id: 6, title: "About DreamBridge", icon: "ℹ️", action: () => console.log("About DreamBridge") },
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.common.blue }]}>
          <View style={styles.profileHeader}>
            <View style={[styles.avatar, { backgroundColor: colors.common.white }]}>
              <Text style={[styles.avatarText, { color: colors.common.blue }]}>JD</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: colors.common.white }]}>John Doe</Text>
              <Text style={[styles.profileEmail, { color: '#EFF6FF' }]}>john.doe@example.com</Text>
              <View style={[styles.profileTypeContainer, { backgroundColor: colors.common.darkBlue }]}>
                <Text style={styles.profileType}>Idea Owner</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.common.white }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>24</Text>
            <Text style={[styles.statLabel, { color: colors.common.gray }]}>Ideas Posted</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.common.white }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>₹2,45,000</Text>
            <Text style={[styles.statLabel, { color: colors.common.gray }]}>Total Funding</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.common.white }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>18</Text>
            <Text style={[styles.statLabel, { color: colors.common.gray }]}>Investors</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={[styles.menuSection, { backgroundColor: colors.common.white }]}>
          {menuItems.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.menuItem}
              onPress={item.action}
            >
              <View style={styles.menuItemLeft}>
                <Text style={[styles.menuIcon, { fontSize: 20 }]}>{item.icon}</Text>
                <Text style={[styles.menuTitle, { color: colors.text }]}>{item.title}</Text>
              </View>
              <Text style={[styles.arrow, { color: colors.common.gray }]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings Section */}
        <View style={[styles.settingsSection, { backgroundColor: colors.common.white }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
          
          <View style={styles.settingItem}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Push Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.common.gray, true: colors.common.blue }}
              thumbColor={notifications ? colors.common.white : colors.common.white}
            />
          </View>
          
          <View style={styles.settingItem}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Email Updates</Text>
            <Switch
              value={emailUpdates}
              onValueChange={setEmailUpdates}
              trackColor={{ false: colors.common.gray, true: colors.common.blue }}
              thumbColor={emailUpdates ? colors.common.white : colors.common.white}
            />
          </View>
          
          {/* Removed Dark Mode Toggle */}
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: '#EF4444' }]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  header: {
    width: '100%',
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 16,
    marginBottom: 8,
  },
  profileTypeContainer: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  profileType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 24,
  },
  statCard: {
    borderRadius: 16,
    padding: 16,
    width: '31%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  menuSection: {
    borderRadius: 16,
    marginHorizontal: 24,
    marginTop: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 16,
  },
  menuTitle: {
    fontSize: 16,
  },
  arrow: {
    fontSize: 24,
  },
  settingsSection: {
    borderRadius: 16,
    marginHorizontal: 24,
    marginTop: 24,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingTitle: {
    fontSize: 16,
  },
  logoutButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 24,
    marginTop: 32,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default ProfileScreen;