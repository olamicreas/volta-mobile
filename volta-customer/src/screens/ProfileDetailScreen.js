import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput, Alert, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform, DeviceEventEmitter } from 'react-native';
import { ArrowLeft, CheckCircle2, User, Mail, Phone, Camera } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import C from '../constants/colors';
import api from '../services/api';
import { useTranslation } from '../constants/translations';

export default function ProfileDetailScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [profilePhoto, setProfilePhoto] = useState(null);

  useEffect(() => {
    DeviceEventEmitter.emit('CANCEL_PROFILE_PROMPT');
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const prof = await api.getProfile();
      setFirstName(prof.first_name || '');
      setLastName(prof.last_name || '');
      setPhone(prof.phone_number || '');
      setEmail(prof.email || '');
      setProfilePhoto(prof.profile_picture_url || null);
    } catch(e) {
      Alert.alert(t('common.error'), t('auth.network_error'));
    } finally {
      setLoading(false);
    }
  };

  const pickAndUploadPhoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(t('common.error'), t('account.permission_denied'));
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      quality: 0.7,
      aspect: [1, 1],
      base64: true,
    });
    if (!res.canceled && res.assets && res.assets[0]?.uri) {
      const asset = res.assets[0];
      setProfilePhoto(asset.uri);
      setUploadingPhoto(true);
      try {
        const uploadRes = await api.uploadProfilePhoto({
          uri: asset.uri,
          base64: asset.base64,
          name: asset.fileName || 'profile.jpg',
          type: asset.mimeType || 'image/jpeg',
        });
        if (uploadRes?.profile_picture_url) {
          setProfilePhoto(uploadRes.profile_picture_url);
        }
        Alert.alert(t('common.success'), t('account.photo_updated'));
      } catch (err) {
        Alert.alert(t('common.error'), err.message || t('auth.network_error'));
      } finally {
        setUploadingPhoto(false);
      }
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.updateProfile({ first_name: firstName, last_name: lastName, email });
      Alert.alert(t('common.success'), t('account.profile_updated'));
      navigation.goBack();
    } catch(e) {
      Alert.alert(t('common.error'), t('auth.network_error'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}><ActivityIndicator size="large" color={C.gold}/></View>;

  const initial = (firstName ? firstName[0] : (phone ? phone[phone.length - 1] : 'U')).toUpperCase();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color={C.lux900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('account.profile_details')}</Text>
        <TouchableOpacity onPress={handleSave} disabled={saving}>
          {saving ? <ActivityIndicator color={C.gold} /> : <CheckCircle2 size={24} color={C.gold} />}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
      >
        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 24, paddingBottom: Math.max(40, insets.bottom + 24) }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <View style={{ position: 'relative' }}>
              {profilePhoto ? (
                <Image source={{ uri: profilePhoto }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.initialAvatar]}>
                  <Text style={styles.initialText}>{initial}</Text>
                </View>
              )}
              <TouchableOpacity style={styles.cameraIconBtn} onPress={pickAndUploadPhoto} disabled={uploadingPhoto}>
                {uploadingPhoto ? <ActivityIndicator size="small" color="#fff" /> : <Camera size={18} color="#fff" />}
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.label}>{t('auth.first_name').toUpperCase()}</Text>
          <View style={styles.inputWrap}>
            <User size={20} color={C.gray400} />
            <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} />
          </View>
          
          <Text style={styles.label}>{t('auth.last_name').toUpperCase()}</Text>
          <View style={styles.inputWrap}>
            <User size={20} color={C.gray400} />
            <TextInput style={styles.input} value={lastName} onChangeText={setLastName} />
          </View>

          <Text style={styles.label}>{t('auth.email').toUpperCase()}</Text>
          <View style={styles.inputWrap}>
            <Mail size={20} color={C.gray400} />
            <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          </View>

          <Text style={styles.label}>{t('common.phone_number').toUpperCase()}</Text>
          <View style={[styles.inputWrap, { backgroundColor: '#F3F4F6' }]}>
            <Phone size={20} color={C.gray400} />
            <TextInput style={[styles.input, { color: C.gray400 }]} value={phone} editable={false} />
          </View>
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
  avatar: { width: 100, height: 100, borderRadius: 50 },
  initialAvatar: { backgroundColor: '#1E293B', alignItems: 'center', justifyContent: 'center' },
  initialText: { fontSize: 36, fontWeight: '700', color: C.gold },
  cameraIconBtn: { position: 'absolute', bottom: 0, right: 0, backgroundColor: C.lux900, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff' },
  label: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginBottom: 8, letterSpacing: 0.5 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 20 },
  input: { flex: 1, marginLeft: 12, fontSize: 16, color: C.lux900, fontWeight: '500' }
});
