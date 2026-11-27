import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Dimensions, ScrollView, Linking, Alert, Keyboard, Image
} from 'react-native';
import { ArrowLeft, Send, Phone, User as UserIcon, Check } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import C from '../constants/colors';
import socket from '../services/socket';
import api from '../services/api';
import { useTranslation } from '../constants/translations';

const { width } = Dimensions.get('window');

export default function ChatScreen({ onClose, role = 'CUSTOMER', trip, messages = [], setMessages }) {
  const { t } = useTranslation();
  const tripId = trip?.trip_id || trip?.id;
  const driverName = trip?.driver?.name || t('receipt.chauffeur');
  const driverVehicle = trip?.driver?.vehicle ? `${trip.driver.vehicle} · ${trip?.driver?.plate || ''}` : 'Volta Chauffeur';
  const [text, setText] = useState('');
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef(null);

  const quickReplies = [
    t('chat.reply_waiting'),
    t('chat.reply_2mins'),
    t('chat.reply_where'),
    t('chat.reply_traffic'),
    t('chat.reply_thanks')
  ];

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  // Fetch persisted history on mount and merge
  useEffect(() => {
    let isMounted = true;
    async function loadHistory() {
      if (!tripId) return;
      setIsLoadingHistory(true);
      try {
        const history = await api.getTripMessages(tripId);
        if (isMounted && Array.isArray(history) && history.length > 0) {
          setMessages(prev => {
            const merged = [...prev];
            for (const h of history) {
              if (!merged.some(m => m.id === h.id || (m.client_id && m.client_id === h.id))) {
                merged.push(h);
              }
            }
            return merged.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
          });
        }
      } catch (e) {
        console.warn('[Chat] History load failed:', e);
      } finally {
        if (isMounted) setIsLoadingHistory(false);
      }
    }
    loadHistory();
    return () => { isMounted = false; };
  }, [tripId]);

  // Auto-scroll when messages change
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages.length]);

  const handleSend = (contentToSend) => {
    const msgText = (contentToSend || text).trim();
    if (!msgText) return;

    const clientId = 'c_' + Date.now();
    const recipientId = trip?.driver?.id || trip?.driver_id;

    const newMsg = {
      id: clientId,
      client_id: clientId,
      trip_id: tripId,
      sender_role: 'CUSTOMER',
      sender_name: 'Passenger',
      recipient_id: recipientId,
      text: msgText,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, newMsg]);
    socket.emit('send_message', newMsg);
    setText('');
  };

  const formatTime = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  };

  return (
    <View style={styles.container}>
      {/* ── HEADER ──────────────────────────────────── */}
      <View style={[styles.header, { paddingTop: Math.max(Platform.OS === 'ios' ? 54 : 36, insets.top) }]}>
        <TouchableOpacity onPress={onClose} style={styles.backBtn} activeOpacity={0.7}>
          <ArrowLeft size={22} color={C.lux900} />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View style={styles.avatarCircle}>
            {trip?.driver?.photo ? (
              <Image source={{ uri: trip.driver.photo }} style={{ width: 38, height: 38, borderRadius: 19 }} />
            ) : (
              <UserIcon size={18} color={C.lux900} />
            )}
          </View>
          <View>
            <Text style={styles.headerTitle} numberOfLines={1}>{driverName}</Text>
            <Text style={styles.headerSub} numberOfLines={1}>{driverVehicle}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.callBtn} 
          activeOpacity={0.8}
          onPress={async () => {
            const phone = trip?.driver?.phone;
            if (!phone) {
              Alert.alert(t('active.phone_unavailable'), t('active.driver_no_phone'));
              return;
            }
            const clean = phone.replace(/[^\d+]/g, '');
            const url = `tel:${clean}`;
            try {
              const supported = await Linking.canOpenURL(url);
              if (supported) {
                await Linking.openURL(url);
              } else {
                Alert.alert(t('active.call_not_supported'), `${t('active.call_not_supported')}\n\n${phone}`);
              }
            } catch (err) {
              console.warn('[Call Error]', err);
              Alert.alert(t('active.call_failed'), `${t('active.call_failed')} (${phone})`);
            }
          }}
        >
          <Phone size={18} color={C.lux900} />
        </TouchableOpacity>
      </View>

      {/* ── CHAT MESSAGES ────────────────────────────── */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        style={{ flex: 1 }}
      >
        <ScrollView 
          ref={scrollViewRef}
          style={styles.chatArea} 
          contentContainerStyle={styles.chatContent}
          keyboardShouldPersistTaps="handled"
        >
          {messages.length === 0 && !isLoadingHistory && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>{t('chat.empty_title')}</Text>
              <Text style={styles.emptySub}>{t('chat.empty_sub')}</Text>
            </View>
          )}

          {messages.map((m, idx) => {
            const isMe = m.sender_role === 'CUSTOMER' || m.sender === 'CUSTOMER';
            const timeStr = formatTime(m.created_at);

            return (
              <View 
                key={m.id || m.client_id || idx} 
                style={[styles.bubbleWrapper, isMe ? styles.myWrapper : styles.theirWrapper]}
              >
                {!isMe && m.sender_name && (
                  <Text style={styles.senderLabel}>{m.sender_name}</Text>
                )}
                <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
                  <Text style={[styles.msgText, isMe ? styles.myMsgText : styles.theirMsgText]}>
                    {m.text}
                  </Text>
                  <View style={styles.metaRow}>
                    {timeStr ? (
                      <Text style={[styles.timeText, isMe ? styles.myTimeText : styles.theirTimeText]}>
                        {timeStr}
                      </Text>
                    ) : null}
                    {isMe && <Check size={12} color="#9CA3AF" style={{ marginLeft: 4 }} />}
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* ── QUICK REPLIES ─────────────────────────────── */}
        <View style={styles.quickRepliesArea}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRepliesScroll}>
            {quickReplies.map((reply, i) => (
              <TouchableOpacity
                key={i}
                style={styles.chip}
                activeOpacity={0.75}
                onPress={() => handleSend(reply)}
              >
                <Text style={styles.chipText}>{reply}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── INPUT BAR ─────────────────────────────────── */}
        <View 
          style={[
            styles.inputArea, 
            { 
              paddingBottom: keyboardVisible 
                ? (Platform.OS === 'ios' ? 10 : 10) 
                : Math.max(16, insets.bottom) 
            }
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder={t('chat.placeholder')}
            placeholderTextColor="#9CA3AF"
            value={text}
            onChangeText={setText}
            multiline={false}
            returnKeyType="send"
            onSubmitEditing={() => handleSend()}
          />
          <TouchableOpacity 
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]} 
            onPress={() => handleSend()}
            disabled={!text.trim()}
            activeOpacity={0.8}
          >
            <Send size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width,
    height: '100%',
    backgroundColor: '#fff',
    zIndex: 998,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    backgroundColor: '#fff',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: C.lux900 },
  headerSub: { fontSize: 12, color: C.gray500, marginTop: 1 },
  callBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatArea: { flex: 1, backgroundColor: '#F9FAFB' },
  chatContent: { padding: 16, paddingBottom: 8 },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: C.lux900, marginBottom: 6 },
  emptySub: { fontSize: 13, color: C.gray500, textAlign: 'center', lineHeight: 18 },
  bubbleWrapper: { marginBottom: 12, maxWidth: '78%' },
  myWrapper: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirWrapper: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  senderLabel: { fontSize: 11, color: C.gray500, marginBottom: 3, marginLeft: 4 },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  myBubble: {
    backgroundColor: C.lux900,
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  msgText: { fontSize: 15, lineHeight: 20 },
  myMsgText: { color: '#fff' },
  theirMsgText: { color: C.lux900 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 4 },
  timeText: { fontSize: 10 },
  myTimeText: { color: 'rgba(255,255,255,0.6)' },
  theirTimeText: { color: '#9CA3AF' },
  quickRepliesArea: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingVertical: 8,
  },
  quickRepliesScroll: { paddingHorizontal: 16, gap: 8 },
  chip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipText: { fontSize: 13, color: C.lux900, fontWeight: '500' },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: '#F3F4F6',
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 15,
    color: C.lux900,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.lux900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: '#D1D5DB' },
});
