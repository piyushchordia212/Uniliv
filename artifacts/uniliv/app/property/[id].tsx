import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Dimensions,
  Platform,
  Modal,
} from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import WebView from "react-native-webview";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";

const { width, height } = Dimensions.get("window");

interface RoomType {
  id: string;
  type: string;
  price: number;
  available: number;
  amenities: string[];
  size?: string;
}

interface PropertyDetail {
  id: string;
  name: string;
  type: string;
  city: string;
  locality: string;
  address: string;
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
  description?: string;
  rules?: string[];
  curfewTime?: string;
  roomTypes?: RoomType[];
  nearbyColleges?: string[];
  safetyFeatures?: string[];
  ownerName?: string;
  ownerPhone?: string;
  has360View?: boolean;
  panoramaUrl?: string;
}

const PROPERTIES_WITH_360: Record<string, string> = {
  prop_001: "https://pannellum.org/images/alma.jpg",
  prop_003: "https://pannellum.org/images/alma.jpg",
};

const AMENITY_ICONS: Record<string, string> = {
  WiFi: "wifi",
  AC: "wind",
  Food: "coffee",
  Laundry: "loader",
  CCTV: "camera",
  Gym: "activity",
  Parking: "truck",
  "Power Backup": "zap",
  Security: "shield",
  Geyser: "droplet",
  "Study Room": "book-open",
  Rooftop: "sunset",
  Cafeteria: "coffee",
  "Game Room": "play",
  "Washing Machine": "loader",
};

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [moveInDate, setMoveInDate] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [show360, setShow360] = useState(false);

  const { data: property, isLoading } = useQuery<PropertyDetail>({
    queryKey: ["property", id],
    queryFn: () => apiFetch<PropertyDetail>(`/properties/${id}`),
    enabled: !!id,
  });

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const handleBookNow = async () => {
    if (!property || !selectedRoom) return;
    setIsBooking(true);
    try {
      await apiFetch("/bookings", {
        method: "POST",
        body: JSON.stringify({
          userId: DEMO_USER_ID,
          propertyId: property.id,
          roomTypeId: selectedRoom.id,
          moveInDate: moveInDate || new Date().toISOString().split("T")[0],
        }),
      });
      setBookingSuccess(true);
      setShowBookingModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBooking(false);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: topPadding }]}>
        <Pressable style={[styles.backBtn, { top: topPadding + 12 }]} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={Colors.text} />
        </Pressable>
        {[1, 2, 3].map(i => <View key={i} style={styles.skeleton} />)}
      </View>
    );
  }

  if (!property) {
    return (
      <View style={styles.errorContainer}>
        <Feather name="alert-circle" size={48} color={Colors.textTertiary} />
        <Text style={styles.errorText}>Property not found</Text>
        <Pressable style={styles.backBtnLarge} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const roomToBook = selectedRoom || property.roomTypes?.[0];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPadding + 100 }}>
        {/* Image Gallery */}
        <View style={styles.imageGallery}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setCurrentImageIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {property.images.map((img, i) => (
              <Image key={i} source={{ uri: img }} style={styles.galleryImage} resizeMode="cover" />
            ))}
          </ScrollView>

          {/* Back button */}
          <Pressable
            style={[styles.backBtn, { top: topPadding + 8 }]}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={20} color={Colors.text} />
          </Pressable>

          {/* Pagination dots */}
          <View style={styles.pagination}>
            {property.images.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === currentImageIndex && styles.dotActive]}
              />
            ))}
          </View>

          {/* Badges */}
          <View style={styles.imageBadges}>
            {property.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={13} color="#FFFFFF" />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
            <View style={styles.imageBadge}>
              <Feather name="image" size={11} color="#FFFFFF" />
              <Text style={styles.imageBadgeText}>{currentImageIndex + 1}/{property.images.length}</Text>
            </View>
          </View>

          {/* 360° View button — available for select properties */}
          {PROPERTIES_WITH_360[property.id] && (
            <Pressable
              style={styles.view360Btn}
              onPress={() => setShow360(true)}
            >
              <Ionicons name="globe-outline" size={14} color="#FFFFFF" />
              <Text style={styles.view360Text}>360° View</Text>
            </Pressable>
          )}
        </View>

        {/* Property Info */}
        <View style={styles.content}>
          <Animated.View entering={FadeInDown.delay(100)} style={styles.infoCard}>
            <View style={styles.nameRow}>
              <View style={styles.typePill}>
                <Text style={styles.typePillText}>{property.type.toUpperCase()}</Text>
              </View>
              <View style={styles.ratingPill}>
                <Ionicons name="star" size={12} color={Colors.gold} />
                <Text style={styles.ratingText}>{property.rating} ({property.reviewCount})</Text>
              </View>
            </View>

            <Text style={styles.propertyName}>{property.name}</Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={14} color={Colors.textSecondary} />
              <Text style={styles.locationText}>{property.address}</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Feather name="users" size={14} color={Colors.primary} />
                <Text style={styles.statText}>{property.gender === "co-ed" ? "Co-ed" : property.gender === "male" ? "Boys" : "Girls"}</Text>
              </View>
              {property.distanceFromCollege && (
                <View style={styles.stat}>
                  <Feather name="navigation" size={14} color={Colors.accent} />
                  <Text style={styles.statText}>{property.distanceFromCollege}</Text>
                </View>
              )}
              <View style={styles.stat}>
                <Feather name="home" size={14} color={Colors.success} />
                <Text style={styles.statText}>{property.availableRooms} rooms left</Text>
              </View>
            </View>
          </Animated.View>

          {/* Description */}
          {property.description && (
            <Animated.View entering={FadeInDown.delay(150)} style={styles.section}>
              <Text style={styles.sectionTitle}>About this place</Text>
              <Text style={styles.description}>{property.description}</Text>
            </Animated.View>
          )}

          {/* Room Types */}
          {property.roomTypes && property.roomTypes.length > 0 && (
            <Animated.View entering={FadeInDown.delay(200)} style={styles.section}>
              <Text style={styles.sectionTitle}>Room types & pricing</Text>
              {property.roomTypes.map((room) => (
                <Pressable
                  key={room.id}
                  style={[styles.roomCard, selectedRoom?.id === room.id && styles.roomCardSelected]}
                  onPress={() => setSelectedRoom(room)}
                >
                  <View style={styles.roomHeader}>
                    <View style={styles.roomInfo}>
                      <Text style={styles.roomType}>{room.type}</Text>
                      {room.size && <Text style={styles.roomSize}>{room.size}</Text>}
                    </View>
                    <View style={styles.roomPriceContainer}>
                      <Text style={styles.roomPrice}>₹{room.price.toLocaleString("en-IN")}</Text>
                      <Text style={styles.roomPriceUnit}>/mo</Text>
                    </View>
                  </View>
                  <View style={styles.roomAmenities}>
                    {room.amenities?.map(a => (
                      <View key={a} style={styles.roomAmenityTag}>
                        <Text style={styles.roomAmenityText}>{a}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={styles.roomFooter}>
                    <View style={[styles.availBadge, { backgroundColor: room.available > 0 ? Colors.successLight : Colors.errorLight }]}>
                      <Text style={[styles.availText, { color: room.available > 0 ? Colors.success : Colors.error }]}>
                        {room.available > 0 ? `${room.available} available` : "Full"}
                      </Text>
                    </View>
                    {selectedRoom?.id === room.id && (
                      <View style={styles.selectedIndicator}>
                        <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                        <Text style={styles.selectedText}>Selected</Text>
                      </View>
                    )}
                  </View>
                </Pressable>
              ))}
            </Animated.View>
          )}

          {/* Amenities */}
          <Animated.View entering={FadeInDown.delay(250)} style={styles.section}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesGrid}>
              {property.amenities.map((amenity) => (
                <View key={amenity} style={styles.amenityItem}>
                  <Feather
                    name={(AMENITY_ICONS[amenity] || "check") as any}
                    size={18}
                    color={Colors.primary}
                  />
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Safety features */}
          {property.safetyFeatures && property.safetyFeatures.length > 0 && (
            <Animated.View entering={FadeInDown.delay(280)} style={styles.section}>
              <Text style={styles.sectionTitle}>Safety & security</Text>
              <View style={styles.amenitiesGrid}>
                {property.safetyFeatures.map((feat) => (
                  <View key={feat} style={styles.amenityItem}>
                    <Feather name="shield" size={18} color={Colors.accent} />
                    <Text style={styles.amenityText}>{feat}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>
          )}

          {/* Rules */}
          {property.rules && property.rules.length > 0 && (
            <Animated.View entering={FadeInDown.delay(300)} style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>House rules</Text>
                {property.curfewTime && (
                  <View style={styles.curfewBadge}>
                    <Feather name="clock" size={11} color={Colors.warning} />
                    <Text style={styles.curfewText}>Curfew: {property.curfewTime}</Text>
                  </View>
                )}
              </View>
              {property.rules.map((rule, i) => (
                <View key={i} style={styles.ruleItem}>
                  <View style={styles.ruleDot} />
                  <Text style={styles.ruleText}>{rule}</Text>
                </View>
              ))}
            </Animated.View>
          )}

          {/* Nearby Colleges */}
          {property.nearbyColleges && property.nearbyColleges.length > 0 && (
            <Animated.View entering={FadeInDown.delay(320)} style={styles.section}>
              <Text style={styles.sectionTitle}>Nearby colleges</Text>
              {property.nearbyColleges.map((college, i) => (
                <View key={i} style={styles.collegeItem}>
                  <Feather name="book" size={14} color={Colors.info} />
                  <Text style={styles.collegeText}>{college}</Text>
                </View>
              ))}
            </Animated.View>
          )}

          {/* Owner */}
          {property.ownerName && (
            <Animated.View entering={FadeInDown.delay(340)} style={styles.section}>
              <Text style={styles.sectionTitle}>Contact owner</Text>
              <View style={styles.ownerCard}>
                <View style={styles.ownerAvatar}>
                  <Text style={styles.ownerAvatarText}>{property.ownerName.charAt(0)}</Text>
                </View>
                <View style={styles.ownerInfo}>
                  <Text style={styles.ownerName}>{property.ownerName}</Text>
                  <Text style={styles.ownerRole}>Property Owner</Text>
                </View>
                <View style={styles.ownerActions}>
                  <Pressable style={styles.ownerActionBtn}>
                    <Feather name="phone" size={18} color={Colors.primary} />
                  </Pressable>
                  <Pressable style={styles.ownerActionBtn}>
                    <Feather name="message-circle" size={18} color={Colors.primary} />
                  </Pressable>
                </View>
              </View>
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* Book now footer */}
      <View style={[styles.footer, { paddingBottom: bottomPadding + 16 }]}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerPriceAmount}>₹{(roomToBook?.price || property.price).toLocaleString("en-IN")}</Text>
          <Text style={styles.footerPriceUnit}>/month</Text>
        </View>
        {bookingSuccess ? (
          <View style={styles.successBtn}>
            <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
            <Text style={styles.bookBtnText}>Booking requested!</Text>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [styles.bookBtn, pressed && styles.bookBtnPressed]}
            onPress={() => {
              if (!selectedRoom && property.roomTypes?.length) {
                setSelectedRoom(property.roomTypes[0]);
              }
              setShowBookingModal(true);
            }}
          >
            <Text style={styles.bookBtnText}>Book now</Text>
          </Pressable>
        )}
      </View>

      {/* Booking Modal */}
      <Modal visible={showBookingModal} animationType="slide" transparent presentationStyle="formSheet">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { paddingBottom: bottomPadding + 20 }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Confirm booking</Text>

            <View style={styles.bookingDetails}>
              <View style={styles.bookingDetailRow}>
                <Text style={styles.bookingDetailLabel}>Property</Text>
                <Text style={styles.bookingDetailValue} numberOfLines={1}>{property.name}</Text>
              </View>
              <View style={styles.bookingDetailRow}>
                <Text style={styles.bookingDetailLabel}>Room type</Text>
                <Text style={styles.bookingDetailValue}>{roomToBook?.type || "Single Room"}</Text>
              </View>
              <View style={styles.bookingDetailRow}>
                <Text style={styles.bookingDetailLabel}>Monthly rent</Text>
                <Text style={[styles.bookingDetailValue, { color: Colors.primary, fontFamily: "Inter_700Bold" }]}>
                  ₹{(roomToBook?.price || property.price).toLocaleString("en-IN")}
                </Text>
              </View>
              <View style={styles.bookingDetailRow}>
                <Text style={styles.bookingDetailLabel}>Security deposit</Text>
                <Text style={styles.bookingDetailValue}>₹{((roomToBook?.price || property.price) * 2).toLocaleString("en-IN")}</Text>
              </View>
            </View>

            <View style={styles.kycNotice}>
              <Feather name="info" size={14} color={Colors.info} />
              <Text style={styles.kycNoticeText}>KYC (Aadhaar + College ID) required after booking</Text>
            </View>

            <Pressable
              style={({ pressed }) => [styles.confirmBtn, pressed && { opacity: 0.9 }, isBooking && { opacity: 0.7 }]}
              onPress={handleBookNow}
              disabled={isBooking}
            >
              <Text style={styles.confirmBtnText}>{isBooking ? "Processing..." : "Confirm & proceed"}</Text>
            </Pressable>

            <Pressable style={styles.cancelBtn} onPress={() => setShowBookingModal(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* 360° View Modal */}
      <Modal visible={show360} animationType="slide" presentationStyle="fullScreen">
        <View style={styles.view360Container}>
          <View style={[styles.view360Header, { paddingTop: topPadding + 8 }]}>
            <Pressable style={styles.view360CloseBtn} onPress={() => setShow360(false)}>
              <Feather name="x" size={22} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.view360Title}>360° Virtual Tour</Text>
            <View style={styles.view360SubRow}>
              <Ionicons name="globe-outline" size={14} color="rgba(255,255,255,0.7)" />
              <Text style={styles.view360Subtitle}>{property.name}</Text>
            </View>
          </View>
          <WebView
            style={styles.view360Web}
            source={{
              html: `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"/>
  <script src="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"></script>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    html, body { width:100%; height:100%; background:#000; overflow:hidden; }
    #panorama { width:100vw; height:100vh; }
  </style>
</head>
<body>
  <div id="panorama"></div>
  <script>
    pannellum.viewer('panorama', {
      type: 'equirectangular',
      panorama: '${PROPERTIES_WITH_360[property.id] || "https://pannellum.org/images/alma.jpg"}',
      autoLoad: true,
      autoRotate: -2,
      compass: false,
      showControls: true,
      showFullscreenCtrl: false,
      showZoomCtrl: true,
      hfov: 110,
      minHfov: 50,
      maxHfov: 120,
      pitch: 0,
      yaw: 0,
    });
  </script>
</body>
</html>`,
            }}
            javaScriptEnabled
            domStorageEnabled
            originWhitelist={["*"]}
            allowsInlineMediaPlayback
          />
          <View style={[styles.view360Footer, { paddingBottom: bottomPadding + 16 }]}>
            <Text style={styles.view360FooterText}>Drag to explore · Pinch to zoom</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundSecondary },
  loadingContainer: { flex: 1, backgroundColor: Colors.background, padding: 16, gap: 16 },
  skeleton: { height: 200, backgroundColor: Colors.backgroundTertiary, borderRadius: 12 },
  errorContainer: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, padding: 32 },
  errorText: { fontSize: 16, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  backBtnLarge: { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backBtnText: { color: "#fff", fontFamily: "Inter_600SemiBold" },

  imageGallery: { position: "relative" },
  galleryImage: { width, height: 300 },
  backBtn: {
    position: "absolute",
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  pagination: {
    position: "absolute",
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.5)" },
  dotActive: { backgroundColor: "#FFFFFF", width: 20 },
  imageBadges: {
    position: "absolute",
    top: 12,
    right: 16,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  verifiedText: { color: "#fff", fontSize: 10, fontFamily: "Inter_600SemiBold" },
  imageBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  imageBadgeText: { color: "#fff", fontSize: 10, fontFamily: "Inter_500Medium" },

  content: { gap: 8 },
  infoCard: { backgroundColor: Colors.background, padding: 20, gap: 10 },
  nameRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  typePill: { backgroundColor: Colors.backgroundSecondary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  typePillText: { fontSize: 11, fontFamily: "Inter_700Bold", color: Colors.textSecondary, letterSpacing: 0.5 },
  ratingPill: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: Colors.warningLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  ratingText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.warning },
  propertyName: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  locationRow: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  locationText: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, flex: 1 },
  statsRow: { flexDirection: "row", gap: 16, flexWrap: "wrap", marginTop: 4 },
  stat: { flexDirection: "row", alignItems: "center", gap: 6 },
  statText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.textSecondary },

  section: { backgroundColor: Colors.background, padding: 20, gap: 12 },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  sectionTitleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  description: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 22 },

  roomCard: { borderWidth: 1.5, borderColor: Colors.border, borderRadius: 14, padding: 16, gap: 10 },
  roomCardSelected: { borderColor: Colors.primary, backgroundColor: "#FFF8F9" },
  roomHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  roomInfo: { flex: 1 },
  roomType: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  roomSize: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  roomPriceContainer: { flexDirection: "row", alignItems: "baseline", gap: 2 },
  roomPrice: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  roomPriceUnit: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  roomAmenities: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  roomAmenityTag: { backgroundColor: Colors.backgroundSecondary, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  roomAmenityText: { fontSize: 11, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  roomFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  availBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  availText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  selectedIndicator: { flexDirection: "row", alignItems: "center", gap: 4 },
  selectedText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.primary },

  amenitiesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 0 },
  amenityItem: { width: "50%", flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8 },
  amenityText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.text, flex: 1 },

  curfewBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: Colors.warningLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  curfewText: { fontSize: 11, fontFamily: "Inter_500Medium", color: Colors.warning },
  ruleItem: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  ruleDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary, marginTop: 7 },
  ruleText: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, flex: 1, lineHeight: 22 },

  collegeItem: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6 },
  collegeText: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },

  ownerCard: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: Colors.backgroundSecondary, padding: 16, borderRadius: 14 },
  ownerAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  ownerAvatarText: { color: "#FFFFFF", fontSize: 20, fontFamily: "Inter_700Bold" },
  ownerInfo: { flex: 1 },
  ownerName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  ownerRole: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  ownerActions: { flexDirection: "row", gap: 8 },
  ownerActionBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.background, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: Colors.border },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  footerPrice: { flexDirection: "row", alignItems: "baseline", gap: 2 },
  footerPriceAmount: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  footerPriceUnit: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  bookBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14 },
  bookBtnPressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  bookBtnText: { color: "#FFFFFF", fontSize: 15, fontFamily: "Inter_700Bold" },
  successBtn: { backgroundColor: Colors.success, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 14, flexDirection: "row", alignItems: "center", gap: 8 },

  modalOverlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.4)" },
  modalContent: { backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 16 },
  modalHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.border, alignSelf: "center", marginBottom: 8 },
  modalTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.text },
  bookingDetails: { gap: 12 },
  bookingDetailRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  bookingDetailLabel: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  bookingDetailValue: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text, maxWidth: 180, textAlign: "right" },
  kycNotice: { flexDirection: "row", gap: 8, alignItems: "flex-start", backgroundColor: Colors.infoLight, padding: 12, borderRadius: 10 },
  kycNoticeText: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.info, flex: 1, lineHeight: 20 },
  confirmBtn: { backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: "center" },
  confirmBtnText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_700Bold" },
  cancelBtn: { alignItems: "center", paddingVertical: 12 },
  cancelBtnText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textSecondary },

  view360Btn: {
    position: "absolute",
    bottom: 48,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  view360Text: { color: "#FFFFFF", fontSize: 12, fontFamily: "Inter_600SemiBold" },
  view360Container: { flex: 1, backgroundColor: "#000" },
  view360Header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "rgba(0,0,0,0.85)",
    flexDirection: "column",
    gap: 2,
  },
  view360CloseBtn: {
    alignSelf: "flex-end",
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  view360Title: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#FFFFFF" },
  view360SubRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  view360Subtitle: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
  view360Web: { flex: 1 },
  view360Footer: {
    backgroundColor: "rgba(0,0,0,0.85)",
    alignItems: "center",
    paddingTop: 10,
  },
  view360FooterText: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.6)" },
});
