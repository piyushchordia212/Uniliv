import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";

const ALL_CITIES = [
  {
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600",
    count: "240+ PGs",
    highlights: "IIT Delhi · JNU · Lady Shri Ram",
    avgPrice: "₹7,500 – ₹15,000/mo",
  },
  {
    name: "Bangalore",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600",
    count: "180+ PGs",
    highlights: "Koramangala · Whitefield · HSR Layout",
    avgPrice: "₹8,000 – ₹18,000/mo",
  },
  {
    name: "Mumbai",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600",
    count: "320+ PGs",
    highlights: "Andheri · Powai · Bandra",
    avgPrice: "₹10,000 – ₹20,000/mo",
  },
  {
    name: "Pune",
    image: "https://images.unsplash.com/photo-1541362240614-a0e9e06d4c23?w=600",
    count: "150+ PGs",
    highlights: "Kothrud · Viman Nagar · Wakad",
    avgPrice: "₹6,000 – ₹12,000/mo",
  },
  {
    name: "Hyderabad",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
    count: "120+ PGs",
    highlights: "Gachibowli · Hitech City · Madhapur",
    avgPrice: "₹7,000 – ₹14,000/mo",
  },
  {
    name: "Chennai",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600",
    count: "90+ PGs",
    highlights: "Anna Nagar · Velachery · T. Nagar",
    avgPrice: "₹6,500 – ₹13,000/mo",
  },
];

export default function CitiesScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPadding + 8 }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={Colors.text} />
        </Pressable>
        <View>
          <Text style={styles.headerTitle}>Cities</Text>
          <Text style={styles.headerSubtitle}>Browse by location</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPadding + 32 }]}
      >
        {ALL_CITIES.map((city, i) => (
          <Animated.View key={city.name} entering={FadeInDown.delay(i * 70)}>
            <Pressable
              style={styles.cityCard}
              onPress={() => router.push({ pathname: "/(tabs)", params: { city: city.name } })}
            >
              <Image source={{ uri: city.image }} style={styles.cityImage} resizeMode="cover" />
              <View style={styles.cityOverlay} />
              <View style={styles.cityContent}>
                <View style={styles.cityTop}>
                  <Text style={styles.cityName}>{city.name}</Text>
                  <View style={styles.cityCountBadge}>
                    <Text style={styles.cityCount}>{city.count}</Text>
                  </View>
                </View>
                <Text style={styles.cityHighlights}>{city.highlights}</Text>
                <View style={styles.cityBottom}>
                  <Feather name="tag" size={12} color="rgba(255,255,255,0.8)" />
                  <Text style={styles.cityPrice}>{city.avgPrice}</Text>
                  <View style={styles.browseBadge}>
                    <Text style={styles.browseText}>Browse</Text>
                    <Feather name="arrow-right" size={12} color="#FFFFFF" />
                  </View>
                </View>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundSecondary },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingBottom: 14,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  headerSubtitle: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 1 },

  scrollContent: { padding: 16, gap: 14 },

  cityCard: {
    height: 160,
    borderRadius: 18,
    overflow: "hidden",
    position: "relative",
  },
  cityImage: { width: "100%", height: "100%", position: "absolute" },
  cityOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.42)",
  },
  cityContent: {
    flex: 1,
    padding: 18,
    justifyContent: "space-between",
  },
  cityTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  cityName: { fontSize: 22, fontFamily: "Inter_700Bold", color: "#FFFFFF" },
  cityCountBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  cityCount: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
  cityHighlights: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)" },
  cityBottom: { flexDirection: "row", alignItems: "center", gap: 6 },
  cityPrice: { flex: 1, fontSize: 12, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.85)" },
  browseBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  browseText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
});
