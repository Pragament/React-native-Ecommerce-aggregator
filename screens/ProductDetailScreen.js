// screens/ProductDetailScreen.js  —  Full product detail screen
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from './ProductDetailScreen.styles';

const { width } = Dimensions.get('window');

// ── Circular progress ring (pure RN, no SVG library needed) ──────────────────
const NutritionRing = ({ percentage, color, label, value }) => {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: percentage / 100,
      duration: 900,
      useNativeDriver: false,
      delay: 300,
    }).start();
  }, [percentage]);

  const SIZE = 68;
  const STROKE = 7;
  const RADIUS = (SIZE - STROKE) / 2;
  const CIRCUM = 2 * Math.PI * RADIUS;

  return (
    <View style={styles.ringWrapper}>
      {/* Background ring via border */}
      <View
        style={[
          styles.ringBg,
          {
            width: SIZE,
            height: SIZE,
            borderRadius: SIZE / 2,
            borderWidth: STROKE,
            borderColor: '#E8F5E9',
          },
        ]}
      />
      {/* Filled segment using border trick */}
      <View
        style={[
          styles.ringFill,
          {
            width: SIZE,
            height: SIZE,
            borderRadius: SIZE / 2,
            borderWidth: STROKE,
            borderTopColor: color,
            borderRightColor: percentage > 25 ? color : '#E8F5E9',
            borderBottomColor: percentage > 50 ? color : '#E8F5E9',
            borderLeftColor: percentage > 75 ? color : '#E8F5E9',
          },
        ]}
      />
      <View style={styles.ringCenter}>
        <Text style={[styles.ringPct, { color }]}>{percentage}%</Text>
      </View>
      <Text style={styles.ringLabel}>{label}</Text>
      <Text style={styles.ringValue}>{value}</Text>
    </View>
  );
};

// ── Nutrient row ──────────────────────────────────────────────────────────────
const NutrientRow = ({ name, value, unit, isEven }) => (
  <View style={[styles.nutrientRow, isEven && styles.nutrientRowEven]}>
    <Text style={styles.nutrientName}>{name}</Text>
    <Text style={styles.nutrientValue}>
      {value} <Text style={styles.nutrientUnit}>{unit}</Text>
    </Text>
  </View>
);

