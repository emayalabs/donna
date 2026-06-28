import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';

export default function TasksScreen() {
  const { colors } = useApp();

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.base100 }]} 
      contentContainerStyle={styles.scrollContainer} 
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.baseContent }]}>Agent Tasks</Text>
        <Text style={[styles.sectionSubtitle, { color: colors.neutralContent }]}>Active processes running in the background</Text>
      </View>

      {/* Task Card 1 */}
      <View style={[styles.card, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: `${colors.statusGreen}20` }]}>
            <Text style={[styles.statusBadgeText, { color: colors.statusGreen }]}>Completed</Text>
          </View>
          <Text style={[styles.cardTime, { color: colors.neutralContent }]}>10m ago</Text>
        </View>
        <Text style={[styles.cardTitle, { color: colors.baseContent }]}>Verify waitlist email duplicates</Text>
        <Text style={[styles.cardDescription, { color: colors.neutralContent }]}>
          Checked Mongo DB collection and successfully created unique indices.
        </Text>
      </View>

      {/* Task Card 2 */}
      <View style={[styles.card, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: `${colors.primary}20` }]}>
            <Text style={[styles.statusBadgeText, { color: colors.primary }]}>In Progress</Text>
          </View>
          <Text style={[styles.cardTime, { color: colors.neutralContent }]}>Just now</Text>
        </View>
        <Text style={[styles.cardTitle, { color: colors.baseContent }]}>Draft marketing email strategy</Text>
        <Text style={[styles.cardDescription, { color: colors.neutralContent }]}>
          Generating tailored copy using LLM agent and cross-referencing competitor models.
        </Text>
      </View>

      {/* Task Card 3 */}
      <View style={[styles.card, { backgroundColor: colors.base200, borderColor: colors.cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: `${colors.statusAmber}20` }]}>
            <Text style={[styles.statusBadgeText, { color: colors.statusAmber }]}>Pending</Text>
          </View>
          <Text style={[styles.cardTime, { color: colors.neutralContent }]}>Scheduled</Text>
        </View>
        <Text style={[styles.cardTitle, { color: colors.baseContent }]}>Sync waitlist data to CRM</Text>
        <Text style={[styles.cardDescription, { color: colors.neutralContent }]}>
          Will execute once batch size reaches 50 subscribers.
        </Text>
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
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardTime: {
    fontSize: 11,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
});
