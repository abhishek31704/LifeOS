import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, MetricCard, SectionLabel, PrimaryButton, SecondaryButton,
  Badge, ProgressBar, Divider, ResultBox, ScreenHeader,
} from '../components/UI';
import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';

const DIET_TYPES = ['Balanced', 'Vegetarian', 'Vegan', 'Keto', 'High Protein', 'Diabetic-friendly', 'Mediterranean'];

const MEAL_PLANS = {
  'Balanced': {
    breakfast: { name: 'Greek yogurt + berries + granola', cal: 320, protein: 18, carbs: 42, fat: 8 },
    lunch: { name: 'Quinoa bowl + grilled salmon + avocado', cal: 560, protein: 38, carbs: 48, fat: 18 },
    dinner: { name: 'Stir-fry vegetables + brown rice + tofu', cal: 480, protein: 22, carbs: 68, fat: 10 },
    snack: { name: 'Apple + almond butter', cal: 190, protein: 5, carbs: 24, fat: 9 },
  },
  'Vegetarian': {
    breakfast: { name: 'Smoothie bowl + chia seeds + banana', cal: 310, protein: 12, carbs: 58, fat: 6 },
    lunch: { name: 'Lentil soup + sourdough bread', cal: 490, protein: 24, carbs: 72, fat: 8 },
    dinner: { name: 'Paneer tikka + whole wheat roti + salad', cal: 550, protein: 28, carbs: 54, fat: 20 },
    snack: { name: 'Hummus + carrot sticks', cal: 120, protein: 5, carbs: 15, fat: 5 },
  },
  'Vegan': {
    breakfast: { name: 'Oats + almond milk + chia + mango', cal: 280, protein: 8, carbs: 52, fat: 6 },
    lunch: { name: 'Falafel wrap + tahini + tabbouleh', cal: 470, protein: 16, carbs: 64, fat: 14 },
    dinner: { name: 'Tofu stir-fry + soba noodles + edamame', cal: 510, protein: 26, carbs: 62, fat: 12 },
    snack: { name: 'Dates + walnuts + dark chocolate', cal: 210, protein: 4, carbs: 28, fat: 10 },
  },
  'Keto': {
    breakfast: { name: 'Scrambled eggs + avocado + bacon', cal: 450, protein: 28, carbs: 4, fat: 36 },
    lunch: { name: 'Caesar salad + grilled chicken + parmesan', cal: 520, protein: 42, carbs: 6, fat: 32 },
    dinner: { name: 'Ribeye steak + roasted broccoli + butter', cal: 680, protein: 52, carbs: 8, fat: 46 },
    snack: { name: 'Cheese cubes + mixed nuts', cal: 220, protein: 12, carbs: 4, fat: 18 },
  },
  'High Protein': {
    breakfast: { name: '4-egg omelette + cottage cheese + spinach', cal: 480, protein: 48, carbs: 8, fat: 24 },
    lunch: { name: 'Chicken breast + sweet potato + green beans', cal: 590, protein: 52, carbs: 42, fat: 10 },
    dinner: { name: 'Tuna steak + quinoa + asparagus', cal: 520, protein: 56, carbs: 38, fat: 10 },
    snack: { name: 'Whey protein shake + banana', cal: 250, protein: 30, carbs: 28, fat: 3 },
  },
  'Diabetic-friendly': {
    breakfast: { name: 'Steel-cut oats + cinnamon + blueberries', cal: 290, protein: 10, carbs: 52, fat: 4 },
    lunch: { name: 'Grilled fish + mixed salad + olive oil', cal: 430, protein: 36, carbs: 18, fat: 22 },
    dinner: { name: 'Turkey stew + lentils + roasted veggies', cal: 500, protein: 38, carbs: 44, fat: 12 },
    snack: { name: 'Celery + peanut butter (1 tbsp)', cal: 110, protein: 4, carbs: 6, fat: 8 },
  },
  'Mediterranean': {
    breakfast: { name: 'Whole grain toast + feta + tomato + olive oil', cal: 340, protein: 14, carbs: 42, fat: 14 },
    lunch: { name: 'Grilled octopus + Greek salad + pita', cal: 520, protein: 32, carbs: 48, fat: 18 },
    dinner: { name: 'Lamb souvlaki + tzatziki + roasted peppers', cal: 580, protein: 42, carbs: 36, fat: 24 },
    snack: { name: 'Olives + walnuts + fresh fruit', cal: 180, protein: 4, carbs: 20, fat: 10 },
  },
};

