// src/components/MetalCard.js
import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import styles from './MetalCard.styles';

const MetalCard = ({ data, loading, error, onPress, onRetry }) => {

  // ── LOADING STATE ────────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={[styles.card, styles.centered]}>
        <ActivityIndicator size="large" color="#F5C842" />
        <Text style={styles.loadingText}>Fetching price...</Text>
      </View>
    );
  }

  // ── ERROR STATE ──────────────────────────────────────────────────────────
  if (error) {
    return (
      <View style={[styles.card, styles.centered]}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Failed to load</Text>
        <Text style={styles.errorMsg}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── NO DATA YET ──────────────────────────────────────────────────────────
  if (!data) return null;

  const changeColor  = data.isPositive ? '#00D68F' : '#FF4D4F';
  const changePrefix = data.isPositive ? '▲' : '▼';

  // ── DATA STATE ───────────────────────────────────────────────────────────
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>

      {/* Header row */}
      <View style={styles.row}>
        <Text style={styles.icon}>{data.icon}</Text>
        <View style={styles.nameBlock}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.symbol}>{data.symbol}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: data.isPositive ? '#00D68F22' : '#FF4D4F22' }]}>
          <Text style={[styles.badgeText, { color: changeColor }]}>
            {changePrefix} {Math.abs(data.changePercent)}%
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Price row */}
      <View style={styles.row}>
        <View>
          <Text style={styles.priceLabel}>CURRENT PRICE</Text>
          <Text style={styles.price}>
            {data.currency}{data.price.toLocaleString('en-IN')}
          </Text>
          <Text style={styles.unit}>{data.unit}</Text>
        </View>
        <View style={styles.changeBlock}>
          <Text style={[styles.change, { color: changeColor }]}>
            {changePrefix} {data.currency}{Math.abs(data.change).toFixed(2)}
          </Text>
          <Text style={styles.timestamp}>🕐 {data.timestamp}</Text>
        </View>
      </View>

    </TouchableOpacity>
  );
};

export default MetalCard;