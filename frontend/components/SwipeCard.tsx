import React, { useRef } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Animated, PanResponder } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Activity } from '../constants/activities';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = height * 0.55;
const SWIPE_THRESHOLD = 100;

interface CardProps {
  activity: Activity;
  isFocused: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

export default function SwipeCard({ activity, isFocused, onSwipeLeft, onSwipeRight }: CardProps) {
  const position = useRef(new Animated.ValueXY()).current;
  
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        position.setOffset({
          x: (position.x as any)._value,
          y: (position.y as any)._value,
        });
      },
      onPanResponderMove: Animated.event(
        [null, { dx: position.x, dy: position.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (_, gesture) => {
        position.flattenOffset();
        
        if (gesture.dx > SWIPE_THRESHOLD) {
          // Swipe right - Save
          Animated.timing(position, {
            toValue: { x: CARD_WIDTH + 100, y: gesture.dy },
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            onSwipeRight();
          });
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          // Swipe left - Reject
          Animated.timing(position, {
            toValue: { x: -CARD_WIDTH - 100, y: gesture.dy },
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            onSwipeLeft();
          });
        } else {
          // Return to center
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const rotate = position.x.interpolate({
    inputRange: [-CARD_WIDTH / 2, 0, CARD_WIDTH / 2],
    outputRange: ['-15deg', '0deg', '15deg'],
    extrapolate: 'clamp',
  });

  const likeOpacity = position.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const animatedCardStyle = {
    transform: [{ rotate }, ...position.getTranslateTransform()],
  };

  return (
    <Animated.View
      style={[styles.cardContainer, animatedCardStyle]}
      {...panResponder.panHandlers}
    >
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

        {/* PASS label */}
        <Animated.View style={[styles.nopeLabel, { opacity: nopeOpacity }]}>
          <Text style={styles.nopeLabelText}>PASS</Text>
        </Animated.View>

        {/* SAVE label */}
        <Animated.View style={[styles.likeLabel, { opacity: likeOpacity }]}>
          <Text style={styles.likeLabelText}>SAVE</Text>
        </Animated.View>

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
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    alignItems: 'center',
    marginBottom: 16,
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
  nopeLabel: {
    position: 'absolute',
    top: 50,
    left: 40,
    zIndex: 1000,
    borderWidth: 3,
    borderColor: '#FF4444',
    borderRadius: 8,
    padding: 10,
    transform: [{ rotate: '-20deg' }],
  },
  nopeLabelText: {
    fontSize: 28,
    color: '#FF4444',
    fontWeight: '800',
    letterSpacing: 2,
  },
  likeLabel: {
    position: 'absolute',
    top: 50,
    right: 40,
    zIndex: 1000,
    borderWidth: 3,
    borderColor: '#00DD77',
    borderRadius: 8,
    padding: 10,
    transform: [{ rotate: '20deg' }],
  },
  likeLabelText: {
    fontSize: 28,
    color: '#00DD77',
    fontWeight: '800',
    letterSpacing: 2,
  },
});
