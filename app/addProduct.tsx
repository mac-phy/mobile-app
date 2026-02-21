import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useState } from 'react';

const CATEGORIES = ['Textbooks', 'Electronics', 'Clothing', 'Furniture', 'Stationery', 'Other'];
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

export default function AddProductScreen() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Textbooks');
  const [condition, setCondition] = useState('Good');

  const handleSubmit = async () => {
    if (!name || !price) {
      Alert.alert('Missing info', 'Please enter item name and price');
      return;
    }
    try {
      await addDoc(collection(db, 'products'), {
        name,
        price: Number(price),
        description,
        category,
        condition,
        createdAt: new Date(),
      });
      Alert.alert('Success! 🎉', `${name} listed for KES ${price}`);
      setName('');
      setPrice('');
      setDescription('');
    } catch (e) {
      Alert.alert('Error', 'Could not save. Check your internet connection.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>List an Item</Text>

      {/* Item Name */}
      <Text style={styles.label}>Item Name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Engineering Maths Textbook"
        value={name}
        onChangeText={setName}
      />

      {/* Price */}
      <Text style={styles.label}>Price (KES)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 800"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Describe your item..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      {/* Category */}
      <Text style={styles.label}>Category</Text>
      <View style={styles.row}>
        {CATEGORIES.map(c => (
          <TouchableOpacity
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.chip, category === c && styles.chipActive]}
          >
            <Text style={{ color: category === c ? '#fff' : '#6C63FF' }}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Condition */}
      <Text style={styles.label}>Condition</Text>
      <View style={styles.row}>
        {CONDITIONS.map(c => (
          <TouchableOpacity
            key={c}
            onPress={() => setCondition(c)}
            style={[styles.chip, condition === c && styles.chipActive]}
          >
            <Text style={{ color: condition === c ? '#fff' : '#6C63FF' }}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>List Item 🚀</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#6C63FF', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#444', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, marginBottom: 16, fontSize: 15 },
  multiline: { height: 100, textAlignVertical: 'top' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { borderWidth: 1, borderColor: '#6C63FF', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  chipActive: { backgroundColor: '#6C63FF' },
  button: { backgroundColor: '#6C63FF', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8, marginBottom: 40 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});