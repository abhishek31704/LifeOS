import React, { useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, MetricCard, SectionLabel, PrimaryButton, SecondaryButton,
  Badge, ProgressBar, Divider, Tag, ResultBox, ScreenHeader,
} from '../components/UI';
import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';

const SYMPTOMS = [
  'Headache', 'Fever', 'Fatigue', 'Cough', 'Nausea',
  'Back pain', 'Dizziness', 'Chest pain', 'Sore throat',
  'Runny nose', 'Body ache', 'Shortness of breath',
];

const VITALS = [
  { value: '98', label: 'Heart rate', unit: 'bpm', color: COLORS.teal, bg: COLORS.tealLight },
  { value: '36.6', label: 'Temp', unit: '°C', color: COLORS.textPrimary, bg: COLORS.gray100 },
  { value: '120/80', label: 'Blood pressure', unit: 'mmHg', color: COLORS.blue, bg: COLORS.blueLight },
];

const MEDICATIONS = [
  { name: 'Vitamin D3', dose: '1000 IU', time: '8:00 AM', due: 'Due in 2h', status: 'warning' },
  { name: 'Omega-3', dose: '500mg', time: '1:00 PM', due: 'Upcoming', status: 'info' },
  { name: 'Magnesium', dose: '200mg', time: '9:00 PM', due: 'Tonight', status: 'info' },
];

const APPOINTMENTS = [
  { doctor: 'Dr. Sharma', specialty: 'General Physician', time: 'Today 3:00 PM', available: true },
  { doctor: 'Dr. Patel', specialty: 'Cardiologist', time: 'Tomorrow 11:00 AM', available: true },
];

