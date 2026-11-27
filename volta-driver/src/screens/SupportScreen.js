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
    { key: 'support.topic_fare' },
    { key: 'support.topic_account' },
    { key: 'support.topic_inspection' },
    { key: 'support.topic_report' },
    { key: 'support.topic_crash' }
  ];

  const handleCall = () => {
    Linking.openURL('tel:+224620000000').catch(() => {
      Alert.alert(t('common.error'), t('driver.call_failed'));
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('support.title')}</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={styles.contactGroup}>
          <TouchableOpacity style={styles.contactBtn} onPress={() => navigation.navigate('Chat')}>
            <MessageSquare size={24} color="#fff" />
            <Text style={styles.contactLabel}>{t('support.chat_support')}</Text>
          </TouchableOpacity>
          <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />
          <TouchableOpacity style={styles.contactBtn} onPress={handleCall}>
            <Phone size={24} color="#fff" />
            <Text style={styles.contactLabel}>{t('support.call_priority')}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t('support.help_topics')}</Text>
        <View style={styles.topicList}>
          {topics.map((item, i) => (
            <TouchableOpacity key={i} style={styles.topicRow} onPress={() => {
              Alert.alert(t(item.key), t('chat.direct_rider_sub'));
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
  container: { flex: 1, backgroundColor: '#121212' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  contactGroup: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)', marginBottom: 24 },
  contactBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  contactLabel: { fontSize: 14, fontWeight: '700', color: '#fff' },
  sectionTitle: { paddingHorizontal: 20, paddingBottom: 12, fontSize: 16, fontWeight: '800', color: '#fff' },
  topicList: { backgroundColor: 'rgba(255,255,255,0.02)', borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  topicRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  topicText: { fontSize: 16, color: '#fff', fontWeight: '500' }
});
