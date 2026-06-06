// screens/ProductScreen.styles.js  —  Card styles for the product grid
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = 90;
const CARD_WIDTH    = (width - SIDEBAR_WIDTH - 36) / 2;

export default StyleSheet.create({
  // ── Wrapper with shadow ─────────────────────────────────────────────────────
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },

  // ── Image area ──────────────────────────────────────────────────────────────
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 100,
    backgroundColor: '#F1F8E9',
  },
  kcalBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(27,94,32,0.85)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  kcalText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // ── Info section ───────────────────────────────────────────────────────────
  info: {
    padding: 8,
  },
  productName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1B5E20',
    lineHeight: 16,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2E7D32',
  },
  measurement: {
    fontSize: 10,
    color: '#9E9E9E',
  },

  // ── Macro bars ─────────────────────────────────────────────────────────────
  macrosContainer: {
    marginBottom: 8,
  },
  macroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  macroLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: '#757575',
    width: 12,
    marginRight: 4,
  },
  macroBarBg: {
    flex: 1,
    height: 5,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  macroBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  macroPct: {
    fontSize: 8,
    color: '#757575',
    width: 24,
    textAlign: 'right',
    marginLeft: 4,
  },

  // ── CTA Button ─────────────────────────────────────────────────────────────
  detailBtn: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingVertical: 5,
    alignItems: 'center',
  },
  detailBtnText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2E7D32',
    letterSpacing: 0.3,
  },
});