export default function HealthScreen() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('checker');

  const toggleSymptom = (s) => {
    setSelectedSymptoms(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );
  };

  const analyzeSymptoms = async () => {
    const allSymptoms = [...selectedSymptoms, customSymptom].filter(Boolean);
    if (!allSymptoms.length) {
      Alert.alert('Select symptoms', 'Please select or type at least one symptom.');
      return;
    }
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 1800));

    const severe = allSymptoms.some(s =>
      ['chest pain', 'shortness of breath'].includes(s.toLowerCase())
    );
    const moderate = allSymptoms.length >= 4;

    if (severe) {
      setResult({
        type: 'error',
        title: 'Urgent attention recommended',
        body: `Chest pain or breathing difficulty detected. Please seek emergency care immediately or call 112. Do not delay — these symptoms can indicate a serious cardiac or respiratory condition.`,
      });
    } else if (moderate) {
      setResult({
        type: 'warning',
        title: 'Moderate symptoms detected',
        body: `${allSymptoms.length} symptoms reported (${allSymptoms.join(', ')}). This may indicate a viral infection or flu. Rest, stay hydrated, and monitor for 24–48 hours. Consider booking a teleconsultation if symptoms worsen.`,
      });
    } else {
      setResult({
        type: 'success',
        title: 'Low severity — monitor at home',
        body: `Symptoms: ${allSymptoms.join(', ')}. Likely a mild condition. Drink plenty of fluids, rest, and take paracetamol if needed. Consult a doctor if no improvement in 3 days.`,
      });
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Health" subtitle="AI-powered symptom checker & tracker" />
      <View style={styles.tabRow}>
        {['checker', 'vitals', 'meds', 'appointments'].map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tabPill, tab === t && styles.tabPillActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {tab === 'checker' && (
            <>
              <SectionLabel text="Select your symptoms" />
              <View style={styles.tagWrap}>
                {SYMPTOMS.map(s => (
                  <Tag
                    key={s}
                    text={s}
                    selected={selectedSymptoms.includes(s)}
                    onPress={() => toggleSymptom(s)}
                  />
                ))}
              </View>
              <SectionLabel text="Or describe in your words" />
              <TextInput
                style={styles.input}
                placeholder="e.g. pain behind eyes, feeling cold..."
                placeholderTextColor={COLORS.textTertiary}
                value={customSymptom}
                onChangeText={setCustomSymptom}
                multiline
              />
              <View style={styles.btnRow}>
                <PrimaryButton
                  title={loading ? 'Analyzing...' : '✦ Analyze with AI'}
                  onPress={analyzeSymptoms}
                  loading={loading}
                />
              </View>
              {result && (
                <ResultBox type={result.type} title={result.title} body={result.body} />
              )}
              <Divider />
              <SectionLabel text="Quick actions" />
              <Card style={styles.actionCard}>
                <View style={styles.actionRow}>
                  <View style={[styles.actionIcon, { backgroundColor: COLORS.tealLight }]}>
                    <Ionicons name="videocam-outline" size={20} color={COLORS.teal} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actionTitle}>Book teleconsultation</Text>
                    <Text style={styles.actionSub}>Next available: today 3:00 PM</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
                </View>
              </Card>
              <Card style={styles.actionCard}>
                <View style={styles.actionRow}>
                  <View style={[styles.actionIcon, { backgroundColor: COLORS.blueLight }]}>
                    <Ionicons name="location-outline" size={20} color={COLORS.blue} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actionTitle}>Nearest hospital</Text>
                    <Text style={styles.actionSub}>City General Hospital — 1.2 km</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
                </View>
              </Card>
            </>
          )}

          {tab === 'vitals' && (
            <>
              <SectionLabel text="Current vitals" />
              <View style={styles.metricsRow}>
                {VITALS.map(v => (
                  <MetricCard key={v.label} value={v.value} label={v.label} color={v.color} bg={v.bg} />
                ))}
              </View>
              <Divider />
              <SectionLabel text="Health score" />
              <Card>
                <Text style={styles.scoreText}>82 / 100</Text>
                <Text style={styles.scoreSub}>Good — Keep it up!</Text>
                <ProgressBar value={82} color={COLORS.teal} style={{ marginTop: 10 }} />
                {[
                  { label: 'Sleep', pct: 78, color: COLORS.primary },
                  { label: 'Activity', pct: 65, color: COLORS.teal },
                  { label: 'Nutrition', pct: 90, color: COLORS.green },
                  { label: 'Stress', pct: 55, color: COLORS.amber },
                ].map(item => (
                  <View key={item.label} style={{ marginTop: 10 }}>
                    <View style={styles.progressLabelRow}>
                      <Text style={styles.progressLabel}>{item.label}</Text>
                      <Text style={styles.progressPct}>{item.pct}%</Text>
                    </View>
                    <ProgressBar value={item.pct} color={item.color} />
                  </View>
                ))}
              </Card>
              <SectionLabel text="Weekly trend" />
              <Card>
                <Text style={styles.trendTitle}>Heart rate (avg this week)</Text>
                <View style={styles.trendBars}>
                  {[72, 75, 68, 80, 74, 71, 76].map((v, i) => (
                    <View key={i} style={styles.trendBar}>
                      <View style={[styles.trendFill, { height: v - 50, backgroundColor: COLORS.primary }]} />
                      <Text style={styles.trendDay}>{['M','T','W','T','F','S','S'][i]}</Text>
                    </View>
                  ))}
                </View>
              </Card>
            </>
          )}

          {tab === 'meds' && (
            <>
              <SectionLabel text="Today's medications" />
              {MEDICATIONS.map((med, i) => (
                <Card key={i} style={styles.medCard}>
                  <View style={styles.actionRow}>
                    <View style={[styles.actionIcon, {
                      backgroundColor: med.status === 'warning' ? COLORS.amberLight : COLORS.blueLight
                    }]}>
                      <Ionicons name="medical-outline" size={18}
                        color={med.status === 'warning' ? COLORS.amber : COLORS.blue} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.actionTitle}>{med.name}</Text>
                      <Text style={styles.actionSub}>{med.dose} · {med.time}</Text>
                    </View>
                    <Badge
                      text={med.due}
                      bg={med.status === 'warning' ? COLORS.amberLight : COLORS.blueLight}
                      color={med.status === 'warning' ? '#633806' : COLORS.blue}
                    />
                  </View>
                </Card>
              ))}
              <PrimaryButton title="+ Add medication" onPress={() => {}} color={COLORS.teal} />
            </>
          )}

          {tab === 'appointments' && (
            <>
              <SectionLabel text="Upcoming appointments" />
              {APPOINTMENTS.map((apt, i) => (
                <Card key={i}>
                  <View style={styles.actionRow}>
                    <View style={[styles.docAvatar]}>
                      <Text style={styles.docAvatarText}>{apt.doctor.split(' ').map(w => w[0]).join('')}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.actionTitle}>{apt.doctor}</Text>
                      <Text style={styles.actionSub}>{apt.specialty}</Text>
                      <Badge text={apt.time} bg={COLORS.tealLight} color={COLORS.tealDark} />
                    </View>
                  </View>
                  <View style={styles.btnRow}>
                    <PrimaryButton title="Join video call" onPress={() => {}} color={COLORS.teal} />
                    <SecondaryButton title="Reschedule" onPress={() => {}} />
                  </View>
                </Card>
              ))}
              <SecondaryButton title="Book new appointment" onPress={() => {}} />
            </>
          )}

          <View style={{ height: 30 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  content: { padding: SPACING.lg },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
    gap: 6,
  },
  tabPill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.gray100,
  },
  tabPillActive: { backgroundColor: COLORS.primaryLight },
  tabText: { fontSize: 12, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.primaryDark, fontWeight: '600' },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: SPACING.md,
  },
  btnRow: { flexDirection: 'row', gap: 8, marginBottom: SPACING.sm },
  metricsRow: { flexDirection: 'row', marginBottom: SPACING.md },
  actionCard: { padding: SPACING.md, marginBottom: SPACING.sm },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  actionIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionTitle: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  actionSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
  scoreText: { fontSize: 32, fontWeight: '700', color: COLORS.teal },
  scoreSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPct: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary },
  trendTitle: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 },
  trendBars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 60 },
  trendBar: { alignItems: 'center', gap: 4 },
  trendFill: { width: 28, borderRadius: 4 },
  trendDay: { fontSize: 10, color: COLORS.textTertiary },
  medCard: { padding: SPACING.md, marginBottom: SPACING.sm },
  docAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  docAvatarText: { fontSize: 14, fontWeight: '600', color: COLORS.primaryDark },
});
