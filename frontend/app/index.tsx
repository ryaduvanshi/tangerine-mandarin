import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { getSelectedCity, saveSelectedCity } from '../utils/storage';
import { CITIES } from '../constants/activities';

const { width } = Dimensions.get('window');

export default function CitySelection() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  useEffect(() => {
    checkExistingCity();
  }, []);

  const checkExistingCity = async () => {
    const city = await getSelectedCity();
    if (city) {
      // If city already selected, go directly to discover
      router.replace('/(tabs)/discover');
    }
  };

  const handleCitySelect = async (cityId: string) => {
    setSelectedCity(cityId);
    await saveSelectedCity(cityId);
    // Navigate to main app
    router.replace('/(tabs)/discover');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Choose your city to explore</Text>
      </View>

      <View style={styles.citiesContainer}>
        {CITIES.map((city) => (
          <TouchableOpacity
            key={city.id}
            style={[
              styles.cityCard,
              selectedCity === city.id && styles.cityCardSelected
            ]}
            onPress={() => handleCitySelect(city.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.cityName}>{city.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Swipe right to save, left to pass</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    fontWeight: '400',
  },
  citiesContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  cityCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: '#2a2a2a',
  },
  cityCardSelected: {
    borderColor: '#FFF',
    backgroundColor: '#2a2a2a',
  },
  cityName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
  },
});
