import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  RefreshControl,
  Modal,
} from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { apiFetch, DEMO_USER_ID } from "@/constants/api";

interface Payment {
  id: string;
  bookingId: string;
  propertyName?: string;
  type: string;
  amount: number;
  status: string;
  method?: string;
  description?: string;
  dueDate?: string;
  paidAt?: string;
  createdAt: string;
}

const TYPE_ICONS: Record<string, { icon: string; color: string; bg: string }> = {
  rent: { icon: "home", color: Colors.primary, bg: "#FFF0F2" },
  deposit: { icon: "shield", color: Colors.accent, bg: Colors.accentLight },
  refund: { icon: "arrow-down-circle", color: Colors.success, bg: Colors.successLight },
  cashback: { icon: "gift", color: Colors.gold, bg: Colors.warningLight },
};

const METHOD_ICONS: Record<string, string> = {
  upi: "smartphone",
  card: "credit-card",
  netbanking: "globe",
  wallet: "pocket",
};

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", icon: "smartphone", desc: "PhonePe, GPay, Paytm" },
  { id: "card", label: "Card", icon: "credit-card", desc: "Credit/Debit card" },
  { id: "netbanking", label: "Net Banking", icon: "globe", desc: "All major banks" },
  { id: "wallet", label: "Wallet", icon: "pocket", desc: "Your Uniliv wallet" },
];

function PaymentItem({ payment, index }: { payment: Payment; index: number }) {
  const typeConfig = TYPE_ICONS[payment.type] || TYPE_ICONS.rent;
  const isPending = payment.status === "pending";
  const isCredit = ["refund", "cashback"].includes(payment.type);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 60)}>
      <View style={[styles.paymentItem, isPending && styles.paymentItemPending]}>
        <View style={[styles.paymentIcon, { backgroundColor: typeConfig.bg }]}>
          <Feather name={typeConfig.icon as any} size={18} color={typeConfig.color} />
        </View>
        <View style={styles.paymentInfo}>
          <View style={styles.paymentHeader}>
            <Text style={styles.paymentDesc} numberOfLines={1}>
              {payment.description || (payment.type === "rent" ? "Monthly rent" : payment.type)}
            </Text>
            <Text style={[styles.paymentAmount, { color: isCredit ? Colors.success : Colors.text }]}>
              {isCredit ? "+" : "-"}₹{payment.amount.toLocaleString("en-IN")}
            </Text>
          </View>
          <View style={styles.paymentMeta}>
            <Text style={styles.paymentProperty} numberOfLines={1}>{payment.propertyName || ""}</Text>
            <View style={[styles.statusPill, {
              backgroundColor: payment.status === "completed" ? Colors.successLight : payment.status === "pending" ? Colors.warningLight : Colors.errorLight
            }]}>
              <Text style={[styles.statusPillText, {
                color: payment.status === "completed" ? Colors.success : payment.status === "pending" ? Colors.warning : Colors.error
              }]}>
                {payment.status === "completed" ? "Paid" : payment.status}
              </Text>
            </View>
          </View>
          <View style={styles.paymentFooter}>
            {payment.method && (
              <View style={styles.methodTag}>
                <Feather name={METHOD_ICONS[payment.method] as any || "credit-card"} size={10} color={Colors.textTertiary} />
                <Text style={styles.methodText}>{payment.method.toUpperCase()}</Text>
              </View>
            )}
            <Text style={styles.paymentDate}>
              {payment.paidAt ? `Paid ${formatDate(payment.paidAt)}` : payment.dueDate ? `Due ${formatDate(payment.dueDate)}` : formatDate(payment.createdAt)}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

