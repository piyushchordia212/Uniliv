import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
  FlatList,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch } from "@/constants/api";
import { PropertyCard } from "@/components/PropertyCard";

const POPULAR_SEARCHES = [
  "PG near IIT Delhi",
  "Girls hostel Koramangala",
  "Co-ed PG Mumbai",
  "Budget PG Pune",
  "PG with food Bangalore",
];

const QUICK_FILTERS = [
  { label: "Under ₹8K", key: "maxPrice", value: 8000 },
  { label: "With AC", key: "amenities", value: "AC" },
  { label: "With Food", key: "amenities", value: "Food" },
  { label: "Verified only", key: "verified", value: true },
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [activeQuickFilter, setActiveQuickFilter] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const { data: properties, isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => {
      const params = new URLSearchParams();
      if (query) params.set("city", query);
      return apiFetch<any[]>(`/properties?${params}`);
    },
    enabled: query.length > 1,
  });

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Search header */}
      <View style={styles.searchHeader}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Feather name="x" size={20} color={Colors.text} />
        </Pressable>
        <View style={styles.searchInputContainer}>
          <Feather name="search" size={16} color={Colors.textSecondary} />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search city, locality or college..."
            placeholderTextColor={Colors.textTertiary}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Feather name="x-circle" size={16} color={Colors.textTertiary} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {query.length < 2 ? (
          <>
            {/* Popular searches */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Popular searches</Text>
              {POPULAR_SEARCHES.map((search, i) => (
                <Pressable
                  key={i}
                  style={styles.searchSuggestion}
                  onPress={() => setQuery(search.split(" ")[search.split(" ").length - 1])}
                >
                  <Feather name="trending-up" size={14} color={Colors.primary} />
                  <Text style={styles.searchSuggestionText}>{search}</Text>
                  <Feather name="arrow-up-left" size={14} color={Colors.textTertiary} />
                </Pressable>
              ))}
            </View>

            {/* Quick filters */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick filters</Text>
              <View style={styles.quickFiltersGrid}>
                {QUICK_FILTERS.map((filter) => (
                  <Pressable
                    key={filter.label}
                    style={[styles.quickFilter, activeQuickFilter === filter.label && styles.quickFilterActive]}
                    onPress={() => setActiveQuickFilter(activeQuickFilter === filter.label ? null : filter.label)}
                  >
                    <Text style={[styles.quickFilterText, activeQuickFilter === filter.label && styles.quickFilterTextActive]}>
                      {filter.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.resultsContainer}>
            {isLoading ? (
              [1, 2, 3].map(i => <View key={i} style={styles.skeleton} />)
            ) : properties && properties.length > 0 ? (
              <>
                <Text style={styles.resultsCount}>{properties.length} results found</Text>
                {properties.map((property, i) => (
                  <Animated.View key={property.id} entering={FadeInDown.delay(i * 50)}>
                    <PropertyCard property={property} />
                  </Animated.View>
                ))}
              </>
            ) : (
              <View style={styles.emptyContainer}>
                <Feather name="search" size={48} color={Colors.textTertiary} />
                <Text style={styles.emptyTitle}>No results for "{query}"</Text>
                <Text style={styles.emptySubtitle}>Try a different city or locality</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    padding: 0,
  },

  section: { padding: 20, gap: 12 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.text },
  searchSuggestion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  searchSuggestionText: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },
  quickFiltersGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickFilter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  quickFilterActive: { borderColor: Colors.primary, backgroundColor: "#FFF0F2" },
  quickFilterText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  quickFilterTextActive: { color: Colors.primary, fontFamily: "Inter_600SemiBold" },

  resultsContainer: { paddingTop: 8 },
  resultsCount: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.textSecondary, paddingHorizontal: 20, paddingVertical: 8 },
  skeleton: { height: 280, backgroundColor: Colors.backgroundTertiary, borderRadius: 16, marginHorizontal: 16, marginBottom: 16 },
  emptyContainer: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold", color: Colors.text },
  emptySubtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
});
