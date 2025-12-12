import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserRole = 'idea-owner' | 'investor' | null;

interface AuthContextType {
  userRole: UserRole;
  isLoggedIn: boolean;
  login: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  signup: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is already logged in when app starts
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const storedRole = await AsyncStorage.getItem('userRole');
        const storedLoginStatus = await AsyncStorage.getItem('isLoggedIn');
        
        if (storedRole && storedLoginStatus === 'true') {
          setUserRole(storedRole as UserRole);
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (role: UserRole) => {
    try {
      await AsyncStorage.setItem('userRole', role || '');
      await AsyncStorage.setItem('isLoggedIn', 'true');
      setUserRole(role);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userRole');
      await AsyncStorage.removeItem('isLoggedIn');
      setUserRole(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  };

  const signup = async (role: UserRole) => {
    // For signup, we just store the role but don't automatically log in
    // User will need to go through login after signup
    try {
      await AsyncStorage.setItem('userRole', role || '');
    } catch (error) {
      console.error('Error during signup:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ userRole, isLoggedIn, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};