// src/components/MetalCard.styles.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#141929',
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1E2740',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    minHeight: 120,
  },

  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // ── Header ───────────────────────────────────────────────────────────────
  icon: {
    fontSize: 32,
    marginRight: 10,
  },

  nameBlock: {
    flex: 1,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  symbol: {
    color: '#6B7A99',
    fontSize: 12,
    marginTop: 2,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#1E2740',
    marginVertical: 12,
  },

  // ── Price ────────────────────────────────────────────────────────────────
  priceLabel: {
    color: '#6B7A99',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },

  price: {
    color: '#F5C842',
    fontSize: 22,
    fontWeight: '800',
  },

  unit: {
    color: '#6B7A99',
    fontSize: 11,
    marginTop: 2,
  },

  changeBlock: {
    alignItems: 'flex-end',
    gap: 6,
  },

  change: {
    fontSize: 14,
    fontWeight: '700',
  },

  timestamp: {
    color: '#6B7A99',
    fontSize: 11,
  },

  // ── Loading ──────────────────────────────────────────────────────────────
  loadingText: {
    color: '#6B7A99',
    marginTop: 8,
    fontSize: 13,
  },

  // ── Error ────────────────────────────────────────────────────────────────
  errorIcon: {
    fontSize: 28,
  },

  errorTitle: {
    color: '#FF4D4F',
    fontSize: 15,
    fontWeight: '700',
  },

  errorMsg: {
    color: '#6B7A99',
    fontSize: 12,
    textAlign: 'center',
  },

  retryBtn: {
    backgroundColor: '#F5C842',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 6,
  },

  retryText: {
    color: '#0A0E1A',
    fontWeight: '700',
    fontSize: 13,
  },

});

export default styles;