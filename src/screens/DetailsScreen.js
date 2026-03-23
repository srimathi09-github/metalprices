// src/screens/DetailsScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';

import { fetchMetalPrice } from '../services/api';
import styles from './DetailsScreen.styles';

const DetailsScreen = ({ route }) => {
  const { metalData: initialData } = route.params;

  const [data, setData]       = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // ── Refresh price independently ──────────────────────────────────────────
  const refreshData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fresh = await fetchMetalPrice(data.symbol);
      setData(fresh);
    } catch (err) {
      setError(err.message || 'Failed to refresh. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [data.symbol]);

  const changeColor  = data.isPositive ? '#00D68F' : '#FF4D4F';
  const changePrefix = data.isPositive ? '▲' : '▼';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>

      {/* Metal header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>{data.icon}</Text>
        <Text style={styles.headerName}>{data.name}</Text>
        <Text style={styles.headerSymbol}>{data.symbol} • {data.unit}</Text>
      </View>

      {/* Hero price card */}
      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>CURRENT PRICE</Text>
        <Text style={styles.heroPrice}>
          {data.currency}{data.price.toLocaleString('en-IN')}
        </Text>
        <View style={[styles.changeBadge, { backgroundColor: data.isPositive ? '#00D68F22' : '#FF4D4F22' }]}>
          <Text style={[styles.changeText, { color: changeColor }]}>
            {changePrefix} {data.currency}{Math.abs(data.change).toFixed(2)}
            {'  '}({changePrefix} {Math.abs(data.changePercent)}%)
          </Text>
        </View>
        <Text style={styles.heroTimestamp}>Last updated: {data.timestamp}</Text>
      </View>

      {/* Refresh button */}
      {loading ? (
        <View style={styles.refreshingRow}>
          <ActivityIndicator color="#F5C842" />
          <Text style={styles.refreshingText}>Updating price...</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.refreshBtn} onPress={refreshData}>
          <Text style={styles.refreshBtnText}>🔄  Refresh Price</Text>
        </TouchableOpacity>
      )}

      {/* Error message */}
      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>⚠️  {error}</Text>
        </View>
      )}

      {/* Price details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Price Details</Text>
        <InfoRow label="Previous Open"  value={`${data.currency}${data.prevOpen.toLocaleString('en-IN')}`} />
        <InfoRow label="Previous Close" value={`${data.currency}${data.prevClose.toLocaleString('en-IN')}`} />
        <InfoRow label="Day Change"     value={`${changePrefix} ${data.currency}${Math.abs(data.change).toFixed(2)}`} valueColor={changeColor} />
        <InfoRow label="Change %"       value={`${changePrefix} ${Math.abs(data.changePercent)}%`} valueColor={changeColor} />
      </View>

      {/* 52-week range */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>52-Week Range</Text>
        <InfoRow label="52W High" value={`${data.currency}${data.high52w.toLocaleString('en-IN')}`} valueColor="#00D68F" />
        <InfoRow label="52W Low"  value={`${data.currency}${data.low52w.toLocaleString('en-IN')}`}  valueColor="#FF4D4F" />
      </View>

      {/* Market info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Market Information</Text>
        <InfoRow label="Date"     value={data.date} />
        <InfoRow label="Time"     value={data.timestamp} />
        <InfoRow label="Currency" value="Indian Rupee (INR)" />
        <InfoRow label="Unit"     value={data.unit} />
      </View>

      <Text style={styles.disclaimer}>
        * Prices are indicative and for informational purposes only.{'\n'}
        Simulated data — integrate a live API for production use.
      </Text>

    </ScrollView>
  );
};

// ── Reusable row component ───────────────────────────────────────────────────
const InfoRow = ({ label, value, valueColor }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={[styles.infoValue, valueColor ? { color: valueColor } : null]}>
      {value}
    </Text>
  </View>
);

export default DetailsScreen;