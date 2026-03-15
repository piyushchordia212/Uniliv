import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Switch,
  Alert,
  Clipboard,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  college?: string;
  city?: string;
  kycVerified: boolean;
  referralCode: string;
  walletBalance: number;
  preferences?: {
    accommodationType?: string;
    genderPreference?: string;
    budgetMin?: number;
    budgetMax?: number;
  };
  createdAt: string;
}

function MenuSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.menuSection}>
      <Text style={styles.menuSectionTitle}>{title}</Text>
      <View style={styles.menuCard}>{children}</View>
    </View>
  );
}

function MenuItem({
  icon,
  label,
  value,
  color,
  onPress,
  showArrow = true,
  rightElement,
}: {
  icon: string;
  label: string;
  value?: string;
  color?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
      onPress={onPress}
    >
      <View style={[styles.menuItemIcon, { backgroundColor: color ? `${color}15` : Colors.backgroundSecondary }]}>
        <Feather name={icon as any} size={18} color={color || Colors.textSecondary} />
      </View>
      <Text style={styles.menuItemLabel}>{label}</Text>
      <View style={styles.menuItemRight}>
        {value && <Text style={styles.menuItemValue}>{value}</Text>}
        {rightElement}
        {showArrow && <Feather name="chevron-right" size={16} color={Colors.textTertiary} />}
      </View>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoPayEnabled, setAutoPayEnabled] = useState(false);
  const queryClient = useQueryClient();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["user", DEMO_USER_ID],
    queryFn: () => apiFetch<User>(`/users/${DEMO_USER_ID}`),
  });

  const handleCopyReferral = () => {
    if (user?.referralCode) {
      Clipboard.setString(user.referralCode);
      Alert.alert("Copied!", "Your referral code has been copied to clipboard.");
    }
  };

  const initials = user?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "AS";

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? bottomPadding + 84 : insets.bottom + 100 }}
      >
        {/* Profile card */}
        <Animated.View entering={FadeInDown.delay(0)} style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            {user?.kycVerified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
              </View>
            )}
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || "Arjun Sharma"}</Text>
            <Text style={styles.profileEmail}>{user?.email || "arjun@iit.ac.in"}</Text>
            {user?.college && (
              <View style={styles.collegeRow}>
                <Feather name="book" size={12} color={Colors.textTertiary} />
                <Text style={styles.profileCollege}>{user.college}</Text>
              </View>
            )}
          </View>
          {!user?.kycVerified && (
            <Pressable style={styles.kycBtn}>
              <Text style={styles.kycBtnText}>Verify KYC</Text>
            </Pressable>
          )}
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInDown.delay(60)} style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: "#FFF0F2" }]}>
              <Feather name="home" size={18} color={Colors.primary} />
            </View>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Active booking</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: Colors.successLight }]}>
              <Feather name="pocket" size={18} color={Colors.success} />
            </View>
            <Text style={styles.statValue}>₹{user?.walletBalance?.toLocaleString("en-IN") || "750"}</Text>
            <Text style={styles.statLabel}>Wallet balance</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: Colors.warningLight }]}>
              <Feather name="gift" size={18} color={Colors.gold} />
            </View>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Referrals</Text>
          </View>
        </Animated.View>

        {/* Referral card */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.referralCard}>
          <View style={styles.referralHeader}>
            <Feather name="gift" size={16} color={Colors.primary} />
            <Text style={styles.referralTitle}>Your referral code</Text>
          </View>
          <Pressable style={styles.referralCodeBox} onPress={handleCopyReferral}>
            <Text style={styles.referralCode}>{user?.referralCode || "ARJUN2024"}</Text>
            <View style={styles.copyBtn}>
              <Feather name="copy" size={14} color={Colors.primary} />
              <Text style={styles.copyBtnText}>Copy</Text>
            </View>
          </Pressable>
          <Text style={styles.referralDesc}>Share with friends and earn ₹500 each!</Text>
        </Animated.View>

        {/* Account settings */}
        <Animated.View entering={FadeInDown.delay(140)}>
          <MenuSection title="Account">
            <MenuItem icon="user" label="Personal info" value={user?.phone ? "" : "Add phone"} onPress={() => {}} />
            <MenuItem icon="book" label="College & city" value={user?.college || "Add college"} onPress={() => {}} />
            <MenuItem icon="shield" label="KYC verification" value={user?.kycVerified ? "Verified" : "Pending"} color={user?.kycVerified ? Colors.success : Colors.warning} onPress={() => {}} />
            <MenuItem icon="credit-card" label="Payment methods" onPress={() => {}} />
          </MenuSection>
        </Animated.View>

        {/* Preferences */}
        <Animated.View entering={FadeInDown.delay(180)}>
          <MenuSection title="Preferences">
            <MenuItem
              icon="home"
              label="Accommodation type"
              value={user?.preferences?.accommodationType === "hostel" ? "Hostel" : "PG"}
              onPress={() => {}}
            />
            <MenuItem
              icon="dollar-sign"
              label="Budget range"
              value={user?.preferences?.budgetMin ? `₹${user.preferences.budgetMin?.toLocaleString("en-IN")} – ₹${user.preferences.budgetMax?.toLocaleString("en-IN")}` : "Set budget"}
              onPress={() => {}}
            />
          </MenuSection>
        </Animated.View>

        {/* Notifications */}
        <Animated.View entering={FadeInDown.delay(220)}>
          <MenuSection title="Settings">
            <MenuItem
              icon="bell"
              label="Push notifications"
              showArrow={false}
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: Colors.border, true: Colors.primary }}
                  thumbColor="#FFFFFF"
                />
              }
            />
            <MenuItem
              icon="refresh-cw"
              label="Auto-pay rent"
              showArrow={false}
              rightElement={
                <Switch
                  value={autoPayEnabled}
                  onValueChange={setAutoPayEnabled}
                  trackColor={{ false: Colors.border, true: Colors.primary }}
                  thumbColor="#FFFFFF"
                />
              }
            />
            <MenuItem icon="lock" label="Privacy & security" onPress={() => {}} />
            <MenuItem icon="help-circle" label="Help & support" onPress={() => {}} />
          </MenuSection>
        </Animated.View>

        {/* Logout */}
        <Animated.View entering={FadeInDown.delay(260)} style={styles.logoutContainer}>
          <Pressable style={styles.logoutBtn}>
            <Feather name="log-out" size={16} color={Colors.error} />
            <Text style={styles.logoutText}>Sign out</Text>
          </Pressable>
        </Animated.View>

        <Text style={styles.version}>Uniliv v1.0.0 · Student Accommodation Made Simple</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundSecondary },
  header: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold", color: Colors.text },

  profileCard: {
    backgroundColor: Colors.background,
    marginBottom: 8,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatarContainer: { position: "relative" },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 24, fontFamily: "Inter_700Bold", color: "#FFFFFF" },
  verifiedBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    backgroundColor: Colors.background,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: { flex: 1, gap: 3 },
  profileName: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  profileEmail: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  collegeRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  profileCollege: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
  kycBtn: { backgroundColor: Colors.warningLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  kycBtnText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.warning },

  statsRow: {
    backgroundColor: Colors.background,
    flexDirection: "row",
    marginBottom: 8,
    padding: 20,
  },
  statItem: { flex: 1, alignItems: "center", gap: 6 },
  statIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  statValue: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.text },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center" },
  statDivider: { width: 1, backgroundColor: Colors.borderLight, marginVertical: 8 },

  referralCard: {
    backgroundColor: Colors.background,
    marginBottom: 8,
    padding: 20,
    gap: 10,
  },
  referralHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  referralTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  referralCodeBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFF0F2",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderStyle: "dashed",
  },
  referralCode: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.primary, letterSpacing: 2 },
  copyBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  copyBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.primary },
  referralDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },

  menuSection: { marginBottom: 8 },
  menuSectionTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary, paddingHorizontal: 20, paddingVertical: 12, textTransform: "uppercase", letterSpacing: 0.5 },
  menuCard: { backgroundColor: Colors.background },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  menuItemPressed: { backgroundColor: Colors.backgroundSecondary },
  menuItemIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuItemLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.text },
  menuItemRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  menuItemValue: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },

  logoutContainer: { padding: 20 },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: Colors.errorLight, padding: 14, borderRadius: 14 },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.error },

  version: { textAlign: "center", fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary, paddingBottom: 16 },
});
