import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';

export const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>{children}</View>
);

export const MetricCard = ({ value, label, color, bg }) => (
  <View style={[styles.metric, { backgroundColor: bg || COLORS.gray100 }]}>
    <Text style={[styles.metricValue, { color: color || COLORS.textPrimary }]}>{value}</Text>
    <Text style={styles.metricLabel}>{label}</Text>
  </View>
);

export const SectionLabel = ({ text }) => (
  <Text style={styles.sectionLabel}>{text}</Text>
);

export const PrimaryButton = ({ title, onPress, loading, color, style }) => (
  <TouchableOpacity
    style={[styles.primaryBtn, { backgroundColor: color || COLORS.primary }, style]}
    onPress={onPress}
    activeOpacity={0.85}
  >
    {loading
      ? <ActivityIndicator color={COLORS.white} size="small" />
      : <Text style={styles.primaryBtnText}>{title}</Text>}
  </TouchableOpacity>
);

export const SecondaryButton = ({ title, onPress, style }) => (
  <TouchableOpacity style={[styles.secondaryBtn, style]} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.secondaryBtnText}>{title}</Text>
  </TouchableOpacity>
);

export const Badge = ({ text, bg, color }) => (
  <View style={[styles.badge, { backgroundColor: bg || COLORS.primaryLight }]}>
    <Text style={[styles.badgeText, { color: color || COLORS.primaryDark }]}>{text}</Text>
  </View>
);

export const ProgressBar = ({ value, color, style }) => (
  <View style={[styles.progressTrack, style]}>
    <View style={[styles.progressFill, { width: `${Math.min(value, 100)}%`, backgroundColor: color || COLORS.primary }]} />
  </View>
);

export const Divider = () => <View style={styles.divider} />;

export const AIChip = () => (
  <View style={styles.aiChip}>
    <Text style={styles.aiChipText}>✦ AI</Text>
  </View>
);

export const Tag = ({ text, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.tag, selected && styles.tagSelected]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={[styles.tagText, selected && styles.tagTextSelected]}>{text}</Text>
  </TouchableOpacity>
);

export const ResultBox = ({ title, body, type }) => {
  const configs = {
    success: { bg: COLORS.tealLight, titleColor: COLORS.tealDark, bodyColor: COLORS.teal },
    warning: { bg: COLORS.amberLight, titleColor: '#633806', bodyColor: COLORS.amber },
    error: { bg: COLORS.redLight, titleColor: COLORS.red, bodyColor: '#791F1F' },
    info: { bg: COLORS.primaryLight, titleColor: COLORS.primaryDark, bodyColor: COLORS.primary },
  };
  const c = configs[type] || configs.info;
  return (
    <View style={[styles.resultBox, { backgroundColor: c.bg }]}>
      <Text style={[styles.resultTitle, { color: c.titleColor }]}>{title}</Text>
      <Text style={[styles.resultBody, { color: c.bodyColor }]}>{body}</Text>
    </View>
  );
};

export const ScreenHeader = ({ title, subtitle }) => (
  <View style={styles.screenHeader}>
    <Text style={styles.headerTitle}>{title}</Text>
    {subtitle ? <Text style={styles.headerSub}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    ...SHADOW.card,
  },
  metric: {
    flex: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  metricLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
    textTransform: 'uppercase',
  },
  primaryBtn: {
    borderRadius: RADIUS.md,
    paddingVertical: 13,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    flex: 1,
    ...SHADOW.strong,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryBtn: {
    borderRadius: RADIUS.md,
    paddingVertical: 13,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    flex: 1,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.gray100,
  },
  secondaryBtnText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  badge: {
    borderRadius: RADIUS.full,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.gray100,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 6,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  divider: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  aiChip: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.full,
    paddingVertical: 2,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  aiChipText: {
    fontSize: 10,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },
  tag: {
    borderRadius: RADIUS.full,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.gray100,
    margin: 3,
  },
  tagSelected: {
    backgroundColor: COLORS.primaryLight,
    borderColor: '#AFA9EC',
  },
  tagText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  tagTextSelected: {
    color: COLORS.primaryDark,
    fontWeight: '500',
  },
  resultBox: {
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginTop: SPACING.sm,
  },
  resultTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  resultBody: {
    fontSize: 12,
    lineHeight: 18,
  },
  screenHeader: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
