import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const UnifiedDashboard = () => {
  const router = useRouter();

  const quickActions = [
    { id: 1, title: "My Ideas", icon: "💡", color: "#F59E0B", route: "/idea-owner/dashboard" as const },
    { id: 2, title: "Investments", icon: "💰", color: "#10B981", route: "/investor/dashboard" as const },
    { id: 3, title: "Messages", icon: "💬", color: "#3B82F6", route: null },
    { id: 4, title: "Analytics", icon: "📊", color: "#8B5CF6", route: null },
    { id: 5, title: "Documents", icon: "📄", color: "#EF4444", route: null },
    { id: 6, title: "Profile", icon: "👤", color: "#06B6D4", route: "/profile" as const },
  ];

  const stats = [
    { title: "Total Ideas", value: "5", change: "+2" },
    { title: "Active Investments", value: "3", change: "+1" },
    { title: "Total Value", value: "₹15,45,000", change: "+12%" },
    { title: "Connections", value: "42", change: "+5" }
  ];

  const recentActivities = [
    { id: 1, title: "New investor interested in Eco-Packaging", time: "2 hours ago", type: "idea" },
    { id: 2, title: "Investment of ₹2,50,000 received", time: "1 day ago", type: "investment" },
    { id: 3, title: "Document verification completed", time: "2 days ago", type: "document" },
    { id: 4, title: "New message from investor", time: "3 days ago", type: "message" }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Dashboard</Text>
            <TouchableOpacity onPress={() => router.push('/profile')}>
              <Text style={styles.profileText}>Profile</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSubtitle}>
            Welcome back, John! Here's what's happening today.
          </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statTitle}>{stat.title}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statChange}>{stat.change}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity 
                key={action.id} 
                style={styles.actionCard}
                onPress={() => action.route && router.push(action.route)}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: `${action.color}20` }]}>
                  <Text style={[styles.actionIcon, { color: action.color }]}>{action.icon}</Text>
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          <View style={styles.activitiesList}>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[
                  styles.activityIcon, 
                  { 
                    backgroundColor: activity.type === 'idea' ? '#F59E0B20' : 
                                   activity.type === 'investment' ? '#10B98120' : 
                                   activity.type === 'document' ? '#3B82F620' : '#8B5CF620'
                  }
                ]}>
                  <Text style={[
                    styles.activityIconText,
                    { 
                      color: activity.type === 'idea' ? '#F59E0B' : 
                             activity.type === 'investment' ? '#10B981' : 
                             activity.type === 'document' ? '#3B82F6' : '#8B5CF6'
                    }
                  ]}>
                    {activity.type === 'idea' ? '💡' : 
                     activity.type === 'investment' ? '💰' : 
                     activity.type === 'document' ? '📄' : '💬'}
                  </Text>
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <View style={styles.eventsList}>
            <View style={styles.eventItem}>
              <View style={styles.eventDate}>
                <Text style={styles.eventDay}>15</Text>
                <Text style={styles.eventMonth}>JUN</Text>
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>Investor Meetup</Text>
                <Text style={styles.eventTime}>2:00 PM - 5:00 PM</Text>
                <Text style={styles.eventLocation}>Online via Zoom</Text>
              </View>
            </View>
            
            <View style={styles.eventItem}>
              <View style={styles.eventDate}>
                <Text style={styles.eventDay}>18</Text>
                <Text style={styles.eventMonth}>JUN</Text>
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>Quarterly Review</Text>
                <Text style={styles.eventTime}>10:00 AM - 12:00 PM</Text>
                <Text style={styles.eventLocation}>DreamBridge Office</Text>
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
    backgroundColor: '#F3F4F6',
  },
  container: {
    flexGrow: 1,
  },
  header: {
    width: '100%',
    padding: 24,
    backgroundColor: '#3B82F6',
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
  profileText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#EFF6FF',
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
    backgroundColor: 'white',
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
    color: '#6B7280',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '30%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 20,
  },
  actionTitle: {
    fontSize: 12,
    color: '#1F2937',
    textAlign: 'center',
  },
  activitiesList: {
    backgroundColor: 'white',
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
  activityIconText: {
    fontSize: 18,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    color: '#1F2937',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  eventsList: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  eventItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  eventDate: {
    alignItems: 'center',
    marginRight: 16,
  },
  eventDay: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  eventMonth: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  eventLocation: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export default UnifiedDashboard;