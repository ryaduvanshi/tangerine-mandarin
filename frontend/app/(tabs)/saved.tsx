import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getSavedActivities, saveSavedActivities } from '../../utils/storage';
import { Activity } from '../../constants/activities';

const { width } = Dimensions.get('window');

export default function SavedScreen() {
  const [savedActivities, setSavedActivities] = useState<Activity[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadSavedActivities();
  }, []);

  // Re-load when screen comes into focus
  useEffect(() => {
    const interval = setInterval(() => {
      loadSavedActivities();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const loadSavedActivities = async () => {
    const saved = await getSavedActivities();
    setSavedActivities(saved);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadSavedActivities();
    setRefreshing(false);
  };

  const handleRemove = (activity: Activity) => {
    Alert.alert(
      'Remove Activity',
      `Remove "${activity.name}" from your saved list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const updated = savedActivities.filter((a) => a.id !== activity.id);
            setSavedActivities(updated);
            await saveSavedActivities(updated);
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Activity }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image_url }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View style={styles.typeTag}>
            <Text style={styles.typeText}>{item.type}</Text>
          </View>
          <TouchableOpacity
            onPress={() => handleRemove(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="trash-outline" size={20} color="#FF4444" />
          </TouchableOpacity>
        </View>

        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.cardDetails}>
          <View style={styles.cardDetail}>
            <Ionicons name="location-outline" size={14} color="#999" />
            <Text style={styles.cardDetailText}>{item.address}</Text>
          </View>
          <View style={styles.cardDetail}>
            <Ionicons name="time-outline" size={14} color="#999" />
            <Text style={styles.cardDetailText}>{item.duration}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.expense}>{item.expense}</Text>
          <Text style={styles.effort}>{item.effort}</Text>
          <Text style={styles.bestTime}>{item.best_time}</Text>
        </View>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="bookmark-outline" size={80} color="#333" />
      <Text style={styles.emptyTitle}>No saved activities yet</Text>
      <Text style={styles.emptySubtitle}>
        Start swiping right on activities you want to do!
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved</Text>
        <Text style={styles.headerSubtitle}>
          {savedActivities.length} {savedActivities.length === 1 ? 'activity' : 'activities'}
        </Text>
      </View>

      <FlatList
        data={savedActivities}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#2a2a2a',
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeTag: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    fontSize: 10,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardDetails: {
    gap: 8,
    marginBottom: 12,
  },
  cardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardDetailText: {
    fontSize: 12,
    color: '#999',
  },
  cardFooter: {
    flexDirection: 'row',
    gap: 12,
  },
  expense: {
    fontSize: 12,
    color: '#FFF',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: '600',
  },
  effort: {
    fontSize: 12,
    color: '#FFF',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: '600',
  },
  bestTime: {
    fontSize: 12,
    color: '#FFF',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 24,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 48,
  },
});
