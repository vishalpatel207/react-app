import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';

const LoginScreen = () => {
  const router = useRouter();
  const [userType, setUserType] = useState<'idea-owner' | 'investor'>('idea-owner');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose Your Role</Text>
          <Text style={styles.subtitle}>Select how you want to access DreamBridge</Text>
        </View>

        <View style={styles.roleSelection}>
          <TouchableOpacity 
            style={[styles.roleCard, userType === 'idea-owner' && styles.selectedRoleCard]}
            onPress={() => setUserType('idea-owner')}
          >
            <Text style={[styles.roleTitle, userType === 'idea-owner' && styles.selectedRoleTitle]}>Idea Owner</Text>
            <Text style={styles.roleDescription}>Share your innovative ideas with potential investors</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.roleCard, userType === 'investor' && styles.selectedRoleCard]}
            onPress={() => setUserType('investor')}
          >
            <Text style={[styles.roleTitle, userType === 'investor' && styles.selectedRoleTitle]}>Investor</Text>
            <Text style={styles.roleDescription}>Discover and invest in promising business ideas</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => {
            if (userType === 'idea-owner') {
              router.push('/idea-owner/login');
            } else {
              router.push('/investor/login');
            }
          }}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text 
              style={styles.signupLink}
              onPress={() => {
                if (userType === 'idea-owner') {
                  router.push('/idea-owner/signup');
                } else {
                  router.push('/investor/signup');
                }
              }}
            >
              Sign Up
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  roleSelection: {
    gap: 24,
    marginBottom: 40,
  },
  roleCard: {
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  selectedRoleCard: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 12,
  },
  selectedRoleTitle: {
    color: '#3B82F6',
  },
  roleDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#6B7280',
  },
  signupLink: {
    color: '#3B82F6',
    fontWeight: '600',
  },
});

export default LoginScreen;