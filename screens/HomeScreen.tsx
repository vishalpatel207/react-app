import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useThemeColors } from '@/hooks/use-theme-colors';

const HomeScreen = () => {
  const router = useRouter();
  const colors = useThemeColors();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.common.blue }]}>
          <Text style={styles.title}>DreamBridge</Text>
          <Text style={styles.subtitle}>
            Connecting Ideas with Investors
          </Text>
        </View>

        {/* Navigation Bar */}
        <View style={[styles.navBar, { backgroundColor: colors.common.white }]}>
          <TouchableOpacity style={styles.navButton} onPress={() => router.push('/login')}>
            <Text style={[styles.navButtonText, { color: colors.common.blue }]}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton} onPress={() => router.push('/services')}>
            <Text style={[styles.navButtonText, { color: colors.common.blue }]}>Services</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton} onPress={() => router.push('/how-it-works')}>
            <Text style={[styles.navButtonText, { color: colors.common.blue }]}>How It Works</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={[styles.welcomeTitle, { color: colors.text }]}>
            Welcome to DreamBridge Platform
          </Text>
          
          <Text style={[styles.welcomeSubtitle, { color: colors.common.gray }]}>
            Your gateway to transform ideas into reality through strategic investments
          </Text>

          {/* User Type Selection */}
          <View style={styles.userTypeSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>I'm an...</Text>
            
            <View style={styles.userTypeCards}>
              {/* Idea Owner Card */}
              <TouchableOpacity 
                style={[styles.userTypeCard, { backgroundColor: colors.common.white }]}
                onPress={() => router.push('/idea-owner/signup')}
              >
                <View style={[styles.userTypeIcon, { backgroundColor: colors.ideaOwner.background }]}>
                  <Text style={[styles.iconText, { color: colors.ideaOwner.primary }]}>💡</Text>
                </View>
                <Text style={[styles.userTypeTitle, { color: colors.text }]}>Idea Owner</Text>
                <Text style={[styles.userTypeDescription, { color: colors.common.gray }]}>
                  Have a brilliant idea? Share it with potential investors.
                </Text>
                <TouchableOpacity 
                  style={[styles.secondaryButton, { 
                    borderColor: colors.ideaOwner.primary,
                    backgroundColor: colors.common.white
                  }]}
                  onPress={(e) => {
                    e.stopPropagation();
                    router.push('/idea-owner/login');
                  }}
                >
                  <Text style={[styles.secondaryButtonText, { color: colors.ideaOwner.primary }]}>Login</Text>
                </TouchableOpacity>
              </TouchableOpacity>

              {/* Investor Card */}
              <TouchableOpacity 
                style={[styles.userTypeCard, { backgroundColor: colors.common.white }]}
                onPress={() => router.push('/investor/signup')}
              >
                <View style={[styles.userTypeIcon, { backgroundColor: colors.investor.background }]}>
                  <Text style={[styles.iconText, { color: colors.investor.primary }]}>💰</Text>
                </View>
                <Text style={[styles.userTypeTitle, { color: colors.text }]}>Investor</Text>
                <Text style={[styles.userTypeDescription, { color: colors.common.gray }]}>
                  Looking for promising investments? Find your next opportunity.
                </Text>
                <TouchableOpacity 
                  style={[styles.secondaryButton, styles.investorButton, { 
                    borderColor: colors.investor.primary,
                    backgroundColor: colors.common.white
                  }]}
                  onPress={(e) => {
                    e.stopPropagation();
                    router.push('/investor/login');
                  }}
                >
                  <Text style={[styles.secondaryButtonText, { color: colors.investor.primary }]}>Login</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </View>
          </View>

          {/* How It Works Button */}
          <TouchableOpacity 
            style={[styles.howItWorksButton, { backgroundColor: colors.dreambridge.primary }]}
            onPress={() => router.push('/how-it-works')}
          >
            <Text style={[styles.buttonTitle, { color: colors.common.white }]}>How It Works</Text>
            <Text style={[styles.buttonSubtitle, { color: colors.common.white }]}>
              Learn about our platform and processes
            </Text>
          </TouchableOpacity>

          {/* Features Section */}
          <View style={styles.featuresSection}>
            <Text style={[styles.featuresTitle, { color: colors.text }]}>
              Why Choose DreamBridge?
            </Text>
            
            <View style={styles.featuresList}>
              <View style={[styles.featureItem, { backgroundColor: colors.common.white }]}>
                <View style={[styles.featureIconBackground1, { backgroundColor: '#DBEAFE' }]}>
                  <Text style={[styles.featureIcon, { color: colors.common.blue }]}>✓</Text>
                </View>
                <Text style={[styles.featureText, { color: colors.text }]}>
                  Verified and vetted business ideas
                </Text>
              </View>
              
              <View style={[styles.featureItem, { backgroundColor: colors.common.white }]}>
                <View style={[styles.featureIconBackground2, { backgroundColor: '#DCFCE7' }]}>
                  <Text style={[styles.featureIcon, { color: colors.ideaOwner.primary }]}>✓</Text>
                </View>
                <Text style={[styles.featureText, { color: colors.text }]}>
                  Transparent investment tracking
                </Text>
              </View>
              
              <View style={[styles.featureItem, { backgroundColor: colors.common.white }]}>
                <View style={[styles.featureIconBackground3, { backgroundColor: '#EDE9FE' }]}>
                  <Text style={[styles.featureIcon, { color: colors.investor.primary }]}>✓</Text>
                </View>
                <Text style={[styles.featureText, { color: colors.text }]}>
                  Direct communication with idea owners
                </Text>
              </View>
              
              <View style={[styles.featureItem, { backgroundColor: colors.common.white }]}>
                <View style={[styles.featureIconBackground4, { backgroundColor: '#FEF3C7' }]}>
                  <Text style={[styles.featureIcon, { color: colors.dreambridge.primary }]}>✓</Text>
                </View>
                <Text style={[styles.featureText, { color: colors.text }]}>
                  Legal and compliance support
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.common.gray }]}>
            © 2025 DreamBridge. All rights reserved.
          </Text>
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
    alignItems: 'center',
  },
  header: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  navButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 32,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    marginBottom: 32,
    textAlign: 'center',
  },
  userTypeSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  userTypeCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  userTypeCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  userTypeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconText: {
    fontSize: 32,
  },
  userTypeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  userTypeDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  secondaryButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  investorButton: {
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  howItWorksButton: {
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    marginBottom: 32,
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  buttonSubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  featuresSection: {
    marginTop: 20,
  },
  featuresTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  featuresList: {
    flexDirection: 'column',
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  featureIconBackground1: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureIconBackground2: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureIconBackground3: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureIconBackground4: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureIcon: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  featureText: {
    flex: 1,
    fontSize: 16,
  },
  footer: {
    marginTop: 40,
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  footerText: {
    textAlign: 'center',
  },
});

export default HomeScreen;