import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Platform,
  RefreshControl,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import Animated, { FadeInDown } from "react-native-reanimated";
import { router } from "expo-router";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";

interface Booking {
  id: string;
  userId: string;
  propertyId: string;
  propertyName: string;
  propertyAddress: string;
  propertyImage?: string;
  roomType: string;
  status: string;
  moveInDate: string;
  moveOutDate?: string;
  monthlyRent: number;
  securityDeposit: number;
  kycStatus: string;
  createdAt: string;
}

const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
  pending: { color: Colors.warning, bg: Colors.warningLight, label: "Pending" },
  confirmed: { color: Colors.info, bg: Colors.infoLight, label: "Confirmed" },
  active: { color: Colors.success, bg: Colors.successLight, label: "Active" },
  completed: { color: Colors.textSecondary, bg: Colors.backgroundSecondary, label: "Completed" },
  cancelled: { color: Colors.error, bg: Colors.errorLight, label: "Cancelled" },
};

const KYC_CONFIG: Record<string, { color: string; label: string; icon: string }> = {
  pending: { color: Colors.warning, label: "KYC Pending", icon: "clock" },
  submitted: { color: Colors.info, label: "KYC Submitted", icon: "upload" },
  verified: { color: Colors.success, label: "KYC Verified", icon: "check-circle" },
  rejected: { color: Colors.error, label: "KYC Rejected", icon: "x-circle" },
};

function BookingCard({ booking, index }: { booking: Booking; index: number }) {
  const status = STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending;
  const kycConfig = KYC_CONFIG[booking.kycStatus] || KYC_CONFIG.pending;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 80)}>
      <Pressable
        style={styles.bookingCard}
        onPress={() => router.push({ pathname: "/booking/[id]", params: { id: booking.id } })}
      >
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={styles.propertyImageContainer}>
            {booking.propertyImage ? (
              <Image source={{ uri: booking.propertyImage }} style={styles.propertyImage} />
            ) : (
              <View style={[styles.propertyImage, styles.propertyImagePlaceholder]}>
                <Feather name="home" size={24} color={Colors.textTertiary} />
              </View>
            )}
          </View>
          <View style={styles.headerInfo}>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
            </View>
            <Text style={styles.propertyName} numberOfLines={2}>{booking.propertyName}</Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={11} color={Colors.textSecondary} />
              <Text style={styles.locationText} numberOfLines={1}>{booking.propertyAddress}</Text>
            </View>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Details */}
        <View style={styles.detailsGrid}>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Room type</Text>
            <Text style={styles.detailValue}>{booking.roomType}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Monthly rent</Text>
            <Text style={[styles.detailValue, { color: Colors.primary }]}>₹{booking.monthlyRent.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Move-in date</Text>
            <Text style={styles.detailValue}>{formatDate(booking.moveInDate)}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Deposit</Text>
            <Text style={styles.detailValue}>₹{booking.securityDeposit.toLocaleString("en-IN")}</Text>
          </View>
        </View>

        {/* KYC Status */}
        <View style={[styles.kycRow, { borderTopColor: Colors.borderLight }]}>
          <Feather name={kycConfig.icon as any} size={13} color={kycConfig.color} />
          <Text style={[styles.kycText, { color: kycConfig.color }]}>{kycConfig.label}</Text>
          {booking.kycStatus === "pending" && (
            <Pressable style={styles.kycActionBtn}>
              <Text style={styles.kycActionText}>Upload docs</Text>
            </Pressable>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"active" | "past">("active");
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: bookings, isLoading, refetch } = useQuery<Booking[]>({
    queryKey: ["bookings", DEMO_USER_ID],
    queryFn: () => apiFetch<Booking[]>(`/bookings?userId=${DEMO_USER_ID}`),
  });

  const activeBookings = bookings?.filter(b => ["pending", "confirmed", "active"].includes(b.status)) ?? [];
  const pastBookings = bookings?.filter(b => ["completed", "cancelled"].includes(b.status)) ?? [];
  const displayedBookings = activeTab === "active" ? activeBookings : pastBookings;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <View style={styles.tabRow}>
          <Pressable
            style={[styles.tab, activeTab === "active" && styles.tabActive]}
            onPress={() => setActiveTab("active")}
          >
            <Text style={[styles.tabText, activeTab === "active" && styles.tabTextActive]}>
              Active ({activeBookings.length})
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === "past" && styles.tabActive]}
            onPress={() => setActiveTab("past")}
          >
            <Text style={[styles.tabText, activeTab === "past" && styles.tabTextActive]}>
              Past ({pastBookings.length})
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={Colors.primary} />}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Platform.OS === "web" ? bottomPadding + 84 : insets.bottom + 100 }
        ]}
      >
        {isLoading ? (
          [1, 2].map(i => <View key={i} style={styles.skeleton} />)
        ) : displayedBookings.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Feather name="bookmark" size={40} color={Colors.textTertiary} />
            </View>
            <Text style={styles.emptyTitle}>{activeTab === "active" ? "No active bookings" : "No past bookings"}</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === "active" ? "Find your perfect PG and book it today!" : "Your completed bookings will appear here"}
            </Text>
            {activeTab === "active" && (
              <Pressable style={styles.exploreBtn} onPress={() => router.push("/(tabs)")}>
                <Text style={styles.exploreBtnText}>Explore properties</Text>
              </Pressable>
            )}
          </View>
        ) : (
          displayedBookings.map((booking, i) => (
            <BookingCard key={booking.id} booking={booking} index={i} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundSecondary },
  header: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingBottom: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 16 },
  tabRow: { flexDirection: "row", gap: 0 },
  tab: { paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: { fontSize: 14, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  tabTextActive: { color: Colors.primary, fontFamily: "Inter_600SemiBold" },

  scrollContent: { padding: 16, gap: 12 },

  bookingCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  cardHeader: { flexDirection: "row", gap: 14, padding: 16 },
  propertyImageContainer: { width: 80, height: 80, borderRadius: 12, overflow: "hidden" },
  propertyImage: { width: 80, height: 80 },
  propertyImagePlaceholder: { backgroundColor: Colors.backgroundSecondary, alignItems: "center", justifyContent: "center" },
  headerInfo: { flex: 1, gap: 6 },
  statusBadge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  propertyName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text, lineHeight: 22 },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  locationText: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, flex: 1 },

  divider: { height: 1, backgroundColor: Colors.borderLight, marginHorizontal: 16 },

  detailsGrid: { flexDirection: "row", flexWrap: "wrap", padding: 16, gap: 0 },
  detail: { width: "50%", paddingVertical: 6, paddingRight: 8 },
  detailLabel: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginBottom: 2 },
  detailValue: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.text },

  kycRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  kycText: { fontSize: 12, fontFamily: "Inter_500Medium", flex: 1 },
  kycActionBtn: { backgroundColor: Colors.primary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  kycActionText: { color: "#FFFFFF", fontSize: 11, fontFamily: "Inter_600SemiBold" },

  skeleton: { height: 220, backgroundColor: Colors.backgroundTertiary, borderRadius: 16 },
  emptyContainer: { alignItems: "center", paddingVertical: 60, paddingHorizontal: 32, gap: 14 },
  emptyIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.backgroundSecondary, alignItems: "center", justifyContent: "center" },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold", color: Colors.text },
  emptySubtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center", lineHeight: 22 },
  exploreBtn: { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  exploreBtnText: { color: "#FFFFFF", fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
