import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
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
        <Text style={styles.mainText}>
          {city || locality ? `${locality || ""} ${city || ""}`.trim() : "Search in natural language..."}
        </Text>
        <Text style={styles.subText}>e.g. "PG near IIT Delhi under ₹10K"</Text>
      </View>
      <View style={styles.aiBadge}>
        <Ionicons name="sparkles" size={12} color={Colors.primary} />
        <Text style={styles.aiText}>AI</Text>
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
    borderWidth: 1.5,
    borderColor: Colors.primary + "20",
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
    fontFamily: "Inter_500Medium",
    color: Colors.textSecondary,
  },
  subText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF0F2",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary + "30",
  },
  aiText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    color: Colors.primary,
  },
});
