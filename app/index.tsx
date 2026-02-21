import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useState, useCallback } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { useFocusEffect, useRouter } from 'expo-router';
export default function HomeScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Refreshes every time you navigate to Home tab
  useFocusEffect(
    useCallback(() => {
      const fetchProducts = async () => {
        setLoading(true);
        try {
          const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
          const snapshot = await getDocs(q);
          const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setProducts(items);
        } catch (e) {
          console.log('Error fetching products:', e);
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }, [])
  );

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.title}>UniTrade 🎓</Text>
      <Text style={styles.subtitle}>Find deals on campus</Text>

      {/* Search Bar */}
      <TextInput
        style={styles.search}
        placeholder="🔍 Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Loading */}
      {loading && (
        <Text style={styles.loading}>Loading products...</Text>
      )}

      {/* Product List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push({
  pathname: '/productDetail',
  params: {
    id: item.id,
    name: item.name,
    price: item.price,
    category: item.category,
    condition: item.condition,
    description: item.description,
  }
})}>
            {/* Card Top Row */}
            <View style={styles.cardTop}>
              <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.productPrice}>KES {item.price}</Text>
            </View>

            {/* Description */}
            {item.description ? (
              <Text style={styles.productDescription} numberOfLines={2}>
                {item.description}
              </Text>
            ) : null}

            {/* Meta */}
            <View style={styles.cardBottom}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.category}</Text>
              </View>
              <View style={[styles.badge, styles.conditionBadge]}>
                <Text style={styles.conditionText}>{item.condition}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🛍️</Text>
              <Text style={styles.empty}>No products yet</Text>
              <Text style={styles.emptySub}>Be the first to sell something!</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  subtitle: {
    color: '#888',
    marginBottom: 16,
    fontSize: 14,
  },
  search: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    fontSize: 15,
  },
  loading: {
    textAlign: 'center',
    color: '#aaa',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  productPrice: {
    fontSize: 16,
    color: '#6C63FF',
    fontWeight: 'bold',
  },
  productDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  cardBottom: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#EEF2FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#6C63FF',
    fontSize: 12,
    fontWeight: '500',
  },
  conditionBadge: {
    backgroundColor: '#F0FDF4',
  },
  conditionText: {
    color: '#16A34A',
    fontSize: 12,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  empty: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
  },
  emptySub: {
    color: '#aaa',
    marginTop: 4,
  },
});