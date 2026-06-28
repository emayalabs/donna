import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useApp } from '../context/AppContext';

export default function ProfileScreen() {
  const { colors, themeName, toggleTheme, user } = useApp();

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.base100 }]} 
      contentContainerStyle={styles.scrollContainer} 
      showsVerticalScrollIndicator={false}
    >
      {/* User Profile Card */}
      <View style={[styles.profileHeaderCard, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={[styles.profileAvatar, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]}>
          <Text style={[styles.profileAvatarText, { color: colors.baseContent }]}>{user.avatarInitials}</Text>
          <View style={[styles.profileAvatarOnline, { borderColor: colors.base200 }]} />
        </View>
        <Text style={[styles.profileName, { color: colors.baseContent }]}>{user.name}</Text>
        <Text style={[styles.profileEmail, { color: colors.neutralContent }]}>{user.email}</Text>
        <View style={[styles.planBadge, { backgroundColor: `${colors.secondary}20`, borderColor: `${colors.secondary}40` }]}>
          <Text style={[styles.planBadgeText, { color: colors.secondary }]}>{user.plan}</Text>
        </View>
      </View>

      {/* Settings Options */}
      <View style={[styles.settingsGroup, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <Text style={[styles.settingsGroupTitle, { color: colors.neutralContent }]}>General Settings</Text>
        
        {/* Toggle Theme Option */}
        <TouchableOpacity style={[styles.settingsItem, { borderBottomColor: `${colors.cardBorder}40` }]} onPress={toggleTheme}>
          <View style={styles.settingsItemLeft}>
            <Ionicons name={themeName === 'dark' ? "moon-outline" : "sunny-outline"} size={20} color={colors.primary} />
            <Text style={[styles.settingsItemText, { color: colors.baseContent }]}>
              Theme: {themeName === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </Text>
          </View>
          <Ionicons name="refresh-outline" size={16} color={colors.neutralContent} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingsItem, { borderBottomColor: `${colors.cardBorder}40` }]}>
          <View style={styles.settingsItemLeft}>
            <Ionicons name="notifications-outline" size={20} color={colors.primary} />
            <Text style={[styles.settingsItemText, { color: colors.baseContent }]}>Notification Settings</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.neutralContent} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingsItem, { borderBottomColor: `${colors.cardBorder}40` }]}>
          <View style={styles.settingsItemLeft}>
            <Ionicons name="volume-medium-outline" size={20} color={colors.primary} />
            <Text style={[styles.settingsItemText, { color: colors.baseContent }]}>Voice & Audio Tone</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.neutralContent} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingsItem, { borderBottomColor: `${colors.cardBorder}40` }]}>
          <View style={styles.settingsItemLeft}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.primary} />
            <Text style={[styles.settingsItemText, { color: colors.baseContent }]}>Privacy & Access Credentials</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.neutralContent} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingsItem}>
          <View style={styles.settingsItemLeft}>
            <Ionicons name="help-circle-outline" size={20} color={colors.neutralContent} />
            <Text style={[styles.settingsItemText, { color: colors.baseContent }]}>Help Center & Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.neutralContent} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  profileHeaderCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 24,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 14,
  },
  profileAvatarText: {
    fontSize: 26,
    fontWeight: '700',
  },
  profileAvatarOnline: {
    position: 'absolute',
    bottom: 0,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 3,
  },
  profileEmail: {
    fontSize: 13,
    marginBottom: 12,
  },
  planBadge: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  planBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  settingsGroup: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  settingsGroupTitle: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsItemText: {
    fontSize: 14,
    marginLeft: 12,
    fontWeight: '500',
  },
});
