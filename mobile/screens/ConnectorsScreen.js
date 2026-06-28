import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useApp } from '../context/AppContext';

export default function ConnectorsScreen() {
  const { colors } = useApp();

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.base100 }]} 
      contentContainerStyle={styles.scrollContainer} 
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.baseContent }]}>Connectors</Text>
        <Text style={[styles.sectionSubtitle, { color: colors.neutralContent }]}>Grant Donna permissions to interact with your services</Text>
      </View>

      {/* Connector 1 */}
      <View style={[styles.connectorItem, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={[styles.connectorIconContainer, { backgroundColor: '#4285F420' }]}>
          <Ionicons name="calendar" size={24} color="#4285F4" />
        </View>
        <View style={styles.connectorInfo}>
          <Text style={[styles.connectorName, { color: colors.baseContent }]}>Google Calendar</Text>
          <Text style={[styles.connectorStatusConnected, { color: colors.statusGreen }]}>Connected</Text>
        </View>
        <TouchableOpacity style={styles.connectorSettingsButton}>
          <Ionicons name="settings-outline" size={20} color={colors.neutralContent} />
        </TouchableOpacity>
      </View>

      {/* Connector 2 */}
      <View style={[styles.connectorItem, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={[styles.connectorIconContainer, { backgroundColor: '#E01E5A20' }]}>
          <Ionicons name="chatbubbles" size={24} color="#E01E5A" />
        </View>
        <View style={styles.connectorInfo}>
          <Text style={[styles.connectorName, { color: colors.baseContent }]}>Slack Workspaces</Text>
          <Text style={[styles.connectorStatusConnected, { color: colors.statusGreen }]}>Connected</Text>
        </View>
        <TouchableOpacity style={styles.connectorSettingsButton}>
          <Ionicons name="settings-outline" size={20} color={colors.neutralContent} />
        </TouchableOpacity>
      </View>

      {/* Connector 3 */}
      <View style={[styles.connectorItem, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={[styles.connectorIconContainer, { backgroundColor: '#24292E20' }]}>
          <Ionicons name="logo-github" size={24} color={colors.baseContent} />
        </View>
        <View style={styles.connectorInfo}>
          <Text style={[styles.connectorName, { color: colors.baseContent }]}>GitHub</Text>
          <Text style={[styles.connectorStatusConnected, { color: colors.statusGreen }]}>Connected</Text>
        </View>
        <TouchableOpacity style={styles.connectorSettingsButton}>
          <Ionicons name="settings-outline" size={20} color={colors.neutralContent} />
        </TouchableOpacity>
      </View>

      {/* Connector 4 */}
      <View style={[styles.connectorItem, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={[styles.connectorIconContainer, { backgroundColor: `${colors.neutralContent}10` }]}>
          <Ionicons name="document-text" size={24} color={colors.neutralContent} />
        </View>
        <View style={styles.connectorInfo}>
          <Text style={[styles.connectorName, { color: colors.baseContent }]}>Notion Workspace</Text>
          <Text style={[styles.connectorStatusDisconnected, { color: colors.neutralContent }]}>Disconnected</Text>
        </View>
        <TouchableOpacity style={[styles.connectorConnectBtn, { backgroundColor: colors.primary }]}>
          <Text style={styles.connectorConnectBtnText}>Connect</Text>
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
  sectionHeader: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
  },
  connectorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
  },
  connectorIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  connectorInfo: {
    flex: 1,
  },
  connectorName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 3,
  },
  connectorStatusConnected: {
    fontSize: 11,
    fontWeight: '600',
  },
  connectorStatusDisconnected: {
    fontSize: 11,
    fontWeight: '500',
  },
  connectorSettingsButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectorConnectBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  connectorConnectBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
});
