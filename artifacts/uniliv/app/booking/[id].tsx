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
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";

interface Booking {
  id: string;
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
  agreementUrl?: string;
  createdAt: string;
}

const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string; icon: string }> = {
  pending: { color: Colors.warning, bg: Colors.warningLight, label: "Pending Confirmation", icon: "clock" },
  confirmed: { color: Colors.info, bg: Colors.infoLight, label: "Confirmed", icon: "check-circle" },
  active: { color: Colors.success, bg: Colors.successLight, label: "Active Stay", icon: "home" },
  completed: { color: Colors.textSecondary, bg: Colors.backgroundSecondary, label: "Completed", icon: "check-square" },
  cancelled: { color: Colors.error, bg: Colors.errorLight, label: "Cancelled", icon: "x-circle" },
};

const BOOKING_STEPS = [
  { key: "booking", label: "Booking placed", done: true },
  { key: "kyc", label: "KYC verification", done: false },
  { key: "agreement", label: "Digital agreement", done: false },
  { key: "payment", label: "Security deposit", done: false },
  { key: "checkin", label: "Check-in", done: false },
];

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: booking, isLoading } = useQuery<Booking>({
    queryKey: ["booking", id],
    queryFn: () => apiFetch<Booking>(`/bookings/${id}`),
    enabled: !!id,
  });

  const statusConfig = booking ? STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending : STATUS_CONFIG.pending;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  if (isLoading || !booking) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: topPadding }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={Colors.text} />
        </Pressable>
        {[1, 2, 3].map(i => <View key={i} style={styles.skeleton} />)}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 8 }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Booking details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPadding + 32 }}
      >
        {/* Status banner */}
        <Animated.View entering={FadeInDown.delay(0)} style={[styles.statusBanner, { backgroundColor: statusConfig.bg }]}>
          <Feather name={statusConfig.icon as any} size={20} color={statusConfig.color} />
          <Text style={[styles.statusLabel, { color: statusConfig.color }]}>{statusConfig.label}</Text>
        </Animated.View>

        {/* Property card */}
        <Animated.View entering={FadeInDown.delay(60)} style={styles.propertyCard}>
          {booking.propertyImage ? (
            <Image source={{ uri: booking.propertyImage }} style={styles.propertyImage} />
          ) : (
            <View style={[styles.propertyImage, styles.propertyImagePlaceholder]}>
              <Feather name="home" size={32} color={Colors.textTertiary} />
            </View>
          )}
          <View style={styles.propertyInfo}>
            <Text style={styles.propertyName}>{booking.propertyName}</Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={12} color={Colors.textSecondary} />
              <Text style={styles.locationText}>{booking.propertyAddress}</Text>
            </View>
            <Pressable
              style={styles.viewPropertyBtn}
              onPress={() => router.push({ pathname: "/property/[id]", params: { id: booking.propertyId } })}
            >
              <Text style={styles.viewPropertyBtnText}>View property</Text>
              <Feather name="arrow-right" size={13} color={Colors.primary} />
            </Pressable>
          </View>
        </Animated.View>

        {/* Booking info */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.section}>
          <Text style={styles.sectionTitle}>Booking details</Text>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Room type</Text>
              <Text style={styles.detailValue}>{booking.roomType}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Move-in date</Text>
              <Text style={styles.detailValue}>{formatDate(booking.moveInDate)}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Monthly rent</Text>
              <Text style={[styles.detailValue, { color: Colors.primary }]}>₹{booking.monthlyRent.toLocaleString("en-IN")}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Security deposit</Text>
              <Text style={styles.detailValue}>₹{booking.securityDeposit.toLocaleString("en-IN")}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Booking ID</Text>
              <Text style={[styles.detailValue, { fontSize: 11 }]}>{booking.id}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Booked on</Text>
              <Text style={styles.detailValue}>{formatDate(booking.createdAt)}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Progress tracker */}
        <Animated.View entering={FadeInDown.delay(140)} style={styles.section}>
          <Text style={styles.sectionTitle}>Onboarding progress</Text>
          {BOOKING_STEPS.map((step, i) => {
            const isDone = i === 0 || (booking.status === "active" && i <= 4) || (booking.kycStatus === "verified" && i <= 1);
            return (
              <View key={step.key} style={styles.progressStep}>
                <View style={[styles.stepIcon, isDone && styles.stepIconDone]}>
                  {isDone ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : (
                    <Text style={styles.stepNumber}>{i + 1}</Text>
                  )}
                </View>
                {i < BOOKING_STEPS.length - 1 && (
                  <View style={[styles.stepLine, isDone && styles.stepLineDone]} />
                )}
                <View style={styles.stepInfo}>
                  <Text style={[styles.stepLabel, isDone && styles.stepLabelDone]}>{step.label}</Text>
                </View>
              </View>
            );
          })}
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeInDown.delay(180)} style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <View style={styles.actionsGrid}>
            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { backgroundColor: "#FFF0F2" }]}>
                <Feather name="upload" size={18} color={Colors.primary} />
              </View>
              <Text style={styles.actionLabel}>Upload KYC</Text>
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { backgroundColor: Colors.infoLight }]}>
                <Feather name="file-text" size={18} color={Colors.info} />
              </View>
              <Text style={styles.actionLabel}>View agreement</Text>
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { backgroundColor: Colors.successLight }]}>
                <Feather name="credit-card" size={18} color={Colors.success} />
              </View>
              <Text style={styles.actionLabel}>Make payment</Text>
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { backgroundColor: Colors.warningLight }]}>
                <Feather name="message-circle" size={18} color={Colors.warning} />
              </View>
              <Text style={styles.actionLabel}>Contact owner</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundSecondary },
  loadingContainer: { flex: 1, backgroundColor: Colors.background, padding: 16, gap: 16 },
  skeleton: { height: 160, backgroundColor: Colors.backgroundTertiary, borderRadius: 12 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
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
  headerTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold", color: Colors.text },

  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 14,
  },
  statusLabel: { fontSize: 15, fontFamily: "Inter_600SemiBold" },

  propertyCard: {
    backgroundColor: Colors.background,
    margin: 16,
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
  propertyImage: { width: "100%", height: 160 },
  propertyImagePlaceholder: { backgroundColor: Colors.backgroundSecondary, alignItems: "center", justifyContent: "center" },
  propertyInfo: { padding: 16, gap: 8 },
  propertyName: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  locationRow: { flexDirection: "row", alignItems: "flex-start", gap: 6 },
  locationText: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, flex: 1 },
  viewPropertyBtn: { flexDirection: "row", alignItems: "center", gap: 6 },
  viewPropertyBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.primary },

  section: { backgroundColor: Colors.background, padding: 20, marginBottom: 8, gap: 16 },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },

  detailsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 0 },
  detailItem: { width: "50%", paddingVertical: 8, paddingRight: 8 },
  detailLabel: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginBottom: 3 },
  detailValue: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },

  progressStep: { flexDirection: "row", alignItems: "flex-start", gap: 14, position: "relative" },
  stepIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.backgroundTertiary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.border,
    zIndex: 1,
  },
  stepIconDone: { backgroundColor: Colors.success, borderColor: Colors.success },
  stepNumber: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary },
  stepLine: {
    position: "absolute",
    left: 13,
    top: 28,
    width: 2,
    height: 32,
    backgroundColor: Colors.border,
  },
  stepLineDone: { backgroundColor: Colors.success },
  stepInfo: { paddingTop: 4, paddingBottom: 24 },
  stepLabel: { fontSize: 14, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  stepLabelDone: { color: Colors.text, fontFamily: "Inter_600SemiBold" },

  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  actionBtn: { width: "47%", alignItems: "center", gap: 8, padding: 16, backgroundColor: Colors.backgroundSecondary, borderRadius: 14 },
  actionIcon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.text, textAlign: "center" },
});
