import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Svg, { Path, Circle } from 'react-native-svg';
import styles from './ProductDetailScreen.styles';

// Circular Pie Chart Component
const CircularPieChart = ({ size = 80, protein = 0, fat = 0, carbs = 0 }) => {
  const total = protein + fat + carbs;
  if (total === 0) {
    return (
      <Svg width={size} height={size} viewBox="0 0 40 40">
        <Circle cx="20" cy="20" r="20" fill="#E2E8F0" />
      </Svg>
    );
  }

  const p = protein / total;
  const f = fat / total;
  const c = carbs / total;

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

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { product } = route.params;

  const [activeTab, setActiveTab] = useState('Vitamins'); // Default matching the screenshot

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.noDataText}>No product data available.</Text>
      </View>
    );
  }

  const formatName = (rawName) => {
    return (rawName || '')
      .replace(' - ', ' • ')
      .replace(' · ', ' • ')
      .replace(' -', ' •')
      .replace('- ', '• ');
  };

  const openLicense = () => {
    if (product.license_url) {
      Linking.openURL(product.license_url).catch((err) =>
        console.error('Failed to open link:', err)
      );
    }
  };

  const tabs = [
    { id: 'General', label: 'General' },
    { id: 'Vitamins', label: 'Vitamins' },
    { id: 'Lipids', label: 'Lipids' },
    { id: 'Minerals', label: 'Minerals' },
    { id: 'Protein + aminoacids', label: 'Proteins' },
    { id: 'Carbohydrates', label: 'Carbohydrates' },
  ];

  // Helper to parse percentage integer out of strings like "12%", "3% g"
  const parsePercent = (pctStr) => {
    if (!pctStr) return 0;
    const cleaned = pctStr.replace(/[^0-9]/g, '');
    const num = parseInt(cleaned, 10);
    return isNaN(num) ? 0 : num;
  };

  const activeNutrientsList = product.nutrients?.[activeTab] || [];

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.7}
      >
        <Text style={styles.backArrowText}>←</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero image */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: product.image_url || 'https://via.placeholder.com/300' }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          {product.license_url && (
            <TouchableOpacity style={styles.licenseOverlay} onPress={openLicense} activeOpacity={0.8}>
              <Text style={styles.licenseText}>🔗 Source & licence</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Content container */}
        <View style={styles.contentContainer}>
          {/* Title */}
          <Text style={styles.productName}>{formatName(product.name)}</Text>

          {/* Nutrition Facts card */}
          <View style={styles.nutritionFactCard}>
            <Text style={styles.amountLabel}>Amount per 100 g</Text>

            {/* Grid Tab Selector */}
            <View style={styles.tabGrid}>
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <TouchableOpacity
                    key={tab.id}
                    style={[styles.tabCell, isActive && styles.tabCellActive]}
                    onPress={() => setActiveTab(tab.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Nutrient list for active tab */}
            <View style={styles.nutrientList}>
              {activeNutrientsList.length > 0 ? (
                activeNutrientsList.map((nutrient, idx) => {
                  const hasPct = nutrient.pct && nutrient.pct !== 'N/A' && nutrient.pct !== 'as low as possible';
                  const pctVal = hasPct ? parsePercent(nutrient.pct) : 0;
                  
                  return (
                    <View key={idx} style={styles.nutrientItem}>
                      <View style={styles.nutrientItemRow}>
                        <Text style={[styles.nutrientName, nutrient.is_sub && styles.nutrientNameSub]}>
                          {nutrient.name}
                        </Text>
                        <Text style={styles.nutrientValueText}>
                          {nutrient.value}
                          {hasPct && ` | ${nutrient.pct}`}
                        </Text>
                      </View>
                      
                      {/* Progress bar */}
                      {hasPct && pctVal > 0 && (
                        <View style={styles.progressBarContainer}>
                          <View
                            style={[
                              styles.progressBarFill,
                              {
                                width: `${Math.min(pctVal, 100)}%`,
                                backgroundColor: activeTab === 'Vitamins' ? '#FF9800' : '#4CAF50',
                              },
                            ]}
                          />
                        </View>
                      )}
                    </View>
                  );
                })
              ) : (
                <Text style={styles.noDataText}>No nutrients recorded under this section.</Text>
              )}
            </View>
          </View>

          {/* Calorie Breakdown card */}
          <View style={styles.calorieSection}>
            <View style={styles.calorieHeader}>
              <Text style={styles.calorieTitle}>Calorie breakdown</Text>
              <Text style={styles.infoIcon}>ℹ️</Text>
            </View>

            <View style={styles.calorieContent}>
              <CircularPieChart
                protein={parseFloat(product.calorie_breakdown?.protein?.pct ?? 0)}
                fat={parseFloat(product.calorie_breakdown?.fat?.pct ?? 0)}
                carbs={parseFloat(product.calorie_breakdown?.carbs?.pct ?? 0)}
                size={80}
              />
              
              <View style={styles.calorieLegend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
                  <Text style={styles.legendText}>
                    Protein:{' '}
                    <Text style={styles.legendBold}>
                      {product.calorie_breakdown?.protein?.pct || '0%'}
                    </Text>{' '}
                    | {product.calorie_breakdown?.protein?.kcal || '0 kcal'}
                  </Text>
                </View>
                
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
                  <Text style={styles.legendText}>
                    Fat:{' '}
                    <Text style={styles.legendBold}>
                      {product.calorie_breakdown?.fat?.pct || '0%'}
                    </Text>{' '}
                    | {product.calorie_breakdown?.fat?.kcal || '0 kcal'}
                  </Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#E91E63' }]} />
                  <Text style={styles.legendText}>
                    Carbs:{' '}
                    <Text style={styles.legendBold}>
                      {product.calorie_breakdown?.carbs?.pct || '0%'}
                    </Text>{' '}
                    | {product.calorie_breakdown?.carbs?.kcal || '0 kcal'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetailScreen;
