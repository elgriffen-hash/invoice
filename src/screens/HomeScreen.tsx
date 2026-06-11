import React, { useLayoutEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text, IconButton } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { DrawerActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../types';
import { useInvoice } from '../context/InvoiceContext';
import { useTheme } from '../context/ThemeContext';

type HomeScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { startNewInvoice } = useInvoice();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#0f172a' : '#ffffff',
    text: isDark ? '#ffffff' : '#22313f',
    accent: '#6c4ab6',
    buttonPrimary: '#6c4ab6',
    border: isDark ? '#334155' : '#ccc',
  };

  // ✅ Proper Header Setup
  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <IconButton
          icon="menu"
          onPress={() =>
            navigation.dispatch(DrawerActions.openDrawer())
          }
        />
      ),
      headerRight: () => (
        <IconButton
          icon={isDark ? 'weather-sunny' : 'weather-night'}
          onPress={toggleTheme}
        />
      ),
      headerStyle: {
        backgroundColor: colors.background,
      },
      headerTitleStyle: {
        color: colors.text,
      },
    });
  }, [navigation, isDark]);

  const handleCreateBill = () => {
    startNewInvoice();
    navigation.navigate('EventSelection', {
      mode: 'invoice',
    });
  };

  const handleCreateQuotation = () => {
    startNewInvoice();
    navigation.navigate('EventSelection', {
      mode: 'quotation',
    });
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text
            variant="headlineLarge"
            style={[styles.title, { color: colors.text }]}
          >
            GP STUDIO
          </Text>
          <Text
            style={[
              styles.owner,
              { color: isDark ? '#fbbf24' : colors.accent },
            ]}
          >
            BhorBox
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.content}>
          <Button
            mode="contained"
            onPress={handleCreateBill}
            style={[
              styles.primaryButton,
              { backgroundColor: colors.buttonPrimary },
            ]}
          >
            Create Bill
          </Button>

          <Button
            mode="outlined"
            onPress={handleCreateQuotation}
            style={[
              styles.primaryButton,
              { borderColor: colors.border },
            ]}
            textColor={colors.text}
          >
            Create Quotation
          </Button>

          <Button
            mode="outlined"
            onPress={() => navigation.navigate('History')}
            style={[
              styles.secondaryButton,
              { borderColor: colors.border },
            ]}
            textColor={colors.text}
          >
            History
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 60,
  },
  title: {
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  owner: {
    marginTop: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  primaryButton: {
    borderRadius: 14,
    marginBottom: 18,
    paddingVertical: 8,
  },
  secondaryButton: {
    borderRadius: 14,
    paddingVertical: 8,
  },
});

export default HomeScreen;