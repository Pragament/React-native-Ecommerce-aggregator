import { StyleSheet, Dimensions, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollView: {
    flex: 1,
  },
  
  // Back button
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 36,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrowText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 24,
  },

  // Hero Image
  heroContainer: {
    width: '100%',
    height: 260,
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  licenseOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  licenseText: {
    color: '#FFFFFF',
    fontSize: 12,
    textDecorationLine: 'underline',
  },

  // Content
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A202C',
    marginBottom: 16,
  },

  // Nutrition Fact Panel
  nutritionFactCard: {
    borderWidth: 2,
    borderColor: '#1A202C',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    marginBottom: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  amountLabel: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1A202C',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Grid Tab Selector
  tabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 1.5,
    borderColor: '#1A202C',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  tabCell: {
    width: '50%',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRightWidth: 0.75,
    borderBottomWidth: 0.75,
    borderColor: '#1A202C',
  },
  tabCellActive: {
    backgroundColor: '#E2E8F0',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A5568',
  },
  tabTextActive: {
    color: '#1A202C',
    fontWeight: '900',
  },

  // Nutrient List
  nutrientList: {
    marginTop: 4,
  },
  nutrientItem: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E2E8F0',
  },
  nutrientItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nutrientName: {
    fontSize: 14,
    color: '#1A202C',
    fontWeight: '600',
  },
  nutrientNameSub: {
    paddingLeft: 16,
    fontWeight: '400',
    color: '#4A5568',
  },
  nutrientValueText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A202C',
  },

  // Progress Bar
  progressBarContainer: {
    height: 5,
    backgroundColor: '#EDF2F7',
    borderRadius: 2.5,
    marginTop: 6,
    overflow: 'hidden',
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2.5,
  },

  // Calorie Breakdown Section
  calorieSection: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  calorieHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  calorieTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginRight: 6,
  },
  infoIcon: {
    fontSize: 14,
    color: '#718096',
  },
  calorieContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  calorieLegend: {
    flex: 1,
    marginLeft: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  legendText: {
    fontSize: 13,
    color: '#4A5568',
  },
  legendBold: {
    fontWeight: '700',
    color: '#1A202C',
  },
  noDataText: {
    textAlign: 'center',
    color: '#A0AEC0',
    fontSize: 14,
    paddingVertical: 20,
  },
});
