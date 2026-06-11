import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  Button,
  TextInput,
  Text,
  useTheme as usePaperTheme,
} from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { useInvoice } from '../context/InvoiceContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { RouteProp } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

type ClientDetailsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ClientDetails'
>;

type RouteProps = RouteProp<RootStackParamList, 'ClientDetails'>;

interface Props {
  navigation: ClientDetailsNavigationProp;
  route: RouteProps;
}

const ClientDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const mode = route.params?.mode ?? 'invoice';

  const { currentInvoice, updateClientDetails } = useInvoice();
  const { colors } = useTheme();
  const paperTheme = usePaperTheme();

  const [name, setName] = useState(
    currentInvoice.client?.name || ''
  );
  const [phone, setPhone] = useState(
    currentInvoice.client?.phone || ''
  );
  const [location, setLocation] = useState(
    currentInvoice.client?.location || ''
  );
  const [email, setEmail] = useState(
    currentInvoice.client?.email || ''
  );

  const [eventDate, setEventDate] = useState(
    new Date(currentInvoice.client?.eventDate || Date.now())
  );
  const [dateIssued, setDateIssued] = useState(
    new Date(currentInvoice.client?.dateIssued || Date.now())
  );

  const [advance, setAdvance] = useState(
    String(currentInvoice.client?.advance || '')
  );

  const [showEventPicker, setShowEventPicker] = useState(false);
  const [showIssuedPicker, setShowIssuedPicker] = useState(false);

  const onChangeEventDate = (
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    setShowEventPicker(false);

    if (event.type === 'dismissed') return;

    if (selectedDate) {
      setEventDate(selectedDate);
    }
  };

  const onChangeIssuedDate = (
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    setShowIssuedPicker(false);

    if (event.type === 'dismissed') return;

    if (selectedDate) {
      setDateIssued(selectedDate);
    }
  };

  const handleNext = () => {
    if (!name.trim()) {
      Alert.alert('Invalid Name', 'Please enter client name');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Invalid Phone', 'Phone must be 10 digits');
      return;
    }

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      Alert.alert('Invalid Email', 'Please enter valid email');
      return;
    }

    updateClientDetails({
      name,
      phone,
      location,
      email,
      eventDate:
        mode === 'invoice' ? eventDate.toISOString() : undefined,
      dateIssued:
        mode === 'invoice' ? dateIssued.toISOString() : undefined,
      advance: advance ? Number(advance) : 0,
    });

    navigation.navigate('Preview', { mode });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.container}>
        <Text
          variant="titleLarge"
          style={[styles.title, { color: colors.text }]}
        >
          Client Details
        </Text>

        <TextInput
          label="Client Name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        <TextInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="number-pad"
          maxLength={10}
          mode="outlined"
          style={styles.input}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        <TextInput
          label="Location"
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          mode="outlined"
          style={styles.input}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        {mode === 'invoice' && (
          <>
            <TouchableOpacity
              onPress={() => setShowEventPicker(true)}
              style={[
                styles.dateContainer,
                { borderColor: colors.border },
              ]}
            >
              <Text style={{ color: colors.text }}>
                Event Date
              </Text>
              <Text style={{ color: colors.text }}>
                {eventDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>

            {showEventPicker && (
              <DateTimePicker
                value={eventDate}
                mode="date"
                display={
                  Platform.OS === 'ios'
                    ? 'spinner'
                    : 'default'
                }
                onChange={onChangeEventDate}
              />
            )}

            <TouchableOpacity
              onPress={() => setShowIssuedPicker(true)}
              style={[
                styles.dateContainer,
                { borderColor: colors.border },
              ]}
            >
              <Text style={{ color: colors.text }}>
                Date Issued
              </Text>
              <Text style={{ color: colors.text }}>
                {dateIssued.toLocaleDateString()}
              </Text>
            </TouchableOpacity>

            {showIssuedPicker && (
              <DateTimePicker
                value={dateIssued}
                mode="date"
                display={
                  Platform.OS === 'ios'
                    ? 'spinner'
                    : 'default'
                }
                onChange={onChangeIssuedDate}
              />
            )}
          </>
        )}

        <TextInput
          label="Advance Paid (optional)"
          keyboardType="numeric"
          value={advance}
          onChangeText={setAdvance}
          mode="outlined"
          style={styles.input}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        <Button
          mode="contained"
          onPress={handleNext}
          style={[styles.button, { backgroundColor: colors.primary }]}
          theme={{
            colors: {
              text: colors.text,
              background: colors.card,
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        >
          {mode === 'invoice'
            ? 'Generate Invoice'
            : 'Generate Quotation'}
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, padding: 20 },
  title: { marginBottom: 20, fontWeight: 'bold' },
  input: { marginBottom: 15 },
  dateContainer: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    marginTop: 20,
    borderRadius: 10,
  },
});

export default ClientDetailsScreen;