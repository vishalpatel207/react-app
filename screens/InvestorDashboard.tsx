import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeColors } from '@/hooks/use-theme-colors';

const InvestorDashboard = () => {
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

  const portfolioStats = [
    { title: "Total Investments", value: "₹12,45,000", change: "+15%" },
    { title: "Active Investments", value: "8", change: "+2" },
    { title: "Avg. ROI", value: "16.8%", change: "+1.2%" },
    { title: "Returns Earned", value: "₹2,18,000", change: "+12%" }
  ];

  const recentInvestments = [
    { id: 1, idea: "Eco-Friendly Packaging", invested: "₹2,50,000", roi: "18.5%", status: "Active" },
    { id: 2, idea: "AI-Powered Education", invested: "₹1,80,000", roi: "15.2%", status: "Active" },
    { id: 3, idea: "Healthcare Analytics", invested: "₹3,20,000", roi: "22.1%", status: "Completed" },
    { id: 4, idea: "Renewable Energy", invested: "₹1,50,000", roi: "0%", status: "Pending" }
  ];

  const quickActions = [
    { id: 1, title: "Browse Ideas", icon: "💡" },
    { id: 2, title: "My Portfolio", icon: "💼" },
    { id: 3, title: "ROI Tracker", icon: "📈" },
    { id: 4, title: "Compliance", icon: "📋" },
    { id: 5, title: "Financial Reports", icon: "📊" },
    { id: 6, title: "Messages", icon: "✉️" }
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.investor.primary }]}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Investor Dashboard</Text>
            <TouchableOpacity onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSubtitle}>
            Track your investments and discover new opportunities
          </Text>
        </View>

        {/* Portfolio Stats */}
        <View style={styles.statsContainer}>
          {portfolioStats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: colors.common.white }]}>
              <Text style={[styles.statTitle, { color: colors.common.gray }]}>{stat.title}</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statChange, { color: '#10B981' }]}>{stat.change}</Text>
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

        {/* Recent Investments */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Investments</Text>
          <View style={[styles.investmentsList, { backgroundColor: colors.common.white }]}>
            {recentInvestments.map((investment) => (
              <View key={investment.id} style={styles.investmentItem}>
                <View style={styles.investmentHeader}>
                  <Text style={[styles.ideaName, { color: colors.text }]}>{investment.idea}</Text>
                  <View style={[
                    styles.statusBadge, 
                    { backgroundColor: investment.status === 'Active' ? colors.investor.primary : 
                                     investment.status === 'Completed' ? colors.common.blue : colors.dreambridge.primary }
                  ]}>
                    <Text style={styles.statusText}>{investment.status}</Text>
                  </View>
                </View>
                <View style={styles.investmentDetails}>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.common.gray }]}>Invested:</Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>{investment.invested}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.common.gray }]}>ROI:</Text>
                    <Text style={[styles.detailValue, { color: '#10B981' }]}>{investment.roi}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Market Insights */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Market Insights</Text>
          <View style={[styles.insightsCard, { backgroundColor: colors.common.white }]}>
            <Text style={[styles.insightsTitle, { color: colors.text }]}>Top Performing Sectors</Text>
            <View style={styles.sectorList}>
              {[
                { name: "Technology", percentage: "28%", color: colors.common.blue },
                { name: "Healthcare", percentage: "22%", color: colors.ideaOwner.primary },
                { name: "Renewable Energy", percentage: "18%", color: colors.dreambridge.primary },
                { name: "Education", percentage: "15%", color: colors.investor.primary },
                { name: "Consumer Goods", percentage: "12%", color: "#EF4444" },
                { name: "Others", percentage: "5%", color: colors.common.gray }
              ].map((sector, index) => (
                <View key={index} style={styles.sectorItem}>
                  <View style={styles.sectorInfo}>
                    <View style={[styles.sectorColor, { backgroundColor: sector.color }]}></View>
                    <Text style={[styles.sectorName, { color: colors.text }]}>{sector.name}</Text>
                  </View>
                  <Text style={[styles.sectorPercentage, { color: colors.text }]}>{sector.percentage}</Text>
                </View>
              ))}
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
    color: '#F3E8FF',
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
  investmentsList: {
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  investmentItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  investmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ideaName: {
    fontSize: 16,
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
  investmentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailRow: {
    flexDirection: 'row',
  },
  detailLabel: {
    fontSize: 14,
    marginRight: 8,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  insightsCard: {
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  insightsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectorList: {
    // No additional styles needed
  },
  sectorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  sectorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectorColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  sectorName: {
    fontSize: 14,
  },
  sectorPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default InvestorDashboard;