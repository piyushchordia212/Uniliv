import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";

export type FilterState = {
  city: string;
  type: "all" | "pg" | "hostel";
  gender: "all" | "male" | "female" | "co-ed";
  maxPrice: number;
};

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string | number) => void;
  onOpenFilters: () => void;
}

function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.city) count++;
  if (filters.type !== "all") count++;
  if (filters.gender !== "all") count++;
  if (filters.maxPrice < 20000) count++;
  return count;
}

function filterSummaryLabel(filters: FilterState): string {
  const parts: string[] = [];
  if (filters.city) parts.push(filters.city);
  if (filters.type !== "all") parts.push(filters.type.toUpperCase());
  if (filters.gender !== "all") {
    const g = filters.gender === "co-ed" ? "Co-ed" : filters.gender.charAt(0).toUpperCase() + filters.gender.slice(1);
    parts.push(g);
  }
  if (filters.maxPrice < 20000) parts.push(`≤₹${(filters.maxPrice / 1000).toFixed(0)}K`);
  return parts.join(" · ");
}

export function FilterBar({ filters, onFilterChange, onOpenFilters }: FilterBarProps) {
  const activeCount = countActiveFilters(filters);
  const hasFilters = activeCount > 0;

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.filterBtn, hasFilters && styles.filterBtnActive, pressed && styles.filterBtnPressed]}
        onPress={onOpenFilters}
      >
        <Feather name="sliders" size={14} color={hasFilters ? Colors.primary : Colors.textSecondary} />
        <Text style={[styles.filterBtnText, hasFilters && styles.filterBtnTextActive]}>Filters</Text>
        {hasFilters && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{activeCount}</Text>
          </View>
        )}
      </Pressable>

      <View style={styles.summaryRow}>
        {hasFilters ? (
          <>
            <Text style={styles.summaryText} numberOfLines={1}>{filterSummaryLabel(filters)}</Text>
            <Pressable onPress={() => {
              onFilterChange("city", "");
              onFilterChange("type", "all");
              onFilterChange("gender", "all");
              onFilterChange("maxPrice", 20000);
            }}>
              <Text style={styles.clearText}>Clear all</Text>
            </Pressable>
          </>
        ) : (
          <Text style={styles.summaryTextMuted}>Tap to filter by city, type, or budget</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  filterBtnActive: {
    borderColor: Colors.primary,
    backgroundColor: "#FFF0F2",
  },
  filterBtnPressed: {
    opacity: 0.75,
  },
  filterBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.textSecondary,
  },
  filterBtnTextActive: {
    color: Colors.primary,
  },
  badge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  summaryRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  summaryText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: Colors.text,
  },
  summaryTextMuted: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
  },
  clearText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.primary,
  },
});
