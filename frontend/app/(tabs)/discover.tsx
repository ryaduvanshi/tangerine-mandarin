import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SAMPLE_ACTIVITIES, Activity } from '../../constants/activities';
import {
  getSavedActivities,
  saveSavedActivities,
  getRejectedActivities,
  saveRejectedActivities,
  getFilters,
  getSelectedCity,
} from '../../utils/storage';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.7;

export default function DiscoverScreen() {
  const swiperRef = useRef<any>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [savedActivities, setSavedActivities] = useState<Activity[]>([]);
  const [rejectedIds, setRejectedIds] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentCity, setCurrentCity] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const saved = await getSavedActivities();
      const rejected = await getRejectedActivities();
      const filters = await getFilters();
      const city = await getSelectedCity();

      setSavedActivities(saved);
      setRejectedIds(rejected);
      setCurrentCity(city || 'seattle');

      // Filter activities
      let filtered = SAMPLE_ACTIVITIES.filter(
        (activity) =>
          !saved.some((s) => s.id === activity.id) &&
          !rejected.includes(activity.id)
      );

      // Apply filters
      if (filters.type !== 'All') {
        filtered = filtered.filter((a) => a.type === filters.type);
      }
      if (filters.expense !== 'All') {
        filtered = filtered.filter((a) => a.expense === filters.expense);
      }
      if (filters.effort !== 'All') {
        filtered = filtered.filter((a) => a.effort === filters.effort);
      }

      setActivities(filtered);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSwipeRight = async (index: number) => {
    const activity = activities[index];
    const updated = [...savedActivities, activity];
    setSavedActivities(updated);
    await saveSavedActivities(updated);
  };

  const handleSwipeLeft = async (index: number) => {
    const activity = activities[index];
    const updated = [...rejectedIds, activity.id];
    setRejectedIds(updated);
    await saveRejectedActivities(updated);
  };

  const handleSwipeAll = () => {
    console.log('All cards swiped!');
  };

  const renderCard = (activity: Activity, index: number) => {
    const isCurrentCard = index === currentIndex;
    console.log('Rendering card:', activity.name, 'isCurrentCard:', isCurrentCard);

    return (
      <View style={styles.card}>
        <Image
          source={{ uri: activity.image_url }}
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Grayscale overlay for non-focused cards */}
        {!isCurrentCard && <View style={styles.grayscaleOverlay} />}
        
        {/* Gradient overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.95)']}
          locations={[0, 0.4, 1]}
          style={styles.gradient}
          pointerEvents="none"
        />
        
        {/* Card content */}
        <View style={styles.cardContent} pointerEvents="box-none">
          <View style={styles.typeContainer}>
            <Text style={styles.type}>{activity.type}</Text>
          </View>

          <Text style={styles.name}>{activity.name}</Text>
          <Text style={styles.description} numberOfLines={3}>
            {activity.description}
          </Text>

          <View style={styles.detailsRow}>
            <View style={styles.detail}>
              <Ionicons name="location-outline" size={14} color="#FFF" />
              <Text style={styles.detailText}>{activity.address}</Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detail}>
              <Ionicons name="time-outline" size={14} color="#FFF" />
              <Text style={styles.detailText}>{activity.duration}</Text>
            </View>
            <View style={styles.detail}>
              <Ionicons name="cash-outline" size={14} color="#FFF" />
              <Text style={styles.detailText}>{activity.expense}</Text>
            </View>
            <View style={styles.detail}>
              <Ionicons name="fitness-outline" size={14} color="#FFF" />
              <Text style={styles.detailText}>{activity.effort}</Text>
            </View>
          </View>

          <View style={styles.bestTimeContainer}>
            <Ionicons name="sunny-outline" size={14} color="#FFF" />
            <Text style={styles.bestTime}>Best: {activity.best_time}</Text>
          </View>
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
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>{currentCity}</Text>
        <Text style={styles.headerSubtitle}>
          {activities.length} activities to explore
        </Text>
      </View>

      <View style={styles.swiperContainer}>
        <Swiper
          ref={swiperRef}
          cards={activities}
          renderCard={renderCard}
          onSwipedRight={handleSwipeRight}
          onSwipedLeft={handleSwipeLeft}
          onSwipedAll={handleSwipeAll}
          onSwiped={(index) => setCurrentIndex(index + 1)}
          cardIndex={0}
          backgroundColor="transparent"
          stackSize={3}
          stackSeparation={-20}
          stackScale={5}
          disableTopSwipe
          disableBottomSwipe
          overlayLabels={{
            left: {
              title: 'PASS',
              style: {
                label: {
                  backgroundColor: '#FF0000',
                  color: '#FFF',
                  fontSize: 24,
                  fontWeight: 'bold',
                  padding: 10,
                  borderRadius: 8,
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-start',
                  marginTop: 30,
                  marginLeft: -30,
                },
              },
            },
            right: {
              title: 'SAVE',
              style: {
                label: {
                  backgroundColor: '#00FF00',
                  color: '#000',
                  fontSize: 24,
                  fontWeight: 'bold',
                  padding: 10,
                  borderRadius: 8,
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  marginTop: 30,
                  marginLeft: 30,
                },
              },
            },
          }}
          animateOverlayLabelsOpacity
          animateCardOpacity
        />
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => swiperRef.current?.swipeLeft()}
        >
          <Ionicons name="close" size={32} color="#FF4444" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonLarge]}
          onPress={() => swiperRef.current?.swipeRight()}
        >
          <Ionicons name="heart" size={32} color="#00FF00" />
        </TouchableOpacity>
      </View>
    </View>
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
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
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
  swiperContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  card: {
    height: CARD_HEIGHT,
    width: width - 48,
    borderRadius: 24,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  image: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  grayscaleOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 1,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    zIndex: 2,
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 32,
    zIndex: 3,
  },
  typeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  type: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#FFF',
    lineHeight: 20,
    marginBottom: 16,
    opacity: 0.9,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  detailText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
  },
  bestTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  bestTime: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 32,
    gap: 24,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2a2a2a',
  },
  buttonLarge: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
});
