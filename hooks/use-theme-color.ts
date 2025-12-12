/**
 * Custom hook for theme colors that only supports light mode
 */

import { Colors } from '@/constants/theme';

// Simple hook that always returns light theme colors
export function useThemeColor(
  props: { light?: string },
  colorName: keyof typeof Colors.light
) {
  const colorFromProps = props.light;

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors.light[colorName];
  }
}