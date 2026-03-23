// src/screens/DetailsScreen.styles.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0A0E1A',
  },

  scroll: {
    paddingBottom: 40,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 8,
  },

  headerIcon: {
    fontSize: 52,
    marginBottom: 8,
  },

  headerName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  headerSymbol: {
    color: '#6B7A99',
    fontSize: 13,
    marginTop: 4,
  },

  // ── Hero price card ───────────────────────────────────────────────────────
  heroCard: {
    backgroundColor: '#141929',
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E2740',
  },

  heroLabel: {
    color: '#6B7A99',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  heroPrice: {
    color: '#F5C842',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 12,
  },

  changeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },

  changeText: {
    fontSize: 15,
    fontWeight: '700',
  },

  heroTimestamp: {
    color: '#6B7A99',
    fontSize: 12,
  },

  // ── Refresh ───────────────────────────────────────────────────────────────
  refreshBtn: {
    backgroundColor: '#1E2740',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A3450',
  },

  refreshBtnText: {
    color: '#F5C842',
    fontSize: 15,
    fontWeight: '700',
  },

  refreshingRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    paddingVertical: 14,
  },

  refreshingText: {
    color: '#6B7A99',
    fontSize: 14,
  },

  // ── Error ─────────────────────────────────────────────────────────────────
  errorBox: {
    backgroundColor: '#FF4D4F22',
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FF4D4F44',
  },

  errorText: {
    color: '#FF4D4F',
    fontSize: 13,
    textAlign: 'center',
  },

  // ── Info sections ─────────────────────────────────────────────────────────
  section: {
    backgroundColor: '#141929',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E2740',
  },

  sectionTitle: {
    color: '#6B7A99',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
    textTransform: 'uppercase',
  },

  // ── Info rows ─────────────────────────────────────────────────────────────
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1E2740',
  },

  infoLabel: {
    color: '#8A9BB8',
    fontSize: 14,
  },

  infoValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  // ── Disclaimer ────────────────────────────────────────────────────────────
  disclaimer: {
    color: '#2A3450',
    fontSize: 11,
    textAlign: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    lineHeight: 18,
  },

});

export default styles;