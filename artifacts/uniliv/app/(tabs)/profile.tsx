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
  Modal,
  TextInput,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";
import { useAuth } from "@/contexts/auth";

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
  last = false,
}: {
  icon: string;
  label: string;
  value?: string;
  color?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
  last?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed, last && styles.menuItemLast]}
      onPress={onPress}
    >
      <View style={[styles.menuItemIcon, { backgroundColor: color ? `${color}18` : Colors.backgroundSecondary }]}>
        <Feather name={icon as any} size={18} color={color || Colors.textSecondary} />
      </View>
      <Text style={styles.menuItemLabel}>{label}</Text>
      <View style={styles.menuItemRight}>
        {value && <Text style={styles.menuItemValue}>{value}</Text>}
        {rightElement}
        {showArrow && !rightElement && <Feather name="chevron-right" size={16} color={Colors.textTertiary} />}
      </View>
    </Pressable>
  );
}

function EditModal({ visible, title, onClose, onSave, children }: {
  visible: boolean; title: string; onClose: () => void; onSave: () => void; children: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} animationType="slide" transparent presentationStyle="formSheet">
      <View style={styles.editModalOverlay}>
        <View style={[styles.editModalContent, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.editModalHandle} />
          <View style={styles.editModalHeader}>
            <Text style={styles.editModalTitle}>{title}</Text>
            <Pressable onPress={onClose}>
              <Feather name="x" size={22} color={Colors.text} />
            </Pressable>
          </View>
          {children}
          <Pressable style={styles.saveBtn} onPress={onSave}>
            <Text style={styles.saveBtnText}>Save changes</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoPayEnabled, setAutoPayEnabled] = useState(false);
  const [showEditPersonal, setShowEditPersonal] = useState(false);
  const [showEditCollege, setShowEditCollege] = useState(false);
  const [showEditBudget, setShowEditBudget] = useState(false);
  const [showKYC, setShowKYC] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCollege, setEditCollege] = useState("");
  const [editCity, setEditCity] = useState("");
  const queryClient = useQueryClient();
  const { signOut: authSignOut } = useAuth();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: user } = useQuery<User>({
    queryKey: ["user", DEMO_USER_ID],
    queryFn: () => apiFetch<User>(`/users/${DEMO_USER_ID}`),
  });

  const handleCopyReferral = () => {
    if (user?.referralCode) {
      if (Platform.OS === "web") {
        navigator.clipboard?.writeText(user.referralCode).catch(() => {});
      } else {
        Clipboard.setString(user.referralCode);
      }
      Alert.alert("Copied!", "Your referral code has been copied to clipboard.");
    }
  };

  const handleSignOut = () => {
    setShowSignOutModal(true);
  };

  const confirmSignOut = () => {
    setShowSignOutModal(false);
    queryClient.clear();
    authSignOut();
    setSignedOut(true);
  };

  const handleKYC = () => {
    setShowKYC(true);
  };

  const handlePaymentMethods = () => {
    Alert.alert(
      "Payment Methods",
      "Your saved payment methods:\n\n• UPI: arjun@okaxis\n• Card: **** **** **** 4242\n\nTap OK to manage in the Payments tab.",
      [{ text: "OK" }]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      "Privacy & Security",
      "Your account security:\n\n✓ Email verified\n✓ Phone verified\n✓ Two-factor authentication: OFF\n\nFor security changes, please contact support.",
      [{ text: "Close" }]
    );
  };

  const handleSupport = () => {
    Alert.alert(
      "Help & Support",
      "Get in touch with us:\n\n📞 +91 1800-UNILIV\n📧 support@uniliv.in\n⏰ Mon–Sat, 9AM–9PM IST",
      [{ text: "Close" }]
    );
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
          <Pressable style={styles.avatarContainer} onPress={() => setShowEditPersonal(true)}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            {user?.kycVerified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
              </View>
            )}
            <View style={styles.editAvatarBtn}>
              <Feather name="edit-2" size={10} color="#FFFFFF" />
            </View>
          </Pressable>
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
          {!user?.kycVerified ? (
            <Pressable style={styles.kycBtn} onPress={handleKYC}>
              <Text style={styles.kycBtnText}>Verify KYC</Text>
            </Pressable>
          ) : (
            <View style={styles.kycDoneBadge}>
              <Ionicons name="shield-checkmark" size={14} color={Colors.accent} />
              <Text style={styles.kycDoneText}>KYC done</Text>
            </View>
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
            <MenuItem icon="user" label="Personal info" value={user?.phone || "Add phone"} onPress={() => { setEditName(user?.name || ""); setEditPhone(user?.phone || ""); setShowEditPersonal(true); }} />
            <MenuItem icon="book" label="College & city" value={user?.college || "Add college"} onPress={() => { setEditCollege(user?.college || ""); setEditCity(user?.city || ""); setShowEditCollege(true); }} />
            <MenuItem icon="shield" label="KYC verification" value={user?.kycVerified ? "Verified" : "Pending"} color={user?.kycVerified ? Colors.success : Colors.warning} onPress={handleKYC} />
            <MenuItem icon="credit-card" label="Payment methods" onPress={handlePaymentMethods} last />
          </MenuSection>
        </Animated.View>

        {/* Preferences */}
        <Animated.View entering={FadeInDown.delay(180)}>
          <MenuSection title="Preferences">
            <MenuItem
              icon="home"
              label="Accommodation type"
              value={user?.preferences?.accommodationType === "hostel" ? "Hostel" : "PG"}
              onPress={() => Alert.alert("Accommodation type", "You can set your preferred accommodation type (PG or Hostel) in your search preferences. This helps us show you more relevant results.")}
            />
            <MenuItem
              icon="dollar-sign"
              label="Budget range"
              value={user?.preferences?.budgetMin ? `₹${user.preferences.budgetMin?.toLocaleString("en-IN")} – ₹${user.preferences.budgetMax?.toLocaleString("en-IN")}` : "Set budget"}
              onPress={() => setShowEditBudget(true)}
              last
            />
          </MenuSection>
        </Animated.View>

        {/* Settings */}
        <Animated.View entering={FadeInDown.delay(220)}>
          <MenuSection title="Settings">
            <MenuItem
              icon="bell"
              label="Push notifications"
              showArrow={false}
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={(val) => { setNotificationsEnabled(val); Alert.alert(val ? "Notifications on" : "Notifications off", val ? "You'll receive booking and payment alerts." : "You won't receive push notifications."); }}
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
                  onValueChange={(val) => { setAutoPayEnabled(val); Alert.alert(val ? "Auto-pay enabled" : "Auto-pay disabled", val ? "Your rent will be automatically paid on the due date." : "You'll need to pay rent manually each month."); }}
                  trackColor={{ false: Colors.border, true: Colors.primary }}
                  thumbColor="#FFFFFF"
                />
              }
            />
            <MenuItem icon="lock" label="Privacy & security" onPress={handlePrivacy} />
            <MenuItem icon="help-circle" label="Help & support" onPress={handleSupport} last />
          </MenuSection>
        </Animated.View>

        {/* Logout */}
        <Animated.View entering={FadeInDown.delay(260)} style={styles.logoutContainer}>
          <Pressable style={styles.logoutBtn} onPress={handleSignOut}>
            <Feather name="log-out" size={16} color={Colors.error} />
            <Text style={styles.logoutText}>Sign out</Text>
          </Pressable>
        </Animated.View>

        <Text style={styles.version}>Uniliv v1.0.0 · Student Accommodation Made Simple</Text>
      </ScrollView>

      {/* Personal Info Modal */}
      <EditModal visible={showEditPersonal} title="Personal info" onClose={() => setShowEditPersonal(false)} onSave={() => { setShowEditPersonal(false); Alert.alert("Saved!", "Your personal info has been updated."); }}>
        <View style={styles.editFields}>
          <Text style={styles.editLabel}>Full name</Text>
          <TextInput style={styles.editInput} value={editName} onChangeText={setEditName} placeholder="Your full name" placeholderTextColor={Colors.textTertiary} />
          <Text style={styles.editLabel}>Phone number</Text>
          <TextInput style={styles.editInput} value={editPhone} onChangeText={setEditPhone} placeholder="+91 98765 43210" placeholderTextColor={Colors.textTertiary} keyboardType="phone-pad" />
        </View>
      </EditModal>

      {/* College Modal */}
      <EditModal visible={showEditCollege} title="College & city" onClose={() => setShowEditCollege(false)} onSave={() => { setShowEditCollege(false); Alert.alert("Saved!", "Your college info has been updated."); }}>
        <View style={styles.editFields}>
          <Text style={styles.editLabel}>College name</Text>
          <TextInput style={styles.editInput} value={editCollege} onChangeText={setEditCollege} placeholder="e.g. IIT Delhi" placeholderTextColor={Colors.textTertiary} />
          <Text style={styles.editLabel}>City</Text>
          <TextInput style={styles.editInput} value={editCity} onChangeText={setEditCity} placeholder="e.g. Delhi" placeholderTextColor={Colors.textTertiary} />
        </View>
      </EditModal>

      {/* Budget Modal */}
      <EditModal visible={showEditBudget} title="Budget range" onClose={() => setShowEditBudget(false)} onSave={() => { setShowEditBudget(false); Alert.alert("Saved!", "Your budget preference has been updated."); }}>
        <View style={styles.editFields}>
          <Text style={styles.editLabel}>Minimum budget (₹/month)</Text>
          <TextInput style={styles.editInput} placeholder="e.g. 5000" placeholderTextColor={Colors.textTertiary} keyboardType="numeric" />
          <Text style={styles.editLabel}>Maximum budget (₹/month)</Text>
          <TextInput style={styles.editInput} placeholder="e.g. 12000" placeholderTextColor={Colors.textTertiary} keyboardType="numeric" />
        </View>
      </EditModal>

      {/* KYC Modal */}
      <Modal visible={showKYC} animationType="slide" transparent presentationStyle="formSheet">
        <View style={styles.editModalOverlay}>
          <View style={[styles.editModalContent, { paddingBottom: insets.bottom + 20 }]}>
            <View style={styles.editModalHandle} />
            <View style={styles.editModalHeader}>
              <Text style={styles.editModalTitle}>KYC Verification</Text>
              <Pressable onPress={() => setShowKYC(false)}>
                <Feather name="x" size={22} color={Colors.text} />
              </Pressable>
            </View>
            <View style={styles.kycSteps}>
              {["Aadhaar Card", "College ID Card", "Passport Photo"].map((doc, i) => (
                <Pressable key={doc} style={styles.kycDocRow} onPress={() => Alert.alert("Upload " + doc, "Please upload a clear photo of your " + doc + ". Files are encrypted and secure.")}>
                  <View style={styles.kycDocIcon}>
                    <Feather name="upload" size={18} color={Colors.primary} />
                  </View>
                  <View style={styles.kycDocInfo}>
                    <Text style={styles.kycDocName}>{doc}</Text>
                    <Text style={styles.kycDocDesc}>Tap to upload</Text>
                  </View>
                  <View style={styles.kycDocStatus}>
                    <Text style={styles.kycDocStatusText}>Pending</Text>
                  </View>
                </Pressable>
              ))}
            </View>
            <View style={styles.kycNote}>
              <Feather name="lock" size={13} color={Colors.textSecondary} />
              <Text style={styles.kycNoteText}>Your documents are encrypted and used only for identity verification.</Text>
            </View>
            <Pressable style={styles.saveBtn} onPress={() => { setShowKYC(false); Alert.alert("KYC Submitted", "Your documents are under review. You'll be notified in 24–48 hours."); }}>
              <Text style={styles.saveBtnText}>Submit for verification</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Sign out confirmation modal */}
      <Modal visible={showSignOutModal} animationType="fade" transparent>
        <View style={styles.signOutOverlay}>
          <View style={styles.signOutCard}>
            <View style={styles.signOutIconWrap}>
              <Feather name="log-out" size={28} color={Colors.error} />
            </View>
            <Text style={styles.signOutTitle}>Sign out?</Text>
            <Text style={styles.signOutSubtitle}>
              You'll need to sign back in to access your bookings, payments, and profile.
            </Text>
            <Pressable
              style={styles.signOutConfirmBtn}
              onPress={confirmSignOut}
            >
              <Text style={styles.signOutConfirmText}>Yes, sign out</Text>
            </Pressable>
            <Pressable
              style={styles.signOutCancelBtn}
              onPress={() => setShowSignOutModal(false)}
            >
              <Text style={styles.signOutCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Signed-out success overlay */}
      {signedOut && (
        <View style={styles.signedOutScreen}>
          <View style={styles.signedOutIcon}>
            <Feather name="check-circle" size={48} color={Colors.success} />
          </View>
          <Text style={styles.signedOutTitle}>Signed out</Text>
          <Text style={styles.signedOutSubtitle}>See you soon, {user?.name?.split(" ")[0] || "friend"}!</Text>
          <Pressable
            style={styles.signedOutBtn}
            onPress={() => setSignedOut(false)}
          >
            <Text style={styles.signedOutBtnText}>Sign back in</Text>
          </Pressable>
        </View>
      )}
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
  editAvatarBtn: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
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
  kycDoneBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: Colors.accentLight, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  kycDoneText: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: Colors.accent },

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
  menuSectionTitle: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary, paddingHorizontal: 20, paddingVertical: 10, textTransform: "uppercase", letterSpacing: 0.8 },
  menuCard: { backgroundColor: Colors.background },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  menuItemLast: { borderBottomWidth: 0 },
  menuItemPressed: { backgroundColor: Colors.backgroundSecondary },
  menuItemIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuItemLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.text },
  menuItemRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  menuItemValue: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },

  logoutContainer: { padding: 20 },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: Colors.errorLight, padding: 14, borderRadius: 14 },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.error },

  version: { textAlign: "center", fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary, paddingBottom: 16 },

  editModalOverlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.4)" },
  editModalContent: { backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 16 },
  editModalHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.border, alignSelf: "center", marginBottom: 4 },
  editModalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  editModalTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.text },
  editFields: { gap: 14 },
  editLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary, marginBottom: -6 },
  editInput: { borderWidth: 1.5, borderColor: Colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular", color: Colors.text, backgroundColor: Colors.backgroundSecondary },
  saveBtn: { backgroundColor: Colors.primary, paddingVertical: 15, borderRadius: 14, alignItems: "center", marginTop: 4 },
  saveBtnText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_700Bold" },

  kycSteps: { gap: 12 },
  kycDocRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, backgroundColor: Colors.backgroundSecondary, borderRadius: 14, borderWidth: 1, borderColor: Colors.borderLight },
  kycDocIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: "#FFF0F2", alignItems: "center", justifyContent: "center" },
  kycDocInfo: { flex: 1 },
  kycDocName: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  kycDocDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  kycDocStatus: { backgroundColor: Colors.warningLight, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  kycDocStatusText: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: Colors.warning },
  kycNote: { flexDirection: "row", gap: 8, alignItems: "flex-start", backgroundColor: Colors.backgroundSecondary, padding: 12, borderRadius: 10 },
  kycNoteText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 18 },

  signOutOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  signOutCard: {
    backgroundColor: Colors.background,
    borderRadius: 24,
    padding: 28,
    width: "100%",
    alignItems: "center",
    gap: 12,
    maxWidth: 340,
  },
  signOutIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.errorLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  signOutTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  signOutSubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 4,
  },
  signOutConfirmBtn: {
    width: "100%",
    backgroundColor: Colors.error,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  signOutConfirmText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_700Bold" },
  signOutCancelBtn: {
    width: "100%",
    backgroundColor: Colors.backgroundSecondary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  signOutCancelText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary },

  signedOutScreen: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 32,
    zIndex: 100,
  },
  signedOutIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: Colors.successLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  signedOutTitle: { fontSize: 28, fontFamily: "Inter_700Bold", color: Colors.text },
  signedOutSubtitle: { fontSize: 15, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center" },
  signedOutBtn: {
    marginTop: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 16,
  },
  signedOutBtnText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_700Bold" },
});
