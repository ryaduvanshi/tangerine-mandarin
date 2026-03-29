import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  getSelectedCity,
  saveSelectedCity,
  getFilters,
  saveFilters,
  clearAllData,
  getSavedActivities,
} from '../../utils/storage';
import {
  CITIES,
  ACTIVITY_TYPES,
  EXPENSE_LEVELS,
  EFFORT_LEVELS,
} from '../../constants/activities';
import type { Filters } from '../../utils/storage';

export default function SettingsScreen() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [filters, setFilters] = useState<Filters>({
    type: 'All',
    expense: 'All',
    effort: 'All',
  });
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const city = await getSelectedCity();
    const currentFilters = await getFilters();
    const saved = await getSavedActivities();
    
    setSelectedCity(city || '');
    setFilters(currentFilters);
    setSavedCount(saved.length);
  };

  const handleCityChange = async (cityId: string) => {
    setSelectedCity(cityId);
    await saveSelectedCity(cityId);
    Alert.alert('City Changed', `Now showing activities for ${CITIES.find(c => c.id === cityId)?.name}`);
  };

  const handleFilterChange = async (filterType: keyof Filters, value: string) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    await saveFilters(newFilters);
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will reset your city selection, saved activities, and filters. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* City Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>City</Text>
        <View style={styles.optionsGrid}>
          {CITIES.map((city) => (
            <TouchableOpacity
              key={city.id}
              style={[
                styles.optionButton,
                selectedCity === city.id && styles.optionButtonSelected,
              ]}
              onPress={() => handleCityChange(city.id)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedCity === city.id && styles.optionTextSelected,
                ]}
              >
                {city.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Filters */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Filters</Text>
        
        {/* Activity Type */}
        <Text style={styles.filterLabel}>Activity Type</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          {ACTIVITY_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterButton,
                filters.type === type && styles.filterButtonSelected,
              ]}
              onPress={() => handleFilterChange('type', type)}
            >
              <Text
                style={[
                  styles.filterText,
                  filters.type === type && styles.filterTextSelected,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Expense */}
        <Text style={styles.filterLabel}>Expense</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          {EXPENSE_LEVELS.map((expense) => (
            <TouchableOpacity
              key={expense}
              style={[
                styles.filterButton,
                filters.expense === expense && styles.filterButtonSelected,
              ]}
              onPress={() => handleFilterChange('expense', expense)}
            >
              <Text
                style={[
                  styles.filterText,
                  filters.expense === expense && styles.filterTextSelected,
                ]}
              >
                {expense}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Effort */}
        <Text style={styles.filterLabel}>Effort Level</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          {EFFORT_LEVELS.map((effort) => (
            <TouchableOpacity
              key={effort}
              style={[
                styles.filterButton,
                filters.effort === effort && styles.filterButtonSelected,
              ]}
              onPress={() => handleFilterChange('effort', effort)}
            >
              <Text
                style={[
                  styles.filterText,
                  filters.effort === effort && styles.filterTextSelected,
                ]}
              >
                {effort}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Statistics</Text>
        <View style={styles.statCard}>
          <Ionicons name="bookmark" size={24} color="#FFF" />
          <Text style={styles.statNumber}>{savedCount}</Text>
          <Text style={styles.statLabel}>Saved Activities</Text>
        </View>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        <TouchableOpacity
          style={styles.dangerButton}
          onPress={handleClearData}
        >
          <Ionicons name="trash-outline" size={20} color="#FF4444" />
          <Text style={styles.dangerButtonText}>Clear All Data</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 16,
  },
  optionsGrid: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#2a2a2a',
  },
  optionButtonSelected: {
    borderColor: '#FFF',
    backgroundColor: '#2a2a2a',
  },
  optionText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
    textAlign: 'center',
  },
  optionTextSelected: {
    color: '#FFF',
  },
  filterLabel: {
    fontSize: 14,
    color: '#999',
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  filterScroll: {
    marginBottom: 8,
  },
  filterButton: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  filterButtonSelected: {
    backgroundColor: '#FFF',
    borderColor: '#FFF',
  },
  filterText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
  },
  filterTextSelected: {
    color: '#000',
  },
  statCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 12,
  },
  statLabel: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  dangerButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: '#FF4444',
  },
  dangerButtonText: {
    fontSize: 16,
    color: '#FF4444',
    fontWeight: '600',
  },
});
