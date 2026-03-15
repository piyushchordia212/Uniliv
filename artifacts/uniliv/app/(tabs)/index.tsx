import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Pressable,
  Image,
  Platform,
  Modal,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import Animated, { FadeInDown, useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";
import { router, useLocalSearchParams } from "expo-router";

import Colors from "@/constants/colors";
import { PropertyCard } from "@/components/PropertyCard";
import { FilterBar, FilterState } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { apiFetch, seedData, DEMO_USER_ID } from "@/constants/api";
import { useAuth } from "@/contexts/auth";

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

interface Property {
  id: string;
  name: string;
  type: string;
  city: string;
  locality: string;
  price: number;
  originalPrice?: number;
  gender: string;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  verified: boolean;
  distanceFromCollege?: string;
  availableRooms: number;
  matchScore?: number;
}

const FEATURED_CITIES = [
  { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300", count: "240+ PGs" },
  { name: "Bangalore", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=300", count: "180+ PGs" },
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=300", count: "320+ PGs" },
  { name: "Pune", image: "https://images.unsplash.com/photo-1541362240614-a0e9e06d4c23?w=300", count: "150+ PGs" },
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ city?: string }>();
  const [filters, setFilters] = useState<FilterState>({
    city: params.city || "",
    type: "all",
    gender: "all",
    maxPrice: 20000,
  });
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    if (params.city) {
      setFilters(prev => ({ ...prev, city: params.city as string }));
    }
  }, [params.city]);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [draftFilters, setDraftFilters] = useState<FilterState>(filters);
  const scrollY = useSharedValue(0);
  const { isLoggedIn } = useAuth();

  const { data: properties, isLoading, refetch } = useQuery<Property[]>({
    queryKey: ["properties", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.city) params.set("city", filters.city);
      if (filters.type !== "all") params.set("type", filters.type);
      if (filters.gender !== "all") params.set("gender", filters.gender);
      if (filters.maxPrice < 20000) params.set("maxPrice", String(filters.maxPrice));
      return apiFetch<Property[]>(`/properties?${params.toString()}`);
    },
    enabled: seeded,
  });

  useEffect(() => {
    const initialize = async () => {
      try {
        await seedData();
        setSeeded(true);
      } catch {
        setSeeded(true);
      }
    };
    initialize();
  }, []);

  const handleFilterChange = useCallback((key: keyof FilterState, value: string | number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const featuredProperties = properties?.filter(p => p.verified && p.availableRooms > 0) ?? [];
  const allProperties = properties ?? [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerGreeting}>Find your perfect stay with</Text>
            <Text style={styles.headerTitle}>UNILIV</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable style={styles.headerBtn}>
              <Feather name="bell" size={20} color={Colors.text} />
            </Pressable>
            <Pressable style={styles.headerBtn}>
              {isLoggedIn ? (
                <View style={[styles.avatar, styles.avatarInitials]}>
                  <Text style={styles.avatarInitialsText}>A</Text>
                </View>
              ) : (
                <View style={[styles.avatar, styles.avatarGuest]}>
                  <Feather name="user" size={18} color={Colors.textTertiary} />
                </View>
              )}
            </Pressable>
          </View>
        </View>

        <SearchBar city={filters.city} />
        <FilterBar filters={filters} onFilterChange={handleFilterChange} onOpenFilters={() => { setDraftFilters(filters); setShowFiltersModal(true); }} />
      </View>

      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={Colors.primary} />
        }
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 100 }
        ]}
      >
        {/* Featured Cities */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular cities</Text>
            <Pressable onPress={() => router.push("/cities")}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.citiesScroll}>
            {FEATURED_CITIES.map((city) => (
              <Pressable
                key={city.name}
                style={styles.cityCard}
                onPress={() => handleFilterChange("city", filters.city === city.name ? "" : city.name)}
              >
                <Image source={{ uri: city.image }} style={styles.cityImage} />
                <View style={[styles.cityOverlay, filters.city === city.name && styles.cityOverlayActive]} />
                <View style={styles.cityInfo}>
                  <Text style={styles.cityName}>{city.name}</Text>
                  <Text style={styles.cityCount}>{city.count}</Text>
                </View>
                {filters.city === city.name && (
                  <View style={styles.citySelected}>
                    <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                  </View>
                )}
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Properties */}
        {featuredProperties.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top rated</Text>
              <View style={styles.sectionBadge}>
                <Ionicons name="star" size={11} color={Colors.gold} />
                <Text style={styles.sectionBadgeText}>Verified only</Text>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {featuredProperties.slice(0, 4).map((property, i) => (
                <Animated.View key={property.id} entering={FadeInDown.delay(i * 80)}>
                  <View style={styles.featuredCard}>
                    <PropertyCard property={property} horizontal />
                  </View>
                </Animated.View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* All Properties */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {filters.city ? `In ${filters.city}` : "All properties"}
              {" "}
              <Text style={styles.propertyCount}>({allProperties.length})</Text>
            </Text>
          </View>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              {[1, 2, 3].map(i => (
                <View key={i} style={styles.skeleton} />
              ))}
            </View>
          ) : allProperties.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Feather name="home" size={48} color={Colors.textTertiary} />
              <Text style={styles.emptyTitle}>No properties found</Text>
              <Text style={styles.emptySubtitle}>Try adjusting your filters</Text>
              <Pressable
                style={styles.resetBtn}
                onPress={() => setFilters({ city: "", type: "all", gender: "all", maxPrice: 20000 })}
              >
                <Text style={styles.resetBtnText}>Reset filters</Text>
              </Pressable>
            </View>
          ) : (
            allProperties.map((property, i) => (
              <Animated.View key={property.id} entering={FadeInDown.delay(i * 60)}>
                <PropertyCard property={property} />
              </Animated.View>
            ))
          )}
        </View>
      </AnimatedScrollView>

      {/* Filters Modal */}
      <Modal visible={showFiltersModal} animationType="slide" transparent presentationStyle="formSheet">
        <View style={styles.filtersOverlay}>
          <View style={styles.filtersSheet}>
            <View style={styles.filtersHandle} />
            <View style={styles.filtersHeader}>
              <Text style={styles.filtersTitle}>Filters</Text>
              <Pressable onPress={() => setShowFiltersModal(false)}>
                <Feather name="x" size={22} color={Colors.text} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.filtersBody}>
              {/* City */}
              <Text style={styles.filterSectionLabel}>City</Text>
              <View style={styles.filterChipGrid}>
                {["Delhi", "Bangalore", "Mumbai", "Pune", "Hyderabad", "Chennai"].map(city => (
                  <Pressable
                    key={city}
                    style={[styles.filterChip, draftFilters.city === city && styles.filterChipActive]}
                    onPress={() => setDraftFilters(prev => ({ ...prev, city: prev.city === city ? "" : city }))}
                  >
                    <Feather name="map-pin" size={12} color={draftFilters.city === city ? Colors.primary : Colors.textSecondary} />
                    <Text style={[styles.filterChipText, draftFilters.city === city && styles.filterChipTextActive]}>{city}</Text>
                  </Pressable>
                ))}
              </View>

              {/* Type */}
              <Text style={styles.filterSectionLabel}>Type</Text>
              <View style={styles.filterChipRow}>
                {([["all", "All"], ["pg", "PG"], ["hostel", "Hostel"]] as const).map(([val, label]) => (
                  <Pressable
                    key={val}
                    style={[styles.filterChip, styles.filterChipFlex, draftFilters.type === val && styles.filterChipActive]}
                    onPress={() => setDraftFilters(prev => ({ ...prev, type: val }))}
                  >
                    <Text style={[styles.filterChipText, draftFilters.type === val && styles.filterChipTextActive]}>{label}</Text>
                  </Pressable>
                ))}
              </View>

              {/* Gender */}
              <Text style={styles.filterSectionLabel}>Gender</Text>
              <View style={styles.filterChipRow}>
                {([["all", "Any"], ["male", "Boys"], ["female", "Girls"], ["co-ed", "Co-ed"]] as const).map(([val, label]) => (
                  <Pressable
                    key={val}
                    style={[styles.filterChip, styles.filterChipFlex, draftFilters.gender === val && styles.filterChipActive]}
                    onPress={() => setDraftFilters(prev => ({ ...prev, gender: val }))}
                  >
                    <Text style={[styles.filterChipText, draftFilters.gender === val && styles.filterChipTextActive]}>{label}</Text>
                  </Pressable>
                ))}
              </View>

              {/* Budget */}
              <Text style={styles.filterSectionLabel}>Max budget / month</Text>
              <View style={styles.filterChipGrid}>
                {[5000, 7000, 10000, 12000, 15000, 20000].map(price => (
                  <Pressable
                    key={price}
                    style={[styles.filterChip, draftFilters.maxPrice === price && styles.filterChipActive]}
                    onPress={() => setDraftFilters(prev => ({ ...prev, maxPrice: price }))}
                  >
                    <Text style={[styles.filterChipText, draftFilters.maxPrice === price && styles.filterChipTextActive]}>
                      {price === 20000 ? "Any" : `≤₹${(price / 1000).toFixed(0)}K`}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>

            {/* Actions */}
            <View style={styles.filtersActions}>
              <Pressable
                style={styles.filtersReset}
                onPress={() => setDraftFilters({ city: "", type: "all", gender: "all", maxPrice: 20000 })}
              >
                <Text style={styles.filtersResetText}>Reset all</Text>
              </Pressable>
              <Pressable
                style={styles.filtersApply}
                onPress={() => { setFilters(draftFilters); setShowFiltersModal(false); }}
              >
                <Text style={styles.filtersApplyText}>Show results</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  header: {
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    zIndex: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerGreeting: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  headerTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: Colors.primary,
    lineHeight: 32,
  },
  headerActions: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  avatarInitials: {
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitialsText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  avatarGuest: {
    backgroundColor: Colors.backgroundTertiary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: "dashed",
  },
  scrollContent: {
    paddingTop: 8,
  },
  section: {
    marginBottom: 4,
    paddingVertical: 16,
    backgroundColor: Colors.background,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  propertyCount: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  seeAll: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    color: Colors.primary,
  },
  sectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.warningLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  sectionBadgeText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    color: Colors.warning,
  },
  citiesScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  cityCard: {
    width: 120,
    height: 80,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  cityImage: {
    width: "100%",
    height: "100%",
  },
  cityOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  cityOverlayActive: {
    backgroundColor: "rgba(255,56,92,0.2)",
  },
  cityInfo: {
    position: "absolute",
    bottom: 8,
    left: 8,
  },
  cityName: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  cityCount: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
  citySelected: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  horizontalScroll: {
    paddingHorizontal: 16,
    gap: 0,
  },
  featuredCard: {
    width: 300,
  },
  loadingContainer: {
    gap: 16,
    paddingHorizontal: 16,
  },
  skeleton: {
    height: 320,
    backgroundColor: Colors.backgroundTertiary,
    borderRadius: 16,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    textAlign: "center",
  },
  resetBtn: {
    marginTop: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  resetBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },

  filtersOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  filtersSheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "85%",
    paddingBottom: 32,
  },
  filtersHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 4,
  },
  filtersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  filtersTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  filtersBody: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  filterSectionLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 8,
    marginBottom: 4,
  },
  filterChipGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  filterChipRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  filterChipFlex: {
    flex: 1,
    justifyContent: "center",
  },
  filterChipActive: {
    borderColor: Colors.primary,
    backgroundColor: "#FFF0F2",
  },
  filterChipText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: Colors.textSecondary,
    textAlign: "center",
  },
  filterChipTextActive: {
    color: Colors.primary,
    fontFamily: "Inter_600SemiBold",
  },
  filtersActions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  filtersReset: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: "center",
  },
  filtersResetText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: Colors.textSecondary,
  },
  filtersApply: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: "center",
  },
  filtersApplyText: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});
