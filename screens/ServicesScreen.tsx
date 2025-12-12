import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useThemeColors } from '@/hooks/use-theme-colors';

const ServicesScreen = () => {
  const router = useRouter();
  const colors = useThemeColors();

  const services = [
    {
      id: 1,
      title: "Idea Validation",
      description: "Get your business idea professionally evaluated by industry experts to assess viability and market potential.",
      icon: "🔍",
      color: colors.common.blue
    },
    {
      id: 2,
      title: "Investor Matching",
      description: "Connect with verified investors who align with your business sector and funding requirements.",
      icon: "🤝",
      color: colors.ideaOwner.primary
    },
    {
      id: 3,
      title: "Legal Support",
      description: "Access legal expertise for contracts, intellectual property protection, and compliance matters.",
      icon: "⚖️",
      color: colors.investor.primary
    },
    {
      id: 4,
      title: "Financial Planning",
      description: "Professional financial modeling and forecasting to present to potential investors.",
      icon: "💰",
      color: colors.dreambridge.primary
    },
    {
      id: 5,
      title: "Marketing Strategy",
      description: "Develop compelling marketing plans to attract customers and investors alike.",
      icon: "📢",
      color: "#EF4444"
    },
    {
      id: 6,
      title: "Mentorship Program",
      description: "Get guidance from successful entrepreneurs and industry veterans.",
      icon: "👨‍🏫",
      color: "#06B6D4"
    }
  ];

  const features = [
    "Verified investor network",
    "Secure document sharing",
    "Real-time investment tracking",
    "Comprehensive analytics",
    "Legal document templates",
    "24/7 customer support"
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.common.blue }]}>
          <Text style={styles.title}>Our Services</Text>
          <Text style={styles.subtitle}>
            Comprehensive solutions to transform your ideas into successful businesses
          </Text>
        </View>

        {/* Services Grid */}
        <View style={styles.servicesContainer}>
          {services.map((service) => (
            <View key={service.id} style={[styles.serviceCard, { backgroundColor: colors.common.white }]}>
              <View style={[styles.iconContainer, { backgroundColor: `${service.color}20` }]}>
                <Text style={[styles.serviceIcon, { color: service.color }]}>{service.icon}</Text>
              </View>
              <Text style={[styles.serviceTitle, { color: colors.text }]}>{service.title}</Text>
              <Text style={[styles.serviceDescription, { color: colors.common.gray }]}>{service.description}</Text>
            </View>
          ))}
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Platform Features</Text>
          <View style={[styles.featuresList, { backgroundColor: colors.common.white }]}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Text style={[styles.checkmark, { color: colors.ideaOwner.primary }]}>✓</Text>
                <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA Section */}
        <View style={[styles.ctaSection, { backgroundColor: colors.common.lightGray }]}>
          <Text style={[styles.ctaTitle, { color: colors.text }]}>Ready to Get Started?</Text>
          <Text style={[styles.ctaSubtitle, { color: colors.common.gray }]}>
            Join thousands of entrepreneurs and investors who have transformed ideas into reality
          </Text>
          
          <View style={styles.ctaButtons}>
            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: colors.ideaOwner.primary }]}
              onPress={() => router.push('/idea-owner/signup')}
            >
              <Text style={styles.primaryButtonText}>Share Your Idea</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.secondaryButton, { 
                backgroundColor: colors.common.white,
                borderColor: colors.investor.primary
              }]}
              onPress={() => router.push('/investor/signup')}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.investor.primary }]}>Become an Investor</Text>
            </TouchableOpacity>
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
    paddingBottom: 24,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#EFF6FF',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 24,
  },
  serviceCard: {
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  serviceDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  featuresList: {
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  checkmark: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    flex: 1,
  },
  ctaSection: {
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    marginTop: 32,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  ctaButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
  },
  primaryButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flex: 1,
    maxWidth: 200,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    flex: 1,
    maxWidth: 200,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ServicesScreen;