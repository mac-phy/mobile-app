import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ProductDetailScreen() {
  const product = useLocalSearchParams();
  const router = useRouter();

  // Pick an emoji icon based on category
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Textbooks': return '📚';
      case 'Electronics': return '💻';
      case 'Clothing': return '👕';
      case 'Furniture': return '🪑';
      case 'Stationery': return '✏️';
      case 'Food & Drinks': return '🍔';
      default: return '📦';
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* Back Button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* Image Placeholder */}
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageIcon}>
          {getCategoryIcon(product.category as string)}
        </Text>
        <Text style={styles.imagePlaceholderText}>No photo uploaded</Text>
      </View>

      {/* Product Info Card */}
      <View style={styles.card}>

        {/* Name and Price */}
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>KES {product.price}</Text>

        {/* Badges */}
        <View style={styles.row}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.category}</Text>
          </View>
          <View style={[styles.badge, styles.conditionBadge]}>
            <Text style={styles.conditionText}>{product.condition}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.descLabel}>Description</Text>
        <Text style={styles.description}>
          {product.description || 'No description provided.'}
        </Text>

      </View>

      {/* Contact Seller Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Coming soon!', 'Chat feature coming next.')}
      >
        <Text style={styles.buttonText}>💬 Contact Seller</Text>
      </TouchableOpacity>

      {/* Report Button */}
      <TouchableOpacity
        style={styles.reportButton}
        onPress={() => Alert.alert('Reported', 'Thank you for your feedback.')}
      >
        <Text style={styles.reportText}>🚩 Report this listing</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  backButton: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  backText: {
    color: '#6C63FF',
    fontSize: 16,
  },
  imagePlaceholder: {
    backgroundColor: '#EEF2FF',
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  imageIcon: {
    fontSize: 72,
    marginBottom: 8,
  },
  imagePlaceholderText: {
    color: '#aaa',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#222',
  },
  price: {
    fontSize: 26,
    color: '#6C63FF',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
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
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginBottom: 16,
  },
  descLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginHorizontal: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  reportButton: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 40,
  },
  reportText: {
    color: '#aaa',
    fontSize: 13,
  },
});