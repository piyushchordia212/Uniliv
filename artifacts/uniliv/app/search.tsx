import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch } from "@/constants/api";
import { PropertyCard } from "@/components/PropertyCard";

interface SearchResult {
  query: string;
  intent: {
    city?: string;
    locality?: string;
    type?: string;
    gender?: string;
    maxPrice?: number;
    amenities?: string[];
    college?: string;
    summary: string;
  };
  properties: any[];
  total: number;
}

const EXAMPLE_QUERIES = [
  "PG near IIT Delhi under ₹10,000",
  "Girls hostel in Koramangala with food",
  "Affordable co-ed PG in Mumbai with AC",
  "Boys PG near MIT Pune with WiFi",
  "Budget-friendly hostel in Bangalore",
  "Girls PG near Lady Shri Ram College",
];

const QUICK_CHIPS = [
  { label: "Near IIT Delhi", query: "PG near IIT Delhi" },
  { label: "Girls only", query: "Girls PG or hostel" },
  { label: "With food", query: "PG with food included" },
  { label: "Under ₹8K", query: "Budget PG under 8000" },
  { label: "AC rooms", query: "PG with AC rooms" },
  { label: "Co-living", query: "Co-ed co-living space" },
];

function IntentChip({ label, value }: { label: string; value?: string | number }) {
  if (!value) return null;
  return (
    <View style={styles.intentChip}>
      <Text style={styles.intentChipLabel}>{label}: </Text>
      <Text style={styles.intentChipValue}>{String(value)}</Text>
    </View>
  );
}

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const handleSearch = async (searchQuery: string) => {
    const q = searchQuery.trim();
    if (!q) return;

    Keyboard.dismiss();
    setIsSearching(true);
    setError(null);
    setResult(null);

    try {
      const data = await apiFetch<SearchResult>("/ai-search", {
        method: "POST",
        body: JSON.stringify({ query: q }),
      });
      setResult(data);
    } catch (e) {
      setError("Search failed. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleQuickChip = (chipQuery: string) => {
    setQuery(chipQuery);
    handleSearch(chipQuery);
  };

  const handleExampleQuery = (q: string) => {
    setQuery(q);
    handleSearch(q);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Search header */}
      <View style={styles.searchHeader}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={Colors.text} />
        </Pressable>
        <View style={styles.searchInputContainer}>
          <Feather name="search" size={16} color={isSearching ? Colors.primary : Colors.textSecondary} />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Ask anything e.g. 'PG near IIT Delhi'"
            placeholderTextColor={Colors.textTertiary}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
            onSubmitEditing={() => handleSearch(query)}
          />
          {query.length > 0 && !isSearching && (
            <Pressable onPress={() => { setQuery(""); setResult(null); setError(null); }}>
              <Feather name="x-circle" size={16} color={Colors.textTertiary} />
            </Pressable>
          )}
          {isSearching && <ActivityIndicator size="small" color={Colors.primary} />}
        </View>
        {query.trim().length > 0 && !isSearching && (
          <Pressable style={styles.searchBtn} onPress={() => handleSearch(query)}>
            <Text style={styles.searchBtnText}>Go</Text>
          </Pressable>
        )}
      </View>

      {/* AI badge */}
      <Animated.View entering={FadeIn} style={styles.aiBadge}>
        <View style={styles.aiDot} />
        <Text style={styles.aiText}>AI-powered natural language search</Text>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Loading state */}
        {isSearching && (
          <Animated.View entering={FadeInDown} style={styles.loadingContainer}>
            <View style={styles.thinkingCard}>
              <ActivityIndicator color={Colors.primary} />
              <View style={styles.thinkingText}>
                <Text style={styles.thinkingTitle}>Understanding your search...</Text>
                <Text style={styles.thinkingSubtitle}>"{query}"</Text>
              </View>
            </View>
            {[1, 2, 3].map(i => (
              <View key={i} style={[styles.skeleton, { height: i === 1 ? 290 : 260, opacity: 1 - i * 0.2 }]} />
            ))}
          </Animated.View>
        )}

        {/* Error state */}
        {error && !isSearching && (
          <Animated.View entering={FadeInDown} style={styles.errorContainer}>
            <Feather name="alert-circle" size={24} color={Colors.error} />
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryBtn} onPress={() => handleSearch(query)}>
              <Text style={styles.retryBtnText}>Try again</Text>
            </Pressable>
          </Animated.View>
        )}

        {/* Results */}
        {result && !isSearching && (
          <Animated.View entering={FadeInDown}>
            {/* AI interpretation banner */}
            <View style={styles.intentBanner}>
              <View style={styles.intentHeader}>
                <View style={styles.intentIconBox}>
                  <Ionicons name="sparkles" size={14} color={Colors.primary} />
                </View>
                <Text style={styles.intentSummary}>{result.intent.summary}</Text>
              </View>
              <View style={styles.intentChips}>
                <IntentChip label="City" value={result.intent.city} />
                <IntentChip label="Locality" value={result.intent.locality} />
                <IntentChip label="Type" value={result.intent.type} />
                <IntentChip label="Gender" value={result.intent.gender} />
                <IntentChip label="Budget" value={result.intent.maxPrice ? `₹${result.intent.maxPrice.toLocaleString("en-IN")}` : undefined} />
                <IntentChip label="College" value={result.intent.college} />
                {result.intent.amenities?.map(a => (
                  <IntentChip key={a} label="" value={a} />
                ))}
              </View>
            </View>

            {/* Result count */}
            <View style={styles.resultsCountRow}>
              <Text style={styles.resultsCount}>
                {result.total === 0 ? "No results found" : `${result.total} result${result.total !== 1 ? "s" : ""} found`}
              </Text>
              {result.total > 0 && (
                <Text style={styles.resultsSorted}>Sorted by match score</Text>
              )}
            </View>

            {/* Property cards */}
            {result.properties.length > 0 ? (
              result.properties.map((p, i) => (
                <Animated.View key={p.id} entering={FadeInDown.delay(i * 60)}>
                  <PropertyCard
                    property={p}
                    onPress={() => router.replace({ pathname: "/property/[id]", params: { id: p.id } })}
                  />
                </Animated.View>
              ))
            ) : (
              <View style={styles.noResultsContainer}>
                <Feather name="search" size={48} color={Colors.textTertiary} />
                <Text style={styles.noResultsTitle}>No properties match</Text>
                <Text style={styles.noResultsSubtitle}>Try a different search or remove some filters</Text>
                <Pressable
                  style={styles.clearBtn}
                  onPress={() => { setQuery(""); setResult(null); }}
                >
                  <Text style={styles.clearBtnText}>Start over</Text>
                </Pressable>
              </View>
            )}
          </Animated.View>
        )}

        {/* Empty state — show examples */}
        {!result && !isSearching && !error && (
          <Animated.View entering={FadeInDown}>
            {/* Quick chips */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Try asking</Text>
              <View style={styles.chipsGrid}>
                {QUICK_CHIPS.map(chip => (
                  <Pressable
                    key={chip.label}
                    style={styles.quickChip}
                    onPress={() => handleQuickChip(chip.query)}
                  >
                    <Ionicons name="sparkles" size={12} color={Colors.primary} />
                    <Text style={styles.quickChipText}>{chip.label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Example queries */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Example searches</Text>
              {EXAMPLE_QUERIES.map((q, i) => (
                <Pressable
                  key={i}
                  style={styles.exampleRow}
                  onPress={() => handleExampleQuery(q)}
                >
                  <View style={styles.exampleIcon}>
                    <Feather name="search" size={14} color={Colors.primary} />
                  </View>
                  <Text style={styles.exampleText}>{q}</Text>
                  <Feather name="arrow-up-left" size={14} color={Colors.textTertiary} />
                </Pressable>
              ))}
            </View>

            {/* AI info card */}
            <View style={styles.aiInfoCard}>
              <View style={styles.aiInfoIcon}>
                <Ionicons name="sparkles" size={20} color={Colors.primary} />
              </View>
              <View style={styles.aiInfoText}>
                <Text style={styles.aiInfoTitle}>Search in plain English</Text>
                <Text style={styles.aiInfoSubtitle}>
                  Describe what you need naturally — location, budget, amenities, college proximity. Our AI understands it all.
                </Text>
              </View>
            </View>
          </Animated.View>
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
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    backgroundColor: Colors.background,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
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
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: Colors.borderLight,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    padding: 0,
  },
  searchBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  searchBtnText: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold", fontSize: 14 },

  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFF8F9",
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  aiDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  aiText: { fontSize: 11, fontFamily: "Inter_500Medium", color: Colors.primary },

  loadingContainer: { padding: 16, gap: 16 },
  thinkingCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFF0F2",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary + "30",
  },
  thinkingText: { flex: 1, gap: 3 },
  thinkingTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.primary },
  thinkingSubtitle: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  skeleton: { height: 280, backgroundColor: Colors.backgroundTertiary, borderRadius: 16, marginHorizontal: 0 },

  errorContainer: { alignItems: "center", paddingVertical: 48, gap: 12 },
  errorText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.error, textAlign: "center", paddingHorizontal: 32 },
  retryBtn: { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 12 },
  retryBtnText: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold", fontSize: 14 },

  intentBanner: {
    backgroundColor: "#FFF8F9",
    margin: 16,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.primary + "25",
  },
  intentHeader: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  intentIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FFF0F2",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  intentSummary: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text, lineHeight: 20 },
  intentChips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  intentChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: Colors.primary + "30",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  intentChipLabel: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  intentChipValue: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: Colors.primary },

  resultsCountRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingBottom: 8 },
  resultsCount: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  resultsSorted: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary },

  noResultsContainer: { alignItems: "center", paddingVertical: 60, gap: 12 },
  noResultsTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold", color: Colors.text },
  noResultsSubtitle: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center", paddingHorizontal: 32 },
  clearBtn: { marginTop: 8, backgroundColor: Colors.backgroundSecondary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  clearBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },

  section: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8, gap: 14 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.text },

  chipsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFF0F2",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary + "30",
  },
  quickChipText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.primary },

  exampleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  exampleIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF0F2",
    alignItems: "center",
    justifyContent: "center",
  },
  exampleText: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },

  aiInfoCard: {
    flexDirection: "row",
    gap: 14,
    margin: 16,
    padding: 16,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 16,
    alignItems: "flex-start",
  },
  aiInfoIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFF0F2",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  aiInfoText: { flex: 1, gap: 4 },
  aiInfoTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  aiInfoSubtitle: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 19 },
});
