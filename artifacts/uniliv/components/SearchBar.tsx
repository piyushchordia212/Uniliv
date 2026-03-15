import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { router } from "expo-router";

interface SearchBarProps {
  city?: string;
  locality?: string;
}

export function SearchBar({ city, locality }: SearchBarProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={() => router.push("/search")}
    >
      <View style={styles.iconContainer}>
        <Feather name="search" size={18} color={Colors.primary} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.mainText}>{city || locality ? `${locality || ""} ${city || ""}`.trim() : "Search city, locality..."}</Text>
        <Text style={styles.subText}>Any type · Any gender · Any budget</Text>
      </View>
      <View style={styles.filterIcon}>
        <Feather name="sliders" size={16} color={Colors.textSecondary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.background,
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    gap: 12,
  },
  pressed: {
    opacity: 0.95,
    transform: [{ scale: 0.99 }],
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFF0F2",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  mainText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  subText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
  },
  filterIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
});
