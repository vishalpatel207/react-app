import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useThemeColors } from '@/hooks/use-theme-colors';

const HowItWorks = () => {
  const router = useRouter();
  const colors = useThemeColors();

  const steps = [
    {
      id: 1,
      title: "Sign Up",
      description: "Create an account as either an Idea Owner or Investor",
      icon: "📝",
      color: colors.common.blue
    },
    {
      id: 2,
      title: "Verify Profile",
      description: "Complete your profile and get verified by our team",
      icon: "✅",
      color: colors.ideaOwner.primary
    },
    {
      id: 3,
      title: "Submit Idea / Browse Ideas",
      description: "Idea Owners submit their concepts, Investors browse opportunities",
      icon: "💡",
      color: colors.dreambridge.primary
    },
    {
      id: 4,
      title: "Connect & Communicate",
      description: "Engage directly with potential partners through our messaging system",
      icon: "💬",
      color: colors.investor.primary
    },
    {
      id: 5,
      title: "Review & Invest",
      description: "Investors review proposals and make investment decisions",
      icon: "💰",
      color: "#EF4444"
    },
    {
      id: 6,
      title: "Track Progress",
      description: "Monitor investment performance and idea development",
      icon: "📈",
      color: "#06B6D4"
    }
  ];

  const userRoles = [
    {
      type: "Idea Owner",
      features: [
        "Submit innovative business ideas",
        "Connect with verified investors",
        "Track investment progress",
        "Access legal and financial support",
        "Receive mentorship from industry experts"
      ],
      color: colors.ideaOwner.primary,
      bgColor: colors.ideaOwner.background
    },
    {
      type: "Investor",
      features: [
        "Browse vetted business ideas",
        "Evaluate investment opportunities",
        "Manage investment portfolio",
        "Communicate directly with idea owners",
        "Track ROI and performance metrics"
      ],
      color: colors.investor.primary,
      bgColor: colors.investor.background
    }
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.common.blue }]}>
          <Text style={styles.title}>How DreamBridge Works</Text>
          <Text style={styles.subtitle}>
            A simple process to connect ideas with investments
          </Text>
        </View>

        {/* Process Steps */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Simple 6-Step Process</Text>
          <View style={styles.stepsContainer}>
            {steps.map((step, index) => (
              <View key={step.id} style={styles.stepItem}>
                <View style={[styles.stepNumberContainer, { backgroundColor: colors.common.blue }]}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <View style={styles.stepContent}>
                  <View style={[styles.stepIconContainer, { backgroundColor: `${step.color}20` }]}>
                    <Text style={[styles.stepIcon, { color: step.color }]}>{step.icon}</Text>
                  </View>
                  <Text style={[styles.stepTitle, { color: colors.text }]}>{step.title}</Text>
                  <Text style={[styles.stepDescription, { color: colors.common.gray }]}>{step.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* User Roles */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>User Roles & Features</Text>
          <View style={styles.rolesContainer}>
            {userRoles.map((role, index) => (
              <View key={index} style={[styles.roleCard, { 
                borderLeftColor: role.color,
                backgroundColor: colors.common.white
              }]}>
                <Text style={[styles.roleTitle, { color: role.color }]}>{role.type}</Text>
                <View style={styles.featuresList}>
                  {role.features.map((feature, featureIndex) => (
                    <View key={featureIndex} style={styles.featureItem}>
                      <Text style={[styles.checkmark, { color: colors.ideaOwner.primary }]}>✓</Text>
                      <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
                    </View>
                  ))}
                </View>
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
              style={[styles.primaryButton, { backgroundColor: colors.investor.primary }]}
              onPress={() => router.push('/investor/signup')}
            >
              <Text style={styles.primaryButtonText}>Become an Investor</Text>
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
  stepsContainer: {
    // No additional styles needed
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  stepNumberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumber: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepIcon: {
    fontSize: 24,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  rolesContainer: {
    gap: 24,
  },
  roleCard: {
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  featuresList: {
    // No additional styles needed
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  checkmark: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
    width: 20,
  },
  featureText: {
    fontSize: 14,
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
});

export default HowItWorks;