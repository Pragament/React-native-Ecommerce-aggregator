// screens/HomeScreen.styles.js
import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = 90;
const CARD_WIDTH    = (width - SIDEBAR_WIDTH - 36) / 2;  // 2 cols with padding

// ── Design Tokens ─────────────────────────────────────────────────────────────
const COLORS = {
  primary:       '#2E7D32',
  primaryDark:   '#1B5E20',
  primaryLight:  '#4CAF50',
  accent:        '#FF8F00',
  surface:       '#FFFFFF',
  background:    '#F1F8E9',
  sidebarBg:     '#E8F5E9',
  sidebarActive: '#FFFFFF',
  text:          '#1B5E20',
  textMuted:     '#757575',
  textOnGreen:   '#FFFFFF',
  skeleton:      '#C8E6C9',
  border:        '#C8E6C9',
};

export default StyleSheet.create({
  // ── Root ───────────────────────────────────────────────────────────────────
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // ── Header / Hero ──────────────────────────────────────────────────────────
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'ios' ? 50 : 36,
    paddingBottom: 0,
    elevation: 6,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textOnGreen,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#A5D6A7',
    marginTop: 2,
    letterSpacing: 0.3,
  },

  // ── Search ─────────────────────────────────────────────────────────────────
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 42,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  clearIcon: {
    fontSize: 14,
    color: '#A5D6A7',
    padding: 4,
  },

  // ── Category Tabs ──────────────────────────────────────────────────────────
  categoryBar: {
    maxHeight: 48,
  },
  categoryBarContent: {
    paddingHorizontal: 12,
    paddingBottom: 0,
    alignItems: 'center',
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 4,
    borderRadius: 8,
  },
  categoryTabActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderBottomWidth: 3,
    borderBottomColor: '#FFFFFF',
    borderRadius: 0,
  },
  categoryTabText: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  // ── Body Layout ────────────────────────────────────────────────────────────
  body: {
    flex: 1,
    flexDirection: 'row',
  },

  // ── Sidebar ────────────────────────────────────────────────────────────────
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: COLORS.sidebarBg,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  subcategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    position: 'relative',
  },
  subcategoryItemActive: {
    backgroundColor: COLORS.sidebarActive,
    borderRightWidth: 0,
  },
  subcategoryIndicator: {
    position: 'absolute',
    left: 0,
    top: 8,
    bottom: 8,
    width: 4,
    backgroundColor: COLORS.primaryLight,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  subcategoryText: {
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
    flex: 1,
    lineHeight: 15,
  },
  subcategoryTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  // ── Product Grid ───────────────────────────────────────────────────────────
  productGrid: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 10,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  // ── Empty State ────────────────────────────────────────────────────────────
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textMuted,
    fontWeight: '500',
  },

  // ── Skeleton ───────────────────────────────────────────────────────────────
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    justifyContent: 'space-between',
  },
  skeletonCard: {
    width: CARD_WIDTH + SIDEBAR_WIDTH / 2,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  skeletonImage: {
    width: '100%',
    height: 110,
    backgroundColor: COLORS.skeleton,
    borderRadius: 8,
    marginBottom: 8,
  },
  skeletonLine: {
    width: '80%',
    height: 12,
    backgroundColor: COLORS.skeleton,
    borderRadius: 6,
    marginBottom: 6,
  },
});
