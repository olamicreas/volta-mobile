import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ArrowLeft, CreditCard, Smartphone, Banknote } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import C from '../constants/colors';
import { useTranslation } from '../constants/translations';

export default function WalletScreen({ navigation, wallet }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={C.lux900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('wallet.title')}</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: '#F9FAFB', paddingTop: 24 }}>
        <View style={styles.balanceSection}>
          <View style={styles.walletCard}>
            <Text style={styles.walletLabel}>{t('wallet.balance')}</Text>
            <Text style={styles.walletAmount}>{wallet ? wallet.balance.toLocaleString() : '0'} GNF</Text>
            <View style={styles.cinetBadge}><Text style={styles.cinetText}>{t('wallet.verified')}</Text></View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t('wallet.supported_methods')}</Text>
        <View style={styles.paymentList}>
          <View style={styles.paymentRow}>
            <View style={styles.iconWrap}><Banknote size={20} color="#05A357" /></View>
            <Text style={styles.paymentText}>{t('booking.pay_cash')}</Text>
          </View>
          <View style={{ height: 1, backgroundColor: '#F3F4F6', marginLeft: 64 }} />
          <View style={styles.paymentRow}>
            <View style={styles.iconWrap}><Smartphone size={20} color="#f59e0b" /></View>
            <Text style={styles.paymentText}>{t('booking.pay_flutterwave')}</Text>
          </View>
          <View style={{ height: 1, backgroundColor: '#F3F4F6', marginLeft: 64 }} />
          <View style={styles.paymentRow}>
            <View style={styles.iconWrap}><CreditCard size={20} color="#6366f1" /></View>
            <Text style={styles.paymentText}>{t('booking.pay_stripe')}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', backgroundColor: '#fff' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.lux900 },
  balanceSection: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginBottom: 24 },
  walletCard: { width: '100%', backgroundColor: '#FF7900', borderRadius: 24, padding: 24, alignItems: 'flex-start', shadowColor: '#FF7900', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 },
  walletLabel: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '500', marginBottom: 8 },
  walletAmount: { color: '#fff', fontSize: 32, fontWeight: '800', marginBottom: 24 },
  cinetBadge: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  cinetText: { color: '#10B981', fontWeight: '800', fontSize: 12 },
  sectionTitle: { paddingHorizontal: 20, paddingBottom: 12, fontSize: 13, fontWeight: '700', color: '#6B7280', textTransform: 'uppercase' },
  paymentList: { backgroundColor: '#fff', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  paymentRow: { flexDirection: 'row', alignItems: 'center', padding: 16, paddingHorizontal: 20 },
  iconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  paymentText: { flex: 1, fontSize: 16, fontWeight: '600', color: C.lux900 }
});
