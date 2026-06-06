// screens/ProductScreen.js  —  Product card used in the listing grid
import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import styles from './ProductScreen.styles';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = 90;
const CARD_WIDTH    = (width - SIDEBAR_WIDTH - 36) / 2;

// Macro bar component
const MacroBar = ({ label, pct, color }) => {
  if (pct == null) return null;
  return (
    <View style={styles.macroRow}>
      <Text style={styles.macroLabel}>{label}</Text>
      <View style={styles.macroBarBg}>
        <View style={[styles.macroBarFill, { width: `${Math.min(pct, 100)}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.macroPct}>{pct}%</Text>
    </View>
  );
};

const ProductCard = ({ product, nutrition, onPress }) => {
  const { product_name, price, image_url, measurement } = product;

  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn  = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30 }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1,    useNativeDriver: true, speed: 20 }).start();

  const finalUrl = encodeURI(image_url || '');

  /**
   * Normalise nutrition from two possible formats:
   *   • API format:     { kcal_per_100g, macros: { protein_pct, fat_pct, carbs_pct } }
   *   • Scraper format: { Kcal: "52", Protein: "2%", Fat: "3%", Carbohydrates: "96%" }
   */
  const parsePct = (val) => {
    if (val == null) return null;
    if (typeof val === 'number') return val;
    const n = parseInt(String(val).replace('%', ''), 10);
    return isNaN(n) ? null : n;
  };

  const kcal       = nutrition?.kcal_per_100g
                   ?? (nutrition?.Kcal != null && nutrition.Kcal !== 'N/A'
                       ? parseInt(nutrition.Kcal, 10) : null);
  const proteinPct = parsePct(nutrition?.macros?.protein_pct ?? nutrition?.Protein);
  const fatPct     = parsePct(nutrition?.macros?.fat_pct     ?? nutrition?.Fat);
  const carbsPct   = parsePct(nutrition?.macros?.carbs_pct   ?? nutrition?.Carbohydrates);

  // Measurement label
  const measLabel = measurement
    ? `${measurement.value} ${measurement.unit}`
    : '';

  return (
    <Animated.View style={[styles.cardWrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        {/* Product image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: finalUrl }}
            style={styles.image}
            resizeMode="cover"
            onError={() => {}}
          />
          {/* Kcal badge */}
          {kcal != null && (
            <View style={styles.kcalBadge}>
              <Text style={styles.kcalText}>{kcal} kcal</Text>
            </View>
          )}
        </View>

        {/* Product info */}
        <View style={styles.info}>
          <Text style={styles.productName} numberOfLines={2}>
            {product_name}
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{price}</Text>
            {measLabel ? (
              <Text style={styles.measurement}>{measLabel}</Text>
            ) : null}
          </View>

          {/* Macro bars */}
          {(proteinPct != null || fatPct != null || carbsPct != null) && (
            <View style={styles.macrosContainer}>
              <MacroBar label="P"  pct={proteinPct} color="#4CAF50" />
              <MacroBar label="F"  pct={fatPct}     color="#FF8F00" />
              <MacroBar label="C"  pct={carbsPct}   color="#2196F3" />
            </View>
          )}

          {/* CTA */}
          <TouchableOpacity style={styles.detailBtn} onPress={onPress}>
            <Text style={styles.detailBtnText}>View Details →</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ProductCard;
