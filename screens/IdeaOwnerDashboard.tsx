import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeColors } from '@/hooks/use-theme-colors';

const IdeaOwnerDashboard = () => {
  const router = useRouter();
  const { logout } = useAuth();
  const colors = useThemeColors();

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

  const stats = [
    { title: "Total Views", value: "1,248", change: "+12%" },
    { title: "Investor Interest", value: "24", change: "+5%" },
    { title: "Total Investments", value: "₹2,45,000", change: "+8%" },
    { title: "Avg. ROI", value: "18.5%", change: "+2%" }
  ];

  const recentActivities = [
    { id: 1, title: "New investor viewed your idea", time: "2 hours ago" },
    { id: 2, title: "Investment proposal received", time: "1 day ago" },
    { id: 3, title: "Document verification completed", time: "2 days ago" },
    { id: 4, title: "Idea approved and live", time: "3 days ago" }
  ];

  const quickActions = [
    { id: 1, title: "View Analytics", icon: "📊" },
    { id: 2, title: "Chat with Investors", icon: "💬" },
    { id: 3, title: "Upload Documents", icon: "📄" },
    { id: 4, title: "Tax Updates", icon: "💰" },
    { id: 5, title: "Billing Reports", icon: "📈" },
    { id: 6, title: "Payment History", icon: "💳" }
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.ideaOwner.primary }]}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Idea Owner Dashboard</Text>
            <TouchableOpacity onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSubtitle}>
            Manage your idea and track investments
          </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: colors.common.white }]}>
              <Text style={[styles.statTitle, { color: colors.common.gray }]}>{stat.title}</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statChange, { color: colors.ideaOwner.primary }]}>{stat.change}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity key={action.id} style={[styles.actionCard, { backgroundColor: colors.common.white }]}>
                <Text style={[styles.actionIcon, { fontSize: 24 }]}>{action.icon}</Text>
                <Text style={[styles.actionTitle, { color: colors.text }]}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activities</Text>
          <View style={[styles.activitiesList, { backgroundColor: colors.common.white }]}>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[styles.activityIcon, { backgroundColor: colors.ideaOwner.background }]}>
                  <Text>🔔</Text>
                </View>
                <View style={styles.activityContent}>
                  <Text style={[styles.activityTitle, { color: colors.text }]}>{activity.title}</Text>
                  <Text style={[styles.activityTime, { color: colors.common.gray }]}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Idea Status */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Idea Status</Text>
          <View style={[styles.statusCard, { backgroundColor: colors.common.white }]}>
            <View style={styles.statusHeader}>
              <Text style={[styles.ideaName, { color: colors.text }]}>Eco-Friendly Packaging Solution</Text>
              <View style={[styles.statusBadge, { backgroundColor: colors.ideaOwner.primary }]}>
                <Text style={styles.statusText}>Live</Text>
              </View>
            </View>
            <View style={[styles.progressBar, { backgroundColor: colors.common.gray }]}>
              <View style={[styles.progressFill, { width: '75%', backgroundColor: colors.ideaOwner.primary }]}></View>
            </View>
            <Text style={[styles.progressText, { color: colors.common.gray }]}>75% of funding goal reached</Text>
            <View style={styles.statusDetails}>
              <View style={styles.statusDetail}>
                <Text style={[styles.detailLabel, { color: colors.common.gray }]}>Goal:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>₹5,00,000</Text>
              </View>
              <View style={styles.statusDetail}>
                <Text style={[styles.detailLabel, { color: colors.common.gray }]}>Raised:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>₹3,75,000</Text>
              </View>
              <View style={styles.statusDetail}>
                <Text style={[styles.detailLabel, { color: colors.common.gray }]}>Days Left:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>45</Text>
              </View>
            </View>
          </View>
        </View>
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
  },
  header: {
    width: '100%',
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#F0FDF4',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 24,
  },
  statCard: {
    width: '48%',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statTitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '30%',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 12,
    textAlign: 'center',
  },
  activitiesList: {
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  activityItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
  },
  statusCard: {
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  ideaName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 14,
    marginBottom: 16,
  },
  statusDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusDetail: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default IdeaOwnerDashboard;