export default function PaymentsScreen() {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [paySuccess, setPaySuccess] = useState(false);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: payments, isLoading, refetch } = useQuery<Payment[]>({
    queryKey: ["payments", DEMO_USER_ID],
    queryFn: () => apiFetch<Payment[]>(`/payments?userId=${DEMO_USER_ID}`),
  });

  const payMutation = useMutation({
    mutationFn: (data: { bookingId: string; amount: number; method: string; type: string }) =>
      apiFetch("/payments", { method: "POST", body: JSON.stringify({ userId: DEMO_USER_ID, ...data }) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      setPaySuccess(true);
      setShowPayModal(false);
      setTimeout(() => setPaySuccess(false), 3000);
    },
  });

  const pendingPayments = payments?.filter(p => p.status === "pending") ?? [];
  const completedPayments = payments?.filter(p => p.status === "completed") ?? [];

  const totalPaid = completedPayments.filter(p => ["rent", "deposit"].includes(p.type)).reduce((sum, p) => sum + p.amount, 0);
  const totalCashback = completedPayments.filter(p => ["refund", "cashback"].includes(p.type)).reduce((sum, p) => sum + p.amount, 0);

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <Text style={styles.headerTitle}>Payments</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={Colors.primary} />}
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? bottomPadding + 84 : insets.bottom + 100 }}
      >
        {/* Summary card */}
        <Animated.View entering={FadeInDown.delay(0)} style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total paid</Text>
            <Text style={styles.summaryAmount}>₹{totalPaid.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Cashback earned</Text>
            <Text style={[styles.summaryAmount, { color: Colors.success }]}>₹{totalCashback.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Pending</Text>
            <Text style={[styles.summaryAmount, { color: Colors.warning }]}>{pendingPayments.length}</Text>
          </View>
        </Animated.View>

        {/* Pending payments */}
        {pendingPayments.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <View style={styles.urgentDot} />
                <Text style={styles.sectionTitle}>Due now</Text>
              </View>
            </View>
            {pendingPayments.map((p, i) => (
              <View key={p.id} style={styles.pendingCard}>
                <View style={styles.pendingInfo}>
                  <Text style={styles.pendingDesc}>{p.description || "Monthly rent"}</Text>
                  <Text style={styles.pendingProp}>{p.propertyName}</Text>
                  {p.dueDate && (
                    <Text style={styles.pendingDue}>Due: {new Date(p.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</Text>
                  )}
                </View>
                <View style={styles.pendingRight}>
                  <Text style={styles.pendingAmount}>₹{p.amount.toLocaleString("en-IN")}</Text>
                  <Pressable
                    style={styles.payNowBtn}
                    onPress={() => setShowPayModal(true)}
                  >
                    <Text style={styles.payNowText}>Pay now</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Payment success */}
        {paySuccess && (
          <Animated.View entering={FadeInDown} style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
            <Text style={styles.successBannerText}>Payment successful!</Text>
          </Animated.View>
        )}

        {/* Transaction history */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Transaction history</Text>
          </View>
          {isLoading ? (
            [1, 2, 3].map(i => <View key={i} style={styles.skeleton} />)
          ) : payments && payments.length > 0 ? (
            payments.map((p, i) => <PaymentItem key={p.id} payment={p} index={i} />)
          ) : (
            <View style={styles.emptyContainer}>
              <Feather name="credit-card" size={40} color={Colors.textTertiary} />
              <Text style={styles.emptyTitle}>No transactions yet</Text>
              <Text style={styles.emptySubtitle}>Your payment history will appear here</Text>
            </View>
          )}
        </View>

        {/* Referral section */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.referralCard}>
          <View style={styles.referralLeft}>
            <View style={styles.referralIcon}>
              <Feather name="gift" size={20} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.referralTitle}>Refer & Earn</Text>
              <Text style={styles.referralSubtitle}>₹500 for each friend you refer</Text>
            </View>
          </View>
          <Pressable style={styles.referBtn}>
            <Text style={styles.referBtnText}>Share code</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>

      {/* Pay modal */}
      <Modal visible={showPayModal} animationType="slide" transparent presentationStyle="formSheet">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { paddingBottom: bottomPadding + 20 }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Choose payment method</Text>

            {PAYMENT_METHODS.map((method) => (
              <Pressable
                key={method.id}
                style={[styles.methodOption, selectedMethod === method.id && styles.methodOptionSelected]}
                onPress={() => setSelectedMethod(method.id)}
              >
                <View style={[styles.methodIconBox, { backgroundColor: selectedMethod === method.id ? "#FFF0F2" : Colors.backgroundSecondary }]}>
                  <Feather name={method.icon as any} size={18} color={selectedMethod === method.id ? Colors.primary : Colors.textSecondary} />
                </View>
                <View style={styles.methodInfo}>
                  <Text style={[styles.methodLabel, selectedMethod === method.id && { color: Colors.primary }]}>{method.label}</Text>
                  <Text style={styles.methodDesc}>{method.desc}</Text>
                </View>
                {selectedMethod === method.id && (
                  <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
                )}
              </Pressable>
            ))}

            <View style={styles.payAmountRow}>
              <Text style={styles.payAmountLabel}>Amount to pay</Text>
              <Text style={styles.payAmountValue}>₹{pendingPayments[0]?.amount?.toLocaleString("en-IN") || "8,500"}</Text>
            </View>

            <Pressable
              style={[styles.confirmBtn, payMutation.isPending && { opacity: 0.7 }]}
              onPress={() => {
                const pending = pendingPayments[0];
                if (pending) {
                  payMutation.mutate({
                    bookingId: pending.bookingId,
                    amount: pending.amount,
                    method: selectedMethod,
                    type: pending.type,
                  });
                }
              }}
              disabled={payMutation.isPending}
            >
              <Text style={styles.confirmBtnText}>{payMutation.isPending ? "Processing..." : "Pay securely"}</Text>
            </Pressable>

            <Pressable style={styles.cancelBtn} onPress={() => setShowPayModal(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold", color: Colors.text },

  summaryCard: {
    backgroundColor: Colors.primary,
    margin: 16,
    borderRadius: 16,
    flexDirection: "row",
    padding: 20,
    gap: 0,
  },
  summaryItem: { flex: 1, alignItems: "center", gap: 6 },
  summaryLabel: { fontSize: 11, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
  summaryAmount: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#FFFFFF" },
  summaryDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.2)" },

  section: { backgroundColor: Colors.background, marginBottom: 8 },
  sectionHeader: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  sectionTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  urgentDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.error },

  pendingCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    backgroundColor: Colors.warningLight,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#FEF3C7",
  },
  pendingInfo: { flex: 1, gap: 2 },
  pendingDesc: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  pendingProp: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  pendingDue: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.warning, marginTop: 2 },
  pendingRight: { alignItems: "flex-end", gap: 8 },
  pendingAmount: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  payNowBtn: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  payNowText: { color: "#FFFFFF", fontSize: 13, fontFamily: "Inter_600SemiBold" },

  successBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.successLight,
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
  },
  successBannerText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.success },

  paymentItem: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    alignItems: "flex-start",
  },
  paymentItemPending: { backgroundColor: Colors.warningLight },
  paymentIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  paymentInfo: { flex: 1, gap: 4 },
  paymentHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  paymentDesc: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text, flex: 1, marginRight: 8 },
  paymentAmount: { fontSize: 15, fontFamily: "Inter_700Bold" },
  paymentMeta: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  paymentProperty: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, flex: 1 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  statusPillText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  paymentFooter: { flexDirection: "row", alignItems: "center", gap: 8 },
  methodTag: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: Colors.backgroundSecondary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  methodText: { fontSize: 9, fontFamily: "Inter_600SemiBold", color: Colors.textTertiary },
  paymentDate: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary },

  referralCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 16,
    padding: 16,
    backgroundColor: Colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  referralLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  referralIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: "#FFF0F2", alignItems: "center", justifyContent: "center" },
  referralTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  referralSubtitle: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  referBtn: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  referBtnText: { color: "#FFFFFF", fontSize: 13, fontFamily: "Inter_600SemiBold" },

  skeleton: { height: 70, backgroundColor: Colors.backgroundTertiary, borderRadius: 10, marginHorizontal: 16, marginBottom: 8 },
  emptyContainer: { alignItems: "center", paddingVertical: 48, gap: 10 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: Colors.text },
  emptySubtitle: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },

  modalOverlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.4)" },
  modalContent: { backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 12 },
  modalHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.border, alignSelf: "center", marginBottom: 8 },
  modalTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.text },
  methodOption: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.border },
  methodOptionSelected: { borderColor: Colors.primary, backgroundColor: "#FFF8F9" },
  methodIconBox: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  methodInfo: { flex: 1 },
  methodLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  methodDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  payAmountRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  payAmountLabel: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  payAmountValue: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  confirmBtn: { backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: "center" },
  confirmBtnText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_700Bold" },
  cancelBtn: { alignItems: "center", paddingVertical: 8 },
  cancelBtnText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
});
