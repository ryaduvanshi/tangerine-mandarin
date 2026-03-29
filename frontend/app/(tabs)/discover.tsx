import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import SwipeableCard from '../../components/SwipeableCard';
import { SAMPLE_ACTIVITIES, Activity, ACTIVITY_TYPES } from '../../constants/activities';
import {
  getSavedActivities,
  saveSavedActivities,
  getRejectedActivities,
  saveRejectedActivities,
  getFilters,
  saveFilters,
  getSelectedCity,
} from '../../utils/storage';
import type { Filters } from '../../utils/storage';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.55;
const CARD_SPACING = 16;

export default function DiscoverScreen() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [savedActivities, setSavedActivities] = useState<Activity[]>([]);
  const [rejectedIds, setRejectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentCity, setCurrentCity] = useState<string>('');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [filters, setFilters] = useState<Filters>({
    type: 'All',
    expense: 'All',
    effort: 'All',
  });
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      const saved = await getSavedActivities();
      const rejected = await getRejectedActivities();
      const savedFilters = await getFilters();
      const city = await getSelectedCity();

      setSavedActivities(saved);
      setRejectedIds(rejected);
      setCurrentCity(city || 'seattle');
      setFilters(savedFilters);

      // Filter activities
      let filtered = SAMPLE_ACTIVITIES.filter(
        (activity) =>
          !saved.some((s) => s.id === activity.id) &&
          !rejected.includes(activity.id)
      );

      // Apply filters
      if (savedFilters.type !== 'All') {
        filtered = filtered.filter((a) => a.type === savedFilters.type);
      }
      if (savedFilters.expense !== 'All') {
        filtered = filtered.filter((a) => a.expense === savedFilters.expense);
      }
      if (savedFilters.effort !== 'All') {
        filtered = filtered.filter((a) => a.effort === savedFilters.effort);
      }

      setActivities(filtered);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (filterType: keyof Filters, value: string) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    await saveFilters(newFilters);
  };

  const handleSave = async (activity: Activity) => {
    const updated = [...savedActivities, activity];
    setSavedActivities(updated);
    await saveSavedActivities(updated);
    setActivities(activities.filter(a => a.id !== activity.id));
  };

  const handleReject = async (activity: Activity) => {
    const updated = [...rejectedIds, activity.id];
    setRejectedIds(updated);
    await saveRejectedActivities(updated);
    setActivities(activities.filter(a => a.id !== activity.id));
  };

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / (CARD_HEIGHT + CARD_SPACING));
    setFocusedIndex(index);
  };

  const renderCard = (activity: Activity, index: number) => {
    const isFocused = index === focusedIndex;

    return (
      <View key={activity.id} style={styles.cardContainer}>
        <SwipeableCard
          activity={activity}
          isFocused={isFocused}
          onSwipeLeft={() => handleReject(activity)}
          onSwipeRight={() => handleSave(activity)}
        />

        {/* Grey action buttons */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleReject(activity)}
          >
            <Ionicons name="close" size={24} color="#888" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleSave(activity)}
          >
            <Ionicons name="heart" size={24} color="#888" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFF" />
      </View>
    );
  }

  if (activities.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <StatusBar barStyle="light-content" />
        <Ionicons name="checkmark-circle-outline" size={80} color="#666" />
        <Text style={styles.emptyTitle}>All caught up!</Text>
        <Text style={styles.emptySubtitle}>
          You've seen all activities. Check your saved items or adjust filters.
        </Text>
        <TouchableOpacity
          style={styles.reloadButton}
          onPress={loadData}
        >
          <Text style={styles.reloadButtonText}>Reload</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>{currentCity}</Text>
        <Text style={styles.headerSubtitle}>
          {activities.length} {activities.length === 1 ? 'activity' : 'activities'}
        </Text>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          <View style={styles.filterGroup}>
            {ACTIVITY_TYPES.slice(0, 4).map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterChip,
                  filters.type === type && styles.filterChipActive,
                ]}
                onPress={() => handleFilterChange('type', type)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    filters.type === type && styles.filterChipTextActive,
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        snapToInterval={CARD_HEIGHT + CARD_SPACING + 62}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {activities.map((activity, index) => renderCard(activity, index))}
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Swipe hint */}
      <View style={styles.swipeHint}>
        <Text style={styles.swipeHintText}>← Swipe to reject or save →</Text>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 24,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  reloadButton: {
    marginTop: 32,
    backgroundColor: '#FFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  reloadButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
    textTransform: 'capitalize',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  filtersContainer: {
    paddingBottom: 8,
  },
  filtersContent: {
    paddingHorizontal: 24,
  },
  filterGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  filterChipActive: {
    backgroundColor: '#FFF',
    borderColor: '#FFF',
  },
  filterChipText: {
    fontSize: 13,
    color: '#999',
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  cardContainer: {
    marginBottom: CARD_SPACING,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
    marginTop: 12,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeHint: {
    position: 'absolute',
    bottom: 90,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  swipeHintText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
});
