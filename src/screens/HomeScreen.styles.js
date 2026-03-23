// src/screens/HomeScreen.styles.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0A0E1A',
  },

  // ── Summary bar ───────────────────────────────────────────────────────────
  summaryBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },

  summaryText: {
    color: '#6B7A99',
    fontSize: 13,
  },

  refreshBtn: {
    backgroundColor: '#1E2740',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  refreshBtnText: {
    color: '#F5C842',
    fontSize: 12,
    fontWeight: '600',
  },

  // ── Live market row ───────────────────────────────────────────────────────
  marketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D68F',
    marginRight: 6,
  },

  liveText: {
    color: '#00D68F',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },

  marketNote: {
    color: '#6B7A99',
    fontSize: 11,
  },

  // ── Scroll list ───────────────────────────────────────────────────────────
  scroll: {
    paddingTop: 4,
    paddingBottom: 30,
  },

  footer: {
    textAlign: 'center',
    color: '#2A3450',
    fontSize: 12,
    marginTop: 8,
  },

});

export default styles;