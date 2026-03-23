// src/screens/HomeScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import MetalCard from '../components/MetalCard';
import { fetchMetalPrice, METAL_SYMBOLS } from '../services/api';
import styles from './HomeScreen.styles';

const HomeScreen = ({ navigation }) => {

  // Per-metal state: { loading, error, data }
  const [metals, setMetals] = useState(
    Object.fromEntries(
      METAL_SYMBOLS.map((sym) => [sym, { loading: true, error: null, data: null }])
    )
  );
  const [refreshing, setRefreshing] = useState(false);

  // ── Fetch a single metal independently ──────────────────────────────────
  const fetchSingleMetal = useCallback(async (symbol) => {
    setMetals((prev) => ({
      ...prev,
      [symbol]: { ...prev[symbol], loading: true, error: null },
    }));
    try {
      const data = await fetchMetalPrice(symbol);
      setMetals((prev) => ({
        ...prev,
        [symbol]: { loading: false, error: null, data },
      }));
    } catch (err) {
      setMetals((prev) => ({
        ...prev,
        [symbol]: { loading: false, error: err.message || 'Something went wrong.', data: null },
      }));
    }
  }, []);

  // ── Fetch all metals in parallel ─────────────────────────────────────────
  const fetchAllMetals = useCallback(() => {
    METAL_SYMBOLS.forEach((symbol) => fetchSingleMetal(symbol));
  }, [fetchSingleMetal]);

  // ── Load on screen focus ─────────────────────────────────────────────────
  useFocusEffect(
    useCallback(() => {
      fetchAllMetals();
    }, [fetchAllMetals])
  );

  // ── Pull-to-refresh ──────────────────────────────────────────────────────
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.allSettled(METAL_SYMBOLS.map((s) => fetchSingleMetal(s)));
    setRefreshing(false);
  }, [fetchSingleMetal]);

  // ── Navigate to Details ──────────────────────────────────────────────────
  const handleCardPress = (metalData) => {
    navigation.navigate('Details', { metalData });
  };

  const loadedCount = METAL_SYMBOLS.filter((s) => metals[s].data).length;

  return (
    <View style={styles.container}>

      {/* Summary bar */}
      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          {loadedCount}/{METAL_SYMBOLS.length} metals loaded
        </Text>
        <TouchableOpacity onPress={fetchAllMetals} style={styles.refreshBtn}>
          <Text style={styles.refreshBtnText}>🔄 Refresh All</Text>
        </TouchableOpacity>
      </View>

      {/* Live market indicator */}
      <View style={styles.marketRow}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>LIVE MARKET</Text>
        <Text style={styles.marketNote}> • Prices in INR per gram</Text>
      </View>

      {/* Metal cards list */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#F5C842"
            colors={['#F5C842']}
          />
        }
      >
        {METAL_SYMBOLS.map((symbol) => (
          <MetalCard
            key={symbol}
            data={metals[symbol].data}
            loading={metals[symbol].loading}
            error={metals[symbol].error}
            onPress={() => handleCardPress(metals[symbol].data)}
            onRetry={() => fetchSingleMetal(symbol)}
          />
        ))}

        <Text style={styles.footer}>
          Data refreshes on each visit • Pull to refresh
        </Text>
      </ScrollView>

    </View>
  );
};

export default HomeScreen;