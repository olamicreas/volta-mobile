import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ArrowLeft, MapPin, Navigation, Receipt, HelpCircle } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import C from '../constants/colors';
import { useTranslation } from '../constants/translations';

export default function RideDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const ride = route?.params?.ride || {};

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={C.lux900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('ride_detail.title')}</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={styles.mapPlaceholder}>
          <Text style={{color: '#9CA3AF'}}>{t('search.plan_route')}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>{t('ride_detail.trip_info')}</Text>
          <View style={styles.row}>
            <MapPin size={20} color={C.lux900} style={styles.icon} />
            <View>
              <Text style={styles.label}>{t('ride_detail.dropoff')}</Text>
              <Text style={styles.value}>{ride.dest_name || t('common.na')}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Navigation size={20} color={C.lux900} style={styles.icon} />
            <View>
              <Text style={styles.label}>{t('ride_detail.date_time')}</Text>
              <Text style={styles.value}>{ride.created_at ? new Date(ride.created_at).toLocaleString() : t('common.na')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>{t('ride_detail.payment')}</Text>
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Receipt size={20} color={C.lux900} style={styles.icon} />
              <Text style={styles.value}>{t('ride_detail.total')} ({ride.vehicle_type || 'Volta'})</Text>
            </View>
            <Text style={[styles.value, { fontWeight: '800' }]}>{(ride.fare_amount ?? 0).toLocaleString()} GNF</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.supportBtn} onPress={() => navigation.navigate('Support')}>
          <HelpCircle size={20} color="#fff" />
          <Text style={styles.supportBtnText}>{t('ride_detail.report_issue')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', backgroundColor: '#fff' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.lux900 },
  mapPlaceholder: { height: 200, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  infoSection: { backgroundColor: '#fff', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.lux900, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  icon: { marginRight: 16 },
  label: { fontSize: 13, color: '#6B7280', marginBottom: 2 },
  value: { fontSize: 16, fontWeight: '600', color: C.lux900 },
  supportBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.lux900, margin: 20, padding: 16, borderRadius: 16, gap: 8 },
  supportBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' }
});
