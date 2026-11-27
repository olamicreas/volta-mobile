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

export default function ChatScreen({ onClose, role = 'DRIVER', trip, messages = [], setMessages }) {
  const { t } = useTranslation();
  const tripId = trip?.trip_id || trip?.id;
  const customerName = trip?.customer?.name || t('driver.customer');
  const customerPhone = trip?.customer?.phone;
  const [text, setText] = useState('');
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef(null);

  const driverQuickReplies = [
    t('chat.reply_arrived'),
    t('chat.reply_on_way'),
    t('chat.reply_traffic'),
    t('chat.reply_outside'),
    t('chat.reply_okay')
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
        console.warn('[Driver Chat] History load failed:', e);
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

    const clientId = 'd_' + Date.now();
    const recipientId = trip?.customer_id;

    const newMsg = {
      id: clientId,
      client_id: clientId,
      trip_id: tripId,
      sender_role: 'DRIVER',
      sender_name: 'Driver',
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
          <ArrowLeft size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View style={styles.avatarCircle}>
            {trip?.customer?.photo ? (
              <Image source={{ uri: trip.customer.photo }} style={{ width: 38, height: 38, borderRadius: 19 }} />
            ) : (
              <UserIcon size={18} color="#05A357" />
            )}
          </View>
          <View>
            <Text style={styles.headerTitle} numberOfLines={1}>{customerName}</Text>
            <Text style={styles.headerSub}>{t('chat.passenger_active')}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.callBtn} 
          activeOpacity={0.8}
          onPress={async () => {
            if (!customerPhone) {
              Alert.alert(t('driver.phone_unavailable'), t('driver.customer_no_phone'));
              return;
            }
            const clean = customerPhone.replace(/[^\d+]/g, '');
            const url = `tel:${clean}`;
            try {
              const supported = await Linking.canOpenURL(url);
              if (supported) {
                await Linking.openURL(url);
              } else {
                Alert.alert(t('driver.call_not_supported'), `${t('driver.call_not_supported')}\n\n${customerPhone}`);
              }
            } catch (err) {
              console.warn('[Call Error]', err);
              Alert.alert(t('driver.call_failed'), `${t('driver.call_failed')} (${customerPhone})`);
            }
          }}
        >
          <Phone size={18} color="#05A357" />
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
              <Text style={styles.emptyTitle}>{t('chat.direct_rider_chat')}</Text>
              <Text style={styles.emptySub}>{t('chat.direct_rider_sub')}</Text>
            </View>
          )}

          {messages.map((m, idx) => {
            const isMe = m.sender_role === 'DRIVER' || m.sender === 'DRIVER';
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
                    {isMe && <Check size={12} color="rgba(255,255,255,0.7)" style={{ marginLeft: 4 }} />}
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* ── QUICK REPLIES ─────────────────────────────── */}
        <View style={styles.quickRepliesArea}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRepliesScroll}>
            {driverQuickReplies.map((reply, i) => (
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
            placeholder={t('chat.type_message')}
            placeholderTextColor="#6B7280"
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
  container: { flex: 1, backgroundColor: '#121212', zIndex: 1000, elevation: 100 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    backgroundColor: '#1E1E1E',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(5, 163, 87, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 1 },
  callBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(5, 163, 87, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Chat Body
  chatArea: { flex: 1, backgroundColor: '#121212' },
  chatContent: { padding: 16, paddingBottom: 8 },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginBottom: 6 },
  emptySub: { fontSize: 13, color: 'rgba(255,255,255,0.5)', textAlign: 'center', lineHeight: 18 },

  // Bubbles
  bubbleWrapper: { marginBottom: 12, maxWidth: '78%' },
  myWrapper: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirWrapper: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  senderLabel: { fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 3, marginLeft: 4 },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  myBubble: {
    backgroundColor: '#05A357',
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: '#1E1E1E',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  msgText: { fontSize: 15, lineHeight: 20 },
  myMsgText: { color: '#FFFFFF' },
  theirMsgText: { color: 'rgba(255,255,255,0.9)' },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 4 },
  timeText: { fontSize: 10 },
  myTimeText: { color: 'rgba(255,255,255,0.6)' },
  theirTimeText: { color: 'rgba(255,255,255,0.35)' },

  // Quick Replies
  quickRepliesArea: {
    backgroundColor: '#1E1E1E',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
    paddingVertical: 8,
  },
  quickRepliesScroll: { paddingHorizontal: 16, gap: 8 },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chipText: { fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: '500' },

  // Input Bar
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    backgroundColor: '#1E1E1E',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#05A357',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.1)' },
});
