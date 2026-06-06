// screens/ProductDetailScreen.styles.js
import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },

  // ── Compact sticky header ────────────────────────────────────────────────
  compactHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 50 : 36,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: '#2E7D32',
  },
  compactBack: {
    marginRight: 12,
    padding: 4,
  },
  backArrow: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  compactTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // ── Hero image ────────────────────────────────────────────────────────────
  heroContainer: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#C8E6C9',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: 'rgba(27,94,32,0.55)',
  },
  floatingBack: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 36,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingBackText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
    lineHeight: 22,
  },
  heroKcalBadge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroKcalText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  // ── Content card ──────────────────────────────────────────────────────────
  contentCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  productName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '800',
    color: '#1B5E20',
    lineHeight: 26,
    marginRight: 12,
  },
  priceBadge: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  priceText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },

  measureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F8E9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  measureText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },

  description: {
    fontSize: 14,
    color: '#616161',
    lineHeight: 20,
    marginBottom: 16,
  },

  // ── Sections ──────────────────────────────────────────────────────────────
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2E7D32',
    marginBottom: 14,
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: '#C8E6C9',
  },

  // ── Macro rings ───────────────────────────────────────────────────────────
  macroRings: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#F9FBE7',
    borderRadius: 16,
  },
  ringWrapper: {
    alignItems: 'center',
  },
  ringBg: {
    position: 'absolute',
  },
  ringFill: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  ringCenter: {
    width: 68,
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringPct: {
    fontSize: 13,
    fontWeight: '800',
  },
  ringLabel: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: '700',
    color: '#757575',
  },
  ringValue: {
    fontSize: 10,
    color: '#BDBDBD',
  },

  // ── Unit selector ─────────────────────────────────────────────────────────
  unitSelector: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 3,
  },
  unitBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: 8,
  },
  unitBtnActive: {
    backgroundColor: '#2E7D32',
  },
  unitBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#616161',
  },
  unitBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  // ── Nutrient table ────────────────────────────────────────────────────────
  nutrientTable: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  nutrientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F8E9',
  },
  nutrientRowEven: {
    backgroundColor: '#F9FBE7',
  },
  nutrientName: {
    flex: 1,
    fontSize: 13,
    color: '#424242',
    fontWeight: '500',
  },
  nutrientValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2E7D32',
  },
  nutrientUnit: {
    fontSize: 11,
    fontWeight: '400',
    color: '#9E9E9E',
  },

  // ── Summary card (for scraped-only nutrition) ─────────────────────────────
  summaryCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#C8E6C9',
    overflow: 'hidden',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8F5E9',
    backgroundColor: '#FFFFFF',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#616161',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
  },

  // ── Bottom cart bar ───────────────────────────────────────────────────────
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    borderTopWidth: 1,
    borderTopColor: '#E8F5E9',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  bottomPriceBlock: {
    marginRight: 16,
  },
  bottomPriceLabel: {
    fontSize: 11,
    color: '#9E9E9E',
  },
  bottomPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2E7D32',
  },
  addToCartBtn: {
    flex: 1,
    backgroundColor: '#2E7D32',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  addedBtn: {
    backgroundColor: '#4CAF50',
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  // ── Error ─────────────────────────────────────────────────────────────────
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 16,
  },
  backBtn: {
    backgroundColor: '#2E7D32',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
