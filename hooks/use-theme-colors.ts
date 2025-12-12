import { Colors } from '@/constants/theme';

export function useThemeColors() {
  // Always use light theme colors
  const colors = Colors.light;
  
  return {
    ...colors,
    // Custom colors for different user roles
    ideaOwner: {
      primary: '#10B981', // green-500
      secondary: '#059669', // green-600
      background: '#ECFDF5', // green-50
    },
    investor: {
      primary: '#8B5CF6', // purple-500
      secondary: '#7C3AED', // purple-600
      background: '#F3E8FF', // purple-50
    },
    dreambridge: {
      primary: '#F59E0B', // amber-500
      secondary: '#D97706', // amber-600
      background: '#FFFBEB', // amber-50
    },
    // Common colors
    common: {
      blue: '#3B82F6', // blue-500
      darkBlue: '#1D4ED8', // blue-700
      gray: '#6B7280', // gray-500
      lightGray: '#F9FAFB', // gray-50
      white: '#FFFFFF',
      black: '#000000',
    }
  };
}