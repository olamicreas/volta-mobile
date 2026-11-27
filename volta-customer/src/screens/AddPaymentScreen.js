import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { ArrowLeft, CreditCard, Smartphone, ShieldCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import C from '../constants/colors';
import { useTranslation } from '../constants/translations';

export default function AddPaymentScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [method, setMethod] = useState('CARD'); // MOBILE or CARD

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={C.lux900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('payment.add_title')}</Text>
        <View style={{width: 40}} />
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
      >
        <ScrollView 
          style={{ flex: 1, backgroundColor: '#F9FAFB' }}
          contentContainerStyle={{ paddingBottom: Math.max(32, insets.bottom + 20) }}
          keyboardShouldPersistTaps="handled"
        >
        <View style={styles.tabs}>
          <TouchableOpacity style={[styles.tab, method === 'MOBILE' && styles.tabActive]} onPress={() => setMethod('MOBILE')}>
            <Smartphone size={20} color={method === 'MOBILE' ? '#fff' : C.gray500} />
            <Text style={[styles.tabText, method === 'MOBILE' && styles.tabTextActive]}>{t('payment.mobile_money')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, method === 'CARD' && styles.tabActive]} onPress={() => setMethod('CARD')}>
            <CreditCard size={20} color={method === 'CARD' ? '#fff' : C.gray500} />
            <Text style={[styles.tabText, method === 'CARD' && styles.tabTextActive]}>{t('payment.credit_card')}</Text>
          </TouchableOpacity>
        </View>

        {method === 'MOBILE' ? (
          <View style={styles.formSection}>
            <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 24, backgroundColor: 'rgba(16,185,129,0.1)', padding: 16, borderRadius: 12}}>
               <ShieldCheck size={24} color="#10B981" />
               <Text style={{marginLeft: 12, flex: 1, color: '#047857', fontWeight: '600'}}>{t('payment.cinetpay_sec')}</Text>
            </View>

            <Text style={styles.formLabel}>{t('payment.select_provider')}</Text>
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
              <TouchableOpacity style={[styles.providerBtn, { borderColor: '#FF7900' }]}>
                <Text style={[styles.providerText, { color: '#FF7900' }]}>Orange</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.providerBtn, { borderColor: '#FFCC00' }]}>
                <Text style={[styles.providerText, { color: '#FFCC00' }]}>MTN MoMo</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.formLabel}>{t('payment.mobile_number')}</Text>
            <TextInput style={styles.input} placeholder="+224 00 00 00 00" placeholderTextColor={C.gray400} keyboardType="phone-pad" />
            
            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>{t('payment.link_mobile')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formSection}>
            <Text style={styles.formLabel}>{t('payment.card_number')}</Text>
            <TextInput style={styles.input} placeholder="0000 0000 0000 0000" placeholderTextColor={C.gray400} keyboardType="number-pad" />
            
            <View style={{ flexDirection: 'row', gap: 16 }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>{t('payment.expiry')}</Text>
                <TextInput style={styles.input} placeholder="MM/YY" placeholderTextColor={C.gray400} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>{t('payment.cvv')}</Text>
                <TextInput style={styles.input} placeholder="123" placeholderTextColor={C.gray400} keyboardType="number-pad" secureTextEntry />
              </View>
            </View>

            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>{t('payment.save_card')}</Text>
            </TouchableOpacity>
          </View>
        )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.lux900 },
  tabs: { flexDirection: 'row', margin: 20, backgroundColor: '#fff', borderRadius: 12, padding: 4, borderWidth: 1, borderColor: '#E5E7EB' },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 8, gap: 8 },
  tabActive: { backgroundColor: C.lux900 },
  tabText: { fontSize: 14, fontWeight: '600', color: C.gray500 },
  tabTextActive: { color: '#fff' },
  formSection: { paddingHorizontal: 20 },
  formLabel: { fontSize: 13, fontWeight: '700', color: C.lux900, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 16, fontSize: 16, color: C.lux900, marginBottom: 20 },
  providerBtn: { flex: 1, paddingVertical: 14, borderWidth: 1.5, borderRadius: 12, alignItems: 'center', backgroundColor: '#fff' },
  providerText: { fontWeight: '700', fontSize: 15 },
  saveBtn: { backgroundColor: C.lux900, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 10 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' }
});
