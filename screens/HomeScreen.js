import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Circle } from 'react-native-svg';
import styles from './HomeScreen.styles';

const nutritionDetailed = require('../scraper/nutrition_detailed.json');

// Circular Pie Chart Component using react-native-svg
const CircularPieChart = ({ size = 40, protein = 0, fat = 0, carbs = 0 }) => {
  const total = protein + fat + carbs;
  if (total === 0) {
    return (
      <Svg width={size} height={size} viewBox="0 0 40 40">
        <Circle cx="20" cy="20" r="20" fill="#E2E8F0" />
      </Svg>
    );
  }

  // Convert to proportions
  const p = protein / total;
  const f = fat / total;
  const c = carbs / total;

  // Colors matching the screenshot (Green = Protein, Orange = Fat, Pink = Carbs)
  const proteinColor = '#4CAF50'; 
  const fatColor = '#FF9800';     
  const carbsColor = '#E91E63';   

  if (p > 0.99) return <Svg width={size} height={size} viewBox="0 0 40 40"><Circle cx="20" cy="20" r="20" fill={proteinColor} /></Svg>;
  if (f > 0.99) return <Svg width={size} height={size} viewBox="0 0 40 40"><Circle cx="20" cy="20" r="20" fill={fatColor} /></Svg>;
  if (c > 0.99) return <Svg width={size} height={size} viewBox="0 0 40 40"><Circle cx="20" cy="20" r="20" fill={carbsColor} /></Svg>;

  const radius = 20;
  const cx = 20;
  const cy = 20;

  const getCoordinates = (percent) => {
    const angle = percent * 2 * Math.PI - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    return { x, y };
  };

  const pStart = getCoordinates(0);
  const pEnd = getCoordinates(p);
  const pPath = `M ${cx} ${cy} L ${pStart.x} ${pStart.y} A ${radius} ${radius} 0 ${p > 0.5 ? 1 : 0} 1 ${pEnd.x} ${pEnd.y} Z`;

  const fStart = pEnd;
  const fEnd = getCoordinates(p + f);
  const fPath = `M ${cx} ${cy} L ${fStart.x} ${fStart.y} A ${radius} ${radius} 0 ${f > 0.5 ? 1 : 0} 1 ${fEnd.x} ${fEnd.y} Z`;

  const cStart = fEnd;
  const cEnd = getCoordinates(1.0);
  const cPath = `M ${cx} ${cy} L ${cStart.x} ${cStart.y} A ${radius} ${radius} 0 ${c > 0.5 ? 1 : 0} 1 ${cEnd.x} ${cEnd.y} Z`;

  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      {p > 0 && <Path d={pPath} fill={proteinColor} />}
      {f > 0 && <Path d={fPath} fill={fatColor} />}
      {c > 0 && <Path d={cPath} fill={carbsColor} />}
    </Svg>
  );
};

const HomeScreen = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('fruits'); // 'fruits' or 'vegetables'
  const [searchQuery, setSearchQuery] = useState('');

  const currentData = selectedCategory === 'fruits' 
    ? nutritionDetailed.fruits 
    : nutritionDetailed.vegetables;

  const filteredData = currentData.filter(item => 
    item.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatName = (rawName) => {
    return (rawName || '')
      .replace(' - ', ' • ')
      .replace(' · ', ' • ')
      .replace(' -', ' •')
      .replace('- ', '• ');
  };

  const renderItem = ({ item }) => {
    const { name, kcal_per_100g, macros, image_url } = item;
    
    // Parse macros or default to 0
    const protein = macros?.protein_pct ?? 0;
    const fat = macros?.fat_pct ?? 0;
    const carbs = macros?.carbs_pct ?? 0;

    return (
      <TouchableOpacity
        style={styles.itemRow}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
        activeOpacity={0.7}
      >
        <View style={styles.leftContainer}>
          <Image
            source={{ uri: image_url || 'https://via.placeholder.com/60' }}
            style={styles.productImage}
            resizeMode="cover"
          />
          <View style={styles.nameContainer}>
            <Text style={styles.productName} numberOfLines={2}>
              {formatName(name)}
            </Text>
            <Text style={styles.kcalText}>{kcal_per_100g} kcal</Text>
          </View>
        </View>
        <View style={styles.rightContainer}>
          <CircularPieChart
            protein={protein}
            fat={fat}
            carbs={carbs}
            size={40}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>🌿 FreshMarket</Text>
          <Text style={styles.headerSubtitle}>Pure Happyforks Nutrition</Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search raw fruits, vegetables..."
            placeholderTextColor="#A5D6A7"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Categories Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryBar}
          contentContainerStyle={styles.categoryBarContent}
        >
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'fruits' && styles.categoryTabActive,
            ]}
            onPress={() => setSelectedCategory('fruits')}
          >
            <Text
              style={[
                styles.categoryTabText,
                selectedCategory === 'fruits' && styles.categoryTabTextActive,
              ]}
            >
              Fruits
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'vegetables' && styles.categoryTabActive,
            ]}
            onPress={() => setSelectedCategory('vegetables')}
          >
            <Text
              style={[
                styles.categoryTabText,
                selectedCategory === 'vegetables' && styles.categoryTabTextActive,
              ]}
            >
              Vegetables
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => (item.id || item.name) + ''}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No items found</Text>
          </View>
        }
      />
    </View>
  );
};

export default HomeScreen;
