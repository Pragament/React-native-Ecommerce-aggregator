// screens/HomeScreen.js
import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  Animated,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ProductCard from './ProductScreen';
import styles from './HomeScreen.styles';

const NUTRITION_API = 'https://staticapis.pragament.com/products/vegetables_fruits.json';
const PRODUCTS_API  = 'https://staticapis.pragament.com/products/categorized_products.json';

// ─── Skeleton placeholder ────────────────────────────────────────────────────
const SkeletonCard = () => {
  const pulse = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1,   duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View style={[styles.skeletonCard, { opacity: pulse }]}>
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonLine} />
      <View style={[styles.skeletonLine, { width: '60%' }]} />
    </Animated.View>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const HomeScreen = () => {
  const navigation = useNavigation();

  const [categories,              setCategories]              = useState([]);
  const [nutritionData,           setNutritionData]           = useState([]);
  const [selectedCategoryIndex,   setSelectedCategoryIndex]   = useState(0);
  const [selectedSubcategoryIndex,setSelectedSubcategoryIndex]= useState(0);
  const [loading,                 setLoading]                 = useState(true);
  const [refreshing,              setRefreshing]              = useState(false);
  const [searchQuery,             setSearchQuery]             = useState('');

  // Indicator animation for category tabs
  const indicatorX = useRef(new Animated.Value(0)).current;
  const tabWidths   = useRef({}).current;

  const fetchData = useCallback(async () => {
    try {
      const [productRes, nutritionRes] = await Promise.all([
        fetch(PRODUCTS_API),
        fetch(NUTRITION_API),
      ]);
      const productJson   = await productRes.json();
      const nutritionJson = await nutritionRes.json();
      setCategories(productJson.categories || []);
      setNutritionData([
        ...(nutritionJson.vegetables || []),
        ...(nutritionJson.fruits     || []),
      ]);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleCategorySelect = (index, x, width) => {
    setSelectedCategoryIndex(index);
    setSelectedSubcategoryIndex(0);
    Animated.spring(indicatorX, {
      toValue: x,
      useNativeDriver: true,
      tension: 60,
      friction: 8,
    }).start();
  };

  const selectedCategory    = categories[selectedCategoryIndex];
  const selectedSubcategory = selectedCategory?.subcategories?.[selectedSubcategoryIndex];

  const allProducts = selectedSubcategory?.products || [];
  const products    = searchQuery
    ? allProducts.filter(p =>
        p.product_name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allProducts;

  /**
   * Match nutrition data for a product.
   * Supports two JSON formats:
   *   1. API format   → { imagepath, foodNutrients, ... }
   *   2. Scraper format → { Name, Kcal, Protein, Fat, Carbohydrates }
   */
  const getNutritionForProduct = (imageUrl, productName) => {
    // 1️⃣ Try imagepath match (staticapis format)
    const relative = imageUrl?.replace('https://staticapis.pragament.com/', '');
    const byImage  = nutritionData.find(n => n.imagepath === relative);
    if (byImage) return byImage;

    // 2️⃣ Try name match (Selenium scraper format: "Name" field)
    if (productName) {
      const nameLower = productName.toLowerCase().replace(/[^a-z0-9]/g, '');
      return nutritionData.find(n => {
        const scraped = (n.Name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        return scraped && scraped.includes(nameLower.slice(0, 6));
      });
    }
    return undefined;
  };


  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌿 FreshMarket</Text>
          <Text style={styles.headerSubtitle}>Fresh picks, every day</Text>
        </View>
        <View style={styles.skeletonGrid}>
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </View>
      </View>
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>🌿 FreshMarket</Text>
            <Text style={styles.headerSubtitle}>Fresh picks, every day</Text>
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search fruits, vegetables…"
            placeholderTextColor="#A5D6A7"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Category tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryBar}
          contentContainerStyle={styles.categoryBarContent}
        >
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={cat.category_id + '-' + index}
              onLayout={e => {
                tabWidths[index] = {
                  x: e.nativeEvent.layout.x,
                  width: e.nativeEvent.layout.width,
                };
              }}
              onPress={() => {
                const tab = tabWidths[index];
                handleCategorySelect(index, tab?.x ?? 0, tab?.width ?? 80);
              }}
              style={[
                styles.categoryTab,
                selectedCategoryIndex === index && styles.categoryTabActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryTabText,
                  selectedCategoryIndex === index && styles.categoryTabTextActive,
                ]}
              >
                {cat.category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Body: Subcategory sidebar + Products ── */}
      <View style={styles.body}>
        {/* Subcategory sidebar */}
        <View style={styles.sidebar}>
          <FlatList
            data={selectedCategory?.subcategories || []}
            keyExtractor={(item, i) => item.subcategory_id + '-' + i}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const isSelected = selectedSubcategoryIndex === index;
              return (
                <TouchableOpacity
                  onPress={() => setSelectedSubcategoryIndex(index)}
                  style={[styles.subcategoryItem, isSelected && styles.subcategoryItemActive]}
                >
                  {isSelected && <View style={styles.subcategoryIndicator} />}
                  <Text
                    style={[
                      styles.subcategoryText,
                      isSelected && styles.subcategoryTextActive,
                    ]}
                    numberOfLines={3}
                  >
                    {item.subcategory}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* Product grid */}
        <View style={styles.productGrid}>
          {products.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🛒</Text>
              <Text style={styles.emptyText}>
                {searchQuery ? 'No results found' : 'No products here'}
              </Text>
            </View>
          ) : (
            <FlatList
              data={products}
              numColumns={2}
              keyExtractor={(item, i) => item.product_id + '-' + i}
              columnWrapperStyle={styles.productRow}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor="#4CAF50"
                  colors={['#4CAF50']}
                />
              }
              renderItem={({ item }) => {
                const fullImageUrl = `https://staticapis.pragament.com/${item.image_url}`;
                const nutrition    = getNutritionForProduct(fullImageUrl, item.product_name);
                return (
                  <ProductCard
                    product={{ ...item, image_url: fullImageUrl }}
                    nutrition={nutrition}
                    onPress={() =>
                      navigation.navigate('ProductDetail', {
                        product: { ...item, image_url: fullImageUrl },
                        nutrition,
                      })
                    }
                  />
                );
              }}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;
