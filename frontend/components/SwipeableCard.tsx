import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Activity } from '../constants/activities';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = height * 0.55;
const SWIPE_THRESHOLD = 100;

interface SwipeableCardProps {
  activity: Activity;
  isFocused: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

export default function SwipeableCard({
  activity,
  isFocused,
  onSwipeLeft,
  onSwipeRight,
}: SwipeableCardProps) {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startX = translateX.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
    },
    onEnd: (event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        // Swipe right - Save
        translateX.value = withSpring(500, {}, () => {
          runOnJS(onSwipeRight)();
        });
        opacity.value = withSpring(0);
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        // Swipe left - Reject
        translateX.value = withSpring(-500, {}, () => {
          runOnJS(onSwipeLeft)();
        });
        opacity.value = withSpring(0);
      } else {
        // Return to center
        translateX.value = withSpring(0);
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: opacity.value,
    };
  });

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.cardWrapper, animatedStyle]}>
        <View style={styles.card}>
          <Image
            source={{ uri: activity.image_url }}
            style={styles.image}
            resizeMode="cover"
          />

          {/* Grayscale overlay for non-focused cards */}
          {!isFocused && <View style={styles.grayscaleOverlay} />}

          {/* Gradient overlay */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.95)']}
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          />

          {/* Card content */}
          <View style={styles.cardContent}>
            <View style={styles.typeContainer}>
              <Text style={styles.type}>{activity.type}</Text>
            </View>

            <Text style={styles.name}>{activity.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {activity.description}
            </Text>

            <View style={styles.detailsRow}>
              <View style={styles.detail}>
                <Ionicons name="location-outline" size={14} color="#FFF" />
                <Text style={styles.detailText} numberOfLines={1}>
                  {activity.address}
                </Text>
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
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
    alignItems: 'center',
  },
  card: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    borderRadius: 24,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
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
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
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
    bottom: 8,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 8,
    zIndex: 3,
  },
  typeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
  },
  type: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: '#FFF',
    lineHeight: 18,
    marginBottom: 10,
    opacity: 0.9,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 6,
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
    maxWidth: '45%',
  },
  detailText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
    flex: 1,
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
    marginTop: 4,
  },
  bestTime: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
  },
});
