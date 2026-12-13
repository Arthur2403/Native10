import { Link } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { PlaceCard } from '@/components/PlaceCard';
import { PLACES } from '@/data/places';

export default function PlacesListScreen() {
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={{ padding: 16 }}
      data={PLACES}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: '/place/[id]', params: { id: item.id } }}
          asChild>
          <PlaceCard item={item} />
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
