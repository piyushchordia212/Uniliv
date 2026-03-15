import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Dimensions,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Colors from "@/constants/colors";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 32;

interface PropertyCardProps {
  property: {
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
  };
  horizontal?: boolean;
  onPress?: () => void;
}

const AMENITY_ICONS: Record<string, string> = {
  WiFi: "wifi",
  AC: "wind",
  Food: "coffee",
  Laundry: "loader",
  CCTV: "camera",
  Gym: "activity",
  Parking: "truck",
};

export function PropertyCard({ property, horizontal, onPress }: PropertyCardProps) {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push({ pathname: "/property/[id]", params: { id: property.id } });
    }
  };

  const cardStyle = horizontal
    ? [styles.card, styles.cardHorizontal]
    : styles.card;

  return (
    <Pressable style={({ pressed }) => [cardStyle, pressed && styles.cardPressed]} onPress={handlePress}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: property.images[0] }} style={styles.image} resizeMode="cover" />
        {property.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={12} color="#FFFFFF" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
        {property.matchScore && (
          <View style={styles.matchBadge}>
            <Text style={styles.matchText}>{property.matchScore}% match</Text>
          </View>
        )}
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{property.type.toUpperCase()}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>{property.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={12} color={Colors.gold} />
            <Text style={styles.rating}>{property.rating}</Text>
            <Text style={styles.reviewCount}>({property.reviewCount})</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Feather name="map-pin" size={12} color={Colors.textSecondary} />
          <Text style={styles.location} numberOfLines={1}>{property.locality}, {property.city}</Text>
        </View>

        {property.distanceFromCollege && (
          <View style={styles.distanceRow}>
            <Feather name="navigation" size={11} color={Colors.accent} />
            <Text style={styles.distance} numberOfLines={1}>{property.distanceFromCollege}</Text>
          </View>
        )}

        <View style={styles.amenitiesRow}>
          {property.amenities.slice(0, 4).map((amenity) => (
            <View key={amenity} style={styles.amenityTag}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
          {property.amenities.length > 4 && (
            <View style={styles.amenityTag}>
              <Text style={styles.amenityText}>+{property.amenities.length - 4}</Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{property.price.toLocaleString("en-IN")}</Text>
            <Text style={styles.priceUnit}>/mo</Text>
            {property.originalPrice && (
              <Text style={styles.originalPrice}>₹{property.originalPrice.toLocaleString("en-IN")}</Text>
            )}
          </View>
          <View style={styles.availabilityContainer}>
            <View style={[styles.availabilityDot, { backgroundColor: property.availableRooms > 0 ? Colors.success : Colors.error }]} />
            <Text style={[styles.availability, { color: property.availableRooms > 0 ? Colors.success : Colors.error }]}>
              {property.availableRooms > 0 ? `${property.availableRooms} rooms left` : "Full"}
            </Text>
          </View>
        </View>

        <View style={styles.genderRow}>
          <Feather name="users" size={11} color={Colors.textSecondary} />
          <Text style={styles.gender}>{property.gender === "co-ed" ? "Co-ed" : property.gender.charAt(0).toUpperCase() + property.gender.slice(1)} only</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    overflow: "hidden",
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  cardHorizontal: {
    width: CARD_WIDTH * 0.8,
    marginRight: 12,
    marginLeft: 0,
    marginHorizontal: 0,
  },
  cardPressed: {
    opacity: 0.96,
    transform: [{ scale: 0.99 }],
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 200,
  },
  verifiedBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  matchBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  matchText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  typeBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.5,
  },
  content: {
    padding: 14,
    gap: 6,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  rating: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  reviewCount: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  location: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    flex: 1,
  },
  distanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  distance: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    color: Colors.accent,
    flex: 1,
  },
  amenitiesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 2,
  },
  amenityTag: {
    backgroundColor: Colors.backgroundSecondary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  amenityText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  price: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  priceUnit: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  originalPrice: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
    textDecorationLine: "line-through",
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  availabilityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  availability: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  genderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  gender: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
});