// ── Main Component ────────────────────────────────────────────────────────────
const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route      = useRoute();
  const { product, nutrition } = route.params || {};

  const scrollY = useRef(new Animated.Value(0)).current;
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState('G');

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const {
    product_name,
    price,
    description,
    image_url,
    measurement,
  } = product;

  const finalUrl       = encodeURI(image_url || '');
  const measValue      = measurement?.value ?? '';
  const measUnit       = measurement?.unit  ?? '';

  /**
   * Normalise nutrition from two possible formats:
   *   • API format:     { kcal_per_100g, macros: { protein_pct, fat_pct, carbs_pct }, foodNutrients: [...] }
   *   • Scraper format: { Name, Kcal: "52", Protein: "2%", Fat: "3%", Carbohydrates: "96%" }
   */
  const parsePct = (val) => {
    if (val == null) return 0;
    if (typeof val === 'number') return val;
    const n = parseInt(String(val).replace('%', ''), 10);
    return isNaN(n) ? 0 : n;
  };

  const kcal       = nutrition?.kcal_per_100g
                   ?? (nutrition?.Kcal != null && nutrition.Kcal !== 'N/A'
                       ? parseInt(String(nutrition.Kcal), 10) : null);
  const proteinPct = parsePct(nutrition?.macros?.protein_pct ?? nutrition?.Protein);
  const fatPct     = parsePct(nutrition?.macros?.fat_pct     ?? nutrition?.Fat);
  const carbsPct   = parsePct(nutrition?.macros?.carbs_pct   ?? nutrition?.Carbohydrates);

  // Group food nutrients by unit (from API vegetables_fruits.json structure only)
  const nutrientsByUnit = (nutrition?.foodNutrients || []).reduce((acc, n) => {
    if (!acc[n.unitName]) acc[n.unitName] = [];
    acc[n.unitName].push(n);
    return acc;
  }, {});

  const validUnits    = ['G', 'MG', 'UG', 'KCAL'];
  const filteredUnits = Object.keys(nutrientsByUnit).filter(u => validUnits.includes(u));
  const activeUnit    = filteredUnits.includes(selectedUnit)
    ? selectedUnit
    : filteredUnits[0] || 'G';
  const activeNutrients = nutrientsByUnit[activeUnit] || [];

  // Detect if this is Selenium scraper format (has Name field, no foodNutrients)
  const isScraperFormat = nutrition?.Name != null && !nutrition?.foodNutrients;



  // Header parallax
  const IMAGE_HEIGHT = 260;
  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.4, 1],
    extrapolateLeft: 'extend',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = scrollY.interpolate({
    inputRange: [IMAGE_HEIGHT - 80, IMAGE_HEIGHT - 40],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* ── Sticky compact header (fades in on scroll) ── */}
      <Animated.View style={[styles.compactHeader, { opacity: headerOpacity }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.compactBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.compactTitle} numberOfLines={1}>{product_name}</Text>
      </Animated.View>

      {/* ── Scrollable content ── */}
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image with parallax */}
        <Animated.View
          style={[
            styles.heroContainer,
            { height: IMAGE_HEIGHT, transform: [{ scale: imageScale }] },
          ]}
        >
          <Image source={{ uri: finalUrl }} style={styles.heroImage} resizeMode="cover" />
          {/* Dark gradient overlay */}
          <View style={styles.heroOverlay} />

          {/* Back button on image */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.floatingBack}
          >
            <Text style={styles.floatingBackText}>←</Text>
          </TouchableOpacity>

          {/* Kcal chip */}
          {kcal != null && (
            <View style={styles.heroKcalBadge}>
              <Text style={styles.heroKcalText}>🔥 {kcal} kcal / 100g</Text>
            </View>
          )}
        </Animated.View>

        {/* ── Card content ── */}
        <View style={styles.contentCard}>
          {/* Name + Price row */}
          <View style={styles.titleRow}>
            <Text style={styles.productName}>{product_name}</Text>
            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>₹{price}</Text>
            </View>
          </View>

          {/* Measurement tag */}
          {(measValue || measUnit) ? (
            <View style={styles.measureTag}>
              <Text style={styles.measureText}>
                📦 {measValue} {measUnit}
              </Text>
            </View>
          ) : null}

          {/* Description */}
          {description ? (
            <Text style={styles.description}>{description}</Text>
          ) : null}

          {/* ── Macros section ── */}
          {(proteinPct > 0 || fatPct > 0 || carbsPct > 0) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Macronutrients</Text>
              <View style={styles.macroRings}>
                <NutritionRing
                  percentage={proteinPct}
                  color="#4CAF50"
                  label="Protein"
                  value={`${proteinPct}%`}
                />
                <NutritionRing
                  percentage={fatPct}
                  color="#FF8F00"
                  label="Fat"
                  value={`${fatPct}%`}
                />
                <NutritionRing
                  percentage={carbsPct}
                  color="#2196F3"
                  label="Carbs"
                  value={`${carbsPct}%`}
                />
              </View>
            </View>
          )}

          {/* ── Nutrition details ── */}
          {activeNutrients.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Nutrition Facts (per 100g)</Text>

              {/* Unit selector */}
              {filteredUnits.length > 1 && (
                <View style={styles.unitSelector}>
                  {filteredUnits.map(unit => (
                    <TouchableOpacity
                      key={unit}
                      onPress={() => setSelectedUnit(unit)}
                      style={[
                        styles.unitBtn,
                        activeUnit === unit && styles.unitBtnActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.unitBtnText,
                          activeUnit === unit && styles.unitBtnTextActive,
                        ]}
                      >
                        {unit}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Nutrient list */}
              <View style={styles.nutrientTable}>
                {activeNutrients.map((n, i) => (
                  <NutrientRow
                    key={n.nutrientId || i}
                    name={n.nutrientName}
                    value={n.value}
                    unit={n.unitName}
                    isEven={i % 2 === 0}
                  />
                ))}
              </View>
            </View>
          )}

          {/* ── Nutrition Summary (scraped or macro-only data) ── */}
          {nutrition && (activeNutrients.length === 0) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Nutrition Summary {isScraperFormat ? '(Scraped)' : ''}
              </Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Calories (per 100g)</Text>
                  <Text style={styles.summaryValue}>
                    {kcal != null && kcal !== 'N/A' ? `${kcal} kcal` : 'N/A'}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Protein</Text>
                  <Text style={styles.summaryValue}>
                    {nutrition?.Protein ?? (proteinPct ? `${proteinPct}%` : 'N/A')}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Fat</Text>
                  <Text style={styles.summaryValue}>
                    {nutrition?.Fat ?? (fatPct ? `${fatPct}%` : 'N/A')}
                  </Text>
                </View>
                <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.summaryLabel}>Carbohydrates</Text>
                  <Text style={styles.summaryValue}>
                    {nutrition?.Carbohydrates ?? (carbsPct ? `${carbsPct}%` : 'N/A')}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Spacer for bottom bar */}
          <View style={{ height: 100 }} />
        </View>
      </Animated.ScrollView>

      {/* ── Fixed bottom bar ── */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceBlock}>
          <Text style={styles.bottomPriceLabel}>Price</Text>
          <Text style={styles.bottomPrice}>₹{price}</Text>
        </View>
        <TouchableOpacity
          style={[styles.addToCartBtn, addedToCart && styles.addedBtn]}
          onPress={handleAddToCart}
        >
          <Text style={styles.addToCartText}>
            {addedToCart ? '✓ Added!' : '🛒 Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetailScreen;
