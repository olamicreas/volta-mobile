import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { ArrowLeft, MessageSquare, Phone, ChevronRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import C from '../constants/colors';
import { useTranslation } from '../constants/translations';

export default function SupportScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  
  const topics = [
    { key: 'support.topic_accident' },
    { key: 'support.topic_fare' },
    { key: 'support.topic_lost' },
    { key: 'support.topic_safety' },
    { key: 'support.topic_driver' }
  ];

  const handleCall = () => {
    Linking.openURL('tel:+224620000000').catch(() => {
      Alert.alert(t('common.error'), t('active.call_failed'));
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={C.lux900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('support.title')}</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
        <View style={styles.contactGroup}>
          <TouchableOpacity style={styles.contactBtn} onPress={() => navigation.navigate('Chat')}>
            <MessageSquare size={24} color={C.lux900} />
            <Text style={styles.contactLabel}>{t('support.live_chat')}</Text>
          </TouchableOpacity>
          <View style={{ width: 1, backgroundColor: '#F3F4F6' }} />
          <TouchableOpacity style={styles.contactBtn} onPress={handleCall}>
            <Phone size={24} color={C.lux900} />
            <Text style={styles.contactLabel}>{t('support.call_us')}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t('support.common_issues')}</Text>
        <View style={styles.topicList}>
          {topics.map((item, i) => (
            <TouchableOpacity key={i} style={styles.topicRow} onPress={() => {
              Alert.alert(t(item.key), t('chat.empty_sub'));
            }}>
              <Text style={styles.topicText}>{t(item.key)}</Text>
              <ChevronRight size={20} color={C.gray400} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.lux900 },
  contactGroup: { flexDirection: 'row', backgroundColor: '#fff', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginBottom: 24 },
  contactBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  contactLabel: { fontSize: 14, fontWeight: '700', color: C.lux900 },
  sectionTitle: { paddingHorizontal: 20, paddingBottom: 12, fontSize: 16, fontWeight: '800', color: C.lux900 },
  topicList: { backgroundColor: '#fff', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  topicRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  topicText: { fontSize: 16, color: C.lux900, fontWeight: '500' }
});
