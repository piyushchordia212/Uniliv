import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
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

const CITIES = ["All", "Delhi", "Bangalore", "Mumbai", "Pune", "Hyderabad", "Chennai"];

export function FilterBar({ filters, onFilterChange, onOpenFilters }: FilterBarProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Filter button */}
        <Pressable style={[styles.filterBtn, styles.filterBtnPrimary]} onPress={onOpenFilters}>
          <Feather name="sliders" size={14} color="#FFFFFF" />
          <Text style={styles.filterBtnPrimaryText}>Filters</Text>
        </Pressable>

        {/* Type filter */}
        {(["all", "pg", "hostel"] as const).map((type) => (
          <Pressable
            key={type}
            style={[styles.chip, filters.type === type && styles.chipActive]}
            onPress={() => onFilterChange("type", type)}
          >
            <Text style={[styles.chipText, filters.type === type && styles.chipTextActive]}>
              {type === "all" ? "All Types" : type.toUpperCase()}
            </Text>
          </Pressable>
        ))}

        {/* Gender filter */}
        {(["all", "male", "female", "co-ed"] as const).map((g) => (
          <Pressable
            key={g}
            style={[styles.chip, filters.gender === g && styles.chipActive]}
            onPress={() => onFilterChange("gender", g)}
          >
            <Text style={[styles.chipText, filters.gender === g && styles.chipTextActive]}>
              {g === "all" ? "Any Gender" : g === "co-ed" ? "Co-ed" : g.charAt(0).toUpperCase() + g.slice(1)}
            </Text>
          </Pressable>
        ))}

        {/* City filter */}
        {CITIES.slice(1).map((city) => (
          <Pressable
            key={city}
            style={[styles.chip, filters.city === city && styles.chipActive]}
            onPress={() => onFilterChange("city", filters.city === city ? "" : city)}
          >
            <Feather name="map-pin" size={11} color={filters.city === city ? Colors.primary : Colors.textSecondary} />
            <Text style={[styles.chipText, filters.city === city && styles.chipTextActive]}>{city}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  filterBtnPrimary: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  filterBtnPrimaryText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  chipActive: {
    borderColor: Colors.primary,
    backgroundColor: "#FFF0F2",
  },
  chipText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.primary,
    fontFamily: "Inter_600SemiBold",
  },
});