const FOOD_LOG = [
  { meal: 'Breakfast', name: 'Oat porridge + banana', cal: 380, protein: 12, time: '7:30 AM' },
  { meal: 'Lunch', name: 'Grilled chicken salad', cal: 520, protein: 42, time: '12:45 PM' },
  { meal: 'Snack', name: 'Greek yogurt', cal: 120, protein: 10, time: '3:00 PM' },
];

const RECIPES = [
  { name: 'Overnight oats', time: '5 min', cal: 320, difficulty: 'Easy', tag: 'Breakfast' },
  { name: 'One-pan salmon', time: '20 min', cal: 480, difficulty: 'Easy', tag: 'Dinner' },
  { name: 'Chickpea curry', time: '35 min', cal: 520, difficulty: 'Medium', tag: 'Lunch' },
  { name: 'Avocado toast', time: '8 min', cal: 290, difficulty: 'Easy', tag: 'Breakfast' },
];

export default function FoodScreen() {
  const [tab, setTab] = useState('planner');
  const [selectedDiet, setSelectedDiet] = useState('Balanced');
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [groceryItems, setGroceryItems] = useState([
    { name: 'Greek yogurt', qty: '500g', checked: false },
    { name: 'Salmon fillet', qty: '300g', checked: true },
    { name: 'Quinoa', qty: '1 cup', checked: false },
    { name: 'Avocado', qty: '2 pcs', checked: true },
    { name: 'Mixed berries', qty: '250g', checked: false },
  ]);

  const totalCal = FOOD_LOG.reduce((a, b) => a + b.cal, 0);
  const totalProtein = FOOD_LOG.reduce((a, b) => a + b.protein, 0);
  const goalCal = 2000;

  const generatePlan = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setGeneratedPlan(MEAL_PLANS[selectedDiet] || MEAL_PLANS['Balanced']);
    setLoading(false);
  };

  const toggleGrocery = (i) => {
    setGroceryItems(prev => prev.map((item, idx) =>
      idx === i ? { ...item, checked: !item.checked } : item
    ));
  };

  const planTotal = generatedPlan
    ? Object.values(generatedPlan).reduce((a, m) => a + m.cal, 0)
    : 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Food & Nutrition" subtitle="AI meal planner + tracker" />
      <View style={styles.tabRow}>
        {['planner', 'tracker', 'recipes', 'grocery'].map(t => (
          <TouchableOpacity
            key={t} style={[styles.tabPill, tab === t && styles.tabPillActive]}
            onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {tab === 'planner' && (
            <>
              <SectionLabel text="Choose your diet type" />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', gap: 8, paddingVertical: 4 }}>
                  {DIET_TYPES.map(d => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.dietPill, selectedDiet === d && styles.dietPillActive]}
                      onPress={() => { setSelectedDiet(d); setGeneratedPlan(null); }}>
                      <Text style={[styles.dietText, selectedDiet === d && styles.dietTextActive]}>{d}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
              <PrimaryButton
                title={loading ? 'Generating...' : `✦ Generate ${selectedDiet} plan`}
                onPress={generatePlan}
                loading={loading}
                color={COLORS.teal}
              />
              {generatedPlan && (
                <>
                  <View style={styles.planSummary}>
                    <Text style={styles.planTotal}>{planTotal} kcal</Text>
                    <Text style={styles.planSub}>Full day · {selectedDiet}</Text>
                  </View>
                  {Object.entries(generatedPlan).map(([mealTime, meal]) => (
                    <Card key={mealTime}>
                      <View style={styles.mealHeader}>
                        <View style={[styles.mealDot, { backgroundColor: mealDotColor(mealTime) }]} />
                        <Text style={styles.mealTime}>{mealTime.charAt(0).toUpperCase() + mealTime.slice(1)}</Text>
                        <Text style={styles.mealCal}>{meal.cal} kcal</Text>
                      </View>
                      <Text style={styles.mealName}>{meal.name}</Text>
                      <View style={styles.macroRow}>
                        <MacroPill label="Protein" value={`${meal.protein}g`} color={COLORS.teal} />
                        <MacroPill label="Carbs" value={`${meal.carbs}g`} color={COLORS.blue} />
                        <MacroPill label="Fat" value={`${meal.fat}g`} color={COLORS.amber} />
                      </View>
                    </Card>
                  ))}
                </>
              )}
            </>
          )}

          {tab === 'tracker' && (
            <>
              <SectionLabel text="Today's intake" />
              <View style={styles.metricsRow}>
                <MetricCard value={totalCal} label="Calories" color={COLORS.coral} bg={COLORS.coralLight} />
                <MetricCard value={`${totalProtein}g`} label="Protein" color={COLORS.teal} bg={COLORS.tealLight} />
                <MetricCard value={goalCal - totalCal} label="Remaining" color={COLORS.blue} bg={COLORS.blueLight} />
              </View>
              <View style={{ marginBottom: 16 }}>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progressLabel}>Daily goal: {goalCal} kcal</Text>
                  <Text style={styles.progressPct}>{Math.round((totalCal / goalCal) * 100)}%</Text>
                </View>
                <ProgressBar value={(totalCal / goalCal) * 100} color={COLORS.teal} />
              </View>
              <SectionLabel text="Food log" />
              {FOOD_LOG.map((item, i) => (
                <Card key={i} style={{ padding: 12, marginBottom: 8 }}>
                  <View style={styles.actionRow}>
                    <View style={[styles.mealIcon, { backgroundColor: mealIconBg(item.meal) }]}>
                      <Ionicons name={mealIconName(item.meal)} size={16} color={mealIconColor(item.meal)} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.actionTitle}>{item.name}</Text>
                      <Text style={styles.actionSub}>{item.meal} · {item.time}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.calText}>{item.cal}</Text>
                      <Text style={styles.calUnit}>kcal</Text>
                    </View>
                  </View>
                </Card>
              ))}
              <SecondaryButton title="+ Log food" onPress={() => {}} />
            </>
          )}

          {tab === 'recipes' && (
            <>
              <SectionLabel text="Quick recipes for you" />
              {RECIPES.map((r, i) => (
                <Card key={i} style={{ marginBottom: 10 }}>
                  <View style={styles.recipeRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.recipeName}>{r.name}</Text>
                      <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                        <Text style={styles.recipeMeta}>⏱ {r.time}</Text>
                        <Text style={styles.recipeMeta}>🔥 {r.cal} kcal</Text>
                      </View>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 4 }}>
                      <Badge text={r.tag} bg={COLORS.tealLight} color={COLORS.tealDark} />
                      <Badge
                        text={r.difficulty}
                        bg={r.difficulty === 'Easy' ? COLORS.greenLight : COLORS.amberLight}
                        color={r.difficulty === 'Easy' ? COLORS.green : COLORS.amber}
                      />
                    </View>
                  </View>
                  <TouchableOpacity style={styles.viewRecipeBtn}>
                    <Text style={styles.viewRecipeText}>View full recipe →</Text>
                  </TouchableOpacity>
                </Card>
              ))}
            </>
          )}

          {tab === 'grocery' && (
            <>
              <SectionLabel text="Shopping list" />
              <Card>
                {groceryItems.map((item, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.groceryItem, i < groceryItems.length - 1 && styles.groceryBorder]}
                    onPress={() => toggleGrocery(i)}>
                    <View style={[styles.checkBox, item.checked && styles.checkBoxDone]}>
                      {item.checked && <Ionicons name="checkmark" size={12} color={COLORS.white} />}
                    </View>
                    <Text style={[styles.groceryName, item.checked && styles.groceryDone]}>{item.name}</Text>
                    <Text style={styles.groceryQty}>{item.qty}</Text>
                  </TouchableOpacity>
                ))}
              </Card>
              <PrimaryButton title="+ Add item" onPress={() => {}} color={COLORS.teal} />
            </>
          )}

          <View style={{ height: 30 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MacroPill = ({ label, value, color }) => (
  <View style={{ alignItems: 'center' }}>
    <Text style={{ fontSize: 13, fontWeight: '600', color }}>{value}</Text>
    <Text style={{ fontSize: 10, color: COLORS.textTertiary }}>{label}</Text>
  </View>
);

const mealDotColor = (m) => ({ breakfast: COLORS.amber, lunch: COLORS.teal, dinner: COLORS.primary, snack: COLORS.coral }[m] || COLORS.gray400);
const mealIconBg = (m) => ({ Breakfast: COLORS.amberLight, Lunch: COLORS.tealLight, Dinner: COLORS.primaryLight, Snack: COLORS.coralLight }[m] || COLORS.gray100);
const mealIconColor = (m) => ({ Breakfast: COLORS.amber, Lunch: COLORS.teal, Dinner: COLORS.primary, Snack: COLORS.coral }[m] || COLORS.gray400);
const mealIconName = (m) => ({ Breakfast: 'sunny-outline', Lunch: 'restaurant-outline', Dinner: 'moon-outline', Snack: 'nutrition-outline' }[m] || 'restaurant-outline');

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  tabRow: { flexDirection: 'row', paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm, gap: 6 },
  tabPill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: RADIUS.full, backgroundColor: COLORS.gray100 },
  tabPillActive: { backgroundColor: COLORS.tealLight },
  tabText: { fontSize: 12, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.tealDark, fontWeight: '600' },
  dietPill: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: RADIUS.full, backgroundColor: COLORS.gray100, borderWidth: 0.5, borderColor: COLORS.border },
  dietPillActive: { backgroundColor: COLORS.tealLight, borderColor: '#5DCAA5' },
  dietText: { fontSize: 13, color: COLORS.textSecondary },
  dietTextActive: { color: COLORS.tealDark, fontWeight: '600' },
  planSummary: { alignItems: 'center', paddingVertical: 16 },
  planTotal: { fontSize: 32, fontWeight: '700', color: COLORS.teal },
  planSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  mealHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  mealDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  mealTime: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, flex: 1, textTransform: 'uppercase' },
  mealCal: { fontSize: 13, fontWeight: '500', color: COLORS.textPrimary },
  mealName: { fontSize: 14, color: COLORS.textPrimary, marginBottom: 10, lineHeight: 20 },
  macroRow: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 0.5, borderTopColor: COLORS.border, paddingTop: 10 },
  metricsRow: { flexDirection: 'row', marginBottom: 16 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPct: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  actionTitle: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  actionSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
  mealIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  calText: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  calUnit: { fontSize: 10, color: COLORS.textTertiary },
  recipeRow: { flexDirection: 'row', alignItems: 'flex-start' },
  recipeName: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  recipeMeta: { fontSize: 12, color: COLORS.textSecondary },
  viewRecipeBtn: { marginTop: 10, paddingTop: 10, borderTopWidth: 0.5, borderTopColor: COLORS.border },
  viewRecipeText: { fontSize: 13, color: COLORS.teal, fontWeight: '500' },
  groceryItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  groceryBorder: { borderBottomWidth: 0.5, borderBottomColor: COLORS.border },
  checkBox: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  checkBoxDone: { backgroundColor: COLORS.teal, borderColor: COLORS.teal },
  groceryName: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  groceryDone: { textDecorationLine: 'line-through', color: COLORS.textTertiary },
  groceryQty: { fontSize: 12, color: COLORS.textSecondary },
});
