import React, { useEffect, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius } from '../theme';
import { useShell } from '../context/ShellContext';
import { GlassButton } from '../components/GlassButton';
import { Field } from '../components/Field';
import { Reveal } from '../components/Reveal';
import { plans, years } from '../data/mock';
import { playFeedback } from '../utils/feedback';

const QUOTES = [
  'Every great doctor was once a student who refused to quit on the hard days.',
  'Practicals are won in the weeks nobody is watching. Start today.',
  'Spot it. Name it. Explain it. Repeat until it is second nature.',
];

function Shell({ children, scroll = true }: { children: React.ReactNode; scroll?: boolean }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={[colors.purple[100], 'transparent']} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 380, opacity: 0.7 }} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }} keyboardShouldPersistTaps="handled">
            <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center' }}>{children}</View>
          </ScrollView>
        ) : (
          children
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

function Logo({ size = 84 }: { size?: number }) {
  return (
    <LinearGradient colors={['#C4B5FD', '#7C3AED', '#4C1D95']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: size, height: size, borderRadius: size * 0.3, alignItems: 'center', justifyContent: 'center', shadowColor: '#7C3AED', shadowOpacity: 0.5, shadowRadius: 26, shadowOffset: { width: 0, height: 12 }, elevation: 16 }}>
      <Ionicons name="medkit" size={size * 0.5} color="#fff" />
    </LinearGradient>
  );
}

/* ------------------------------ splash ------------------------------ */
export function SplashScreen() {
  const { setStage } = useShell();
  const { colors } = useTheme();
  const s = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(s, { toValue: 1, useNativeDriver: true, damping: 10, stiffness: 90 }).start();
    const t = setTimeout(() => setStage('welcome'), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
      <Animated.View style={{ alignItems: 'center', opacity: s, transform: [{ scale: s.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }}>
        <Logo size={96} />
        <Text style={[styles.brand, { color: colors.navy }]}>MBBS Study</Text>
        <Text style={[styles.tag, { color: colors.muted }]}>Practical exam prep · 1st to 4th year</Text>
      </Animated.View>
    </View>
  );
}

/* ------------------------------ welcome ----------------------------- */
export function WelcomeScreen() {
  const { colors } = useTheme();
  const { setStage } = useShell();
  const quote = QUOTES[new Date().getDate() % QUOTES.length];
  return (
    <Shell>
      <Reveal><View style={{ alignItems: 'center' }}><Logo /></View></Reveal>
      <Reveal delay={120}><Text style={[styles.h1, { color: colors.navy, textAlign: 'center', marginTop: 24 }]}>Ace your MBBS practicals</Text></Reveal>
      <Reveal delay={220}>
        <View style={[styles.quoteCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <Ionicons name="chatbox-ellipses" size={20} color={colors.purple[400]} />
          <Text style={[styles.quote, { color: colors.navy }]}>{quote}</Text>
        </View>
      </Reveal>
      <Reveal delay={320}>
        <View style={styles.pillRow}>
          {['Spotters', 'OSCE', 'Instruments', 'X-rays'].map((t) => (
            <View key={t} style={[styles.pill, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
              <Text style={[styles.pillText, { color: colors.purple[700] }]}>{t}</Text>
            </View>
          ))}
        </View>
      </Reveal>
      <Reveal delay={420}>
        <GlassButton label="Let’s get started" icon="arrow-forward" variant="primary" fullWidth onPress={() => setStage('register')} style={{ marginTop: 26 }} />
        <TouchableOpacity onPress={() => setStage('login')} style={{ alignSelf: 'center', marginTop: 18, padding: 8 }}>
          <Text style={[styles.link, { color: colors.muted }]}>Already registered? <Text style={{ color: colors.purple[600], fontFamily: fonts.headingBold }}>Sign in</Text></Text>
        </TouchableOpacity>
      </Reveal>
    </Shell>
  );
}

/* ----------------------------- register ----------------------------- */
const STEPS = ['About you', 'College', 'Verify', 'Secure'];

function passwordScore(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export function RegisterScreen() {
  const { colors } = useTheme();
  const { setStage, updateUser } = useShell();
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    name: '', age: '', sex: '', college: '', batch: '', joined: '', yearId: '', phone: '', phoneOtp: '', email: '', emailOtp: '', userId: '', password: '', bio: true,
  });
  const [sent, setSent] = useState({ phone: false, email: false });
  const [ok, setOk] = useState({ phone: false, email: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (v: any) => setF((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (f.name.trim().length < 2) e.name = 'Enter your full name';
      if (!/^\d{2}$/.test(f.age) || +f.age < 16) e.age = 'Enter a valid age';
      if (!f.sex) e.sex = 'Select one';
    }
    if (step === 1) {
      if (f.college.trim().length < 3) e.college = 'Enter your college name';
      if (!/^\d{4}$/.test(f.joined)) e.joined = 'Year of joining MBBS (e.g. 2024)';
      if (!f.yearId) e.yearId = 'Select your current year';
      if (!f.batch.trim()) e.batch = 'Enter your batch';
    }
    if (step === 2) {
      if (!ok.phone) e.phone = 'Verify your mobile number';
      if (!ok.email) e.email = 'Verify your email';
    }
    if (step === 3) {
      if (f.userId.length < 4) e.userId = 'At least 4 characters';
      if (passwordScore(f.password) < 3 || !/[^A-Za-z0-9]/.test(f.password)) e.password = '8+ chars with upper, lower, number and a special character';
    }
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) { playFeedback('error'); return; }
    playFeedback('tap');
    if (step < 3) setStep(step + 1);
    else {
      updateUser({ name: f.name.trim(), phone: `+91 ${f.phone}`, email: f.email, college: f.college, batch: `${f.batch} Batch`, yearId: f.yearId });
      setStage('plans');
    }
  };

  const score = passwordScore(f.password);
  const meter = ['#EF4444', '#EF4444', '#F59E0B', '#22C55E', '#16A34A'][score];

  const Chip = ({ active, label, onPress }: any) => (
    <TouchableOpacity onPress={() => { playFeedback('tap'); onPress(); }} style={[styles.choice, { backgroundColor: active ? colors.purple[500] : colors.cardAlt, borderColor: active ? colors.purple[500] : colors.border }]}>
      <Text style={[styles.choiceText, { color: active ? '#fff' : colors.navy }]}>{label}</Text>
    </TouchableOpacity>
  );

  const OtpRow = ({ kind, label }: { kind: 'phone' | 'email'; label: string }) => (
    <View>
      <Field
        label={label}
        icon={kind === 'phone' ? 'call-outline' : 'mail-outline'}
        value={kind === 'phone' ? f.phone : f.email}
        onChangeText={(v) => set(kind)(kind === 'phone' ? v.replace(/\D/g, '').slice(0, 10) : v)}
        keyboardType={kind === 'phone' ? 'number-pad' : 'email-address'}
        autoCapitalize="none"
        placeholder={kind === 'phone' ? '10-digit mobile number' : 'you@college.edu'}
        error={err[kind]}
        editable={!ok[kind]}
        right={
          ok[kind] ? <Ionicons name="checkmark-circle" size={20} color="#16A34A" /> : (
            <TouchableOpacity
              onPress={() => {
                const valid = kind === 'phone' ? f.phone.length === 10 : /\S+@\S+\.\S+/.test(f.email);
                if (!valid) { setErr({ [kind]: kind === 'phone' ? 'Enter 10 digits' : 'Enter a valid email' }); return; }
                setErr({}); playFeedback('success'); setSent((s) => ({ ...s, [kind]: true }));
              }}
            >
              <Text style={{ fontFamily: fonts.headingBold, fontSize: 12, color: colors.purple[600] }}>{sent[kind] ? 'Resend' : 'Send OTP'}</Text>
            </TouchableOpacity>
          )
        }
      />
      {sent[kind] && !ok[kind] && (
        <Field
          label={`Enter OTP  ·  demo code 123456`}
          icon="keypad-outline"
          value={kind === 'phone' ? f.phoneOtp : f.emailOtp}
          onChangeText={(v) => {
            const d = v.replace(/\D/g, '').slice(0, 6);
            set(kind === 'phone' ? 'phoneOtp' : 'emailOtp')(d);
            if (d === '123456') { playFeedback('success'); setOk((o) => ({ ...o, [kind]: true })); }
          }}
          keyboardType="number-pad"
          placeholder="6-digit code"
        />
      )}
    </View>
  );

  return (
    <Shell>
      <View style={styles.regHead}>
        <TouchableOpacity onPress={() => (step === 0 ? setStage('welcome') : setStep(step - 1))} style={[styles.back, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
          <Ionicons name="arrow-back" size={19} color={colors.navy} />
        </TouchableOpacity>
        <Text style={[styles.stepTitle, { color: colors.navy }]}>Create your account</Text>
      </View>

      <View style={styles.progress}>
        {STEPS.map((s, i) => (
          <View key={s} style={{ flex: 1 }}>
            <View style={[styles.bar, { backgroundColor: i <= step ? colors.purple[500] : colors.border }]} />
            <Text style={[styles.stepLabel, { color: i <= step ? colors.purple[700] : colors.muted }]}>{s}</Text>
          </View>
        ))}
      </View>

      <Reveal key={step}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          {step === 0 && (
            <>
              <Field label="Full name" icon="person-outline" value={f.name} onChangeText={set('name')} placeholder="Dr. in the making" error={err.name} />
              <Field label="Age" icon="calendar-outline" value={f.age} onChangeText={(v) => set('age')(v.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" placeholder="21" error={err.age} />
              <Text style={[styles.sub, { color: colors.muted }]}>Sex</Text>
              <View style={styles.choices}>
                {['Male', 'Female', 'Other'].map((x) => <Chip key={x} label={x} active={f.sex === x} onPress={() => set('sex')(x)} />)}
              </View>
              {!!err.sex && <Text style={[styles.errText, { color: colors.danger }]}>{err.sex}</Text>}
            </>
          )}
          {step === 1 && (
            <>
              <Field label="College" icon="school-outline" value={f.college} onChangeText={set('college')} placeholder="Your medical college" error={err.college} />
              <Field label="Batch" icon="people-outline" value={f.batch} onChangeText={set('batch')} placeholder="e.g. 2024" error={err.batch} />
              <Field label="Year of joining MBBS" icon="time-outline" value={f.joined} onChangeText={(v) => set('joined')(v.replace(/\D/g, '').slice(0, 4))} keyboardType="number-pad" placeholder="2024" error={err.joined} />
              <Text style={[styles.sub, { color: colors.muted }]}>Current year (you can switch later)</Text>
              <View style={styles.choices}>
                {years.map((y) => <Chip key={y.id} label={y.name} active={f.yearId === y.id} onPress={() => set('yearId')(y.id)} />)}
              </View>
              {!!err.yearId && <Text style={[styles.errText, { color: colors.danger }]}>{err.yearId}</Text>}
            </>
          )}
          {step === 2 && (
            <>
              <OtpRow kind="phone" label="Mobile number" />
              <OtpRow kind="email" label="Email address" />
            </>
          )}
          {step === 3 && (
            <>
              <Field label="User ID" icon="at-outline" value={f.userId} onChangeText={(v) => set('userId')(v.replace(/\s/g, ''))} autoCapitalize="none" placeholder="Choose a user ID" error={err.userId} />
              <Field label="Password" icon="lock-closed-outline" value={f.password} onChangeText={set('password')} secureTextEntry placeholder="Use special characters" error={err.password} />
              <View style={styles.meterRow}>
                {[0, 1, 2, 3].map((i) => <View key={i} style={[styles.meter, { backgroundColor: i < score ? meter : colors.border }]} />)}
                <Text style={[styles.meterText, { color: colors.muted }]}>{['', 'Weak', 'Okay', 'Good', 'Strong'][score]}</Text>
              </View>
              <TouchableOpacity activeOpacity={0.85} onPress={() => set('bio')(!f.bio)} style={[styles.bio, { backgroundColor: colors.cardAlt, borderColor: f.bio ? colors.purple[400] : colors.border }]}>
                <Ionicons name="finger-print" size={26} color={colors.purple[600]} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.bioTitle, { color: colors.navy }]}>Enable fingerprint / Face ID</Text>
                  <Text style={[styles.bioSub, { color: colors.muted }]}>Sign in faster next time</Text>
                </View>
                <Ionicons name={f.bio ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={f.bio ? colors.purple[500] : colors.muted} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </Reveal>

      <GlassButton label={step === 3 ? 'Create account' : 'Continue'} icon={step === 3 ? 'checkmark' : 'arrow-forward'} variant="primary" fullWidth onPress={next} style={{ marginTop: 18 }} />
    </Shell>
  );
}

/* ------------------------------- plans ------------------------------ */
export function PlansSuggestScreen() {
  const { colors } = useTheme();
  const { setStage } = useShell();
  return (
    <Shell>
      <Reveal>
        <Text style={[styles.h1, { color: colors.navy, textAlign: 'center' }]}>Pick a plan</Text>
        <Text style={[styles.tag, { color: colors.muted, textAlign: 'center', marginTop: 4, marginBottom: 18 }]}>Unlock every spotter, OSCE and instrument set — or start free.</Text>
      </Reveal>
      {plans.map((p: any, i: number) => (
        <Reveal key={p.id ?? i} delay={100 + i * 90}>
          <TouchableOpacity activeOpacity={0.88} onPress={() => { playFeedback('success'); setStage('login'); }} style={[styles.planCard, { backgroundColor: colors.card, borderColor: p.id === 'yearly' ? colors.purple[400] : colors.border, shadowColor: colors.shadow }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.planName, { color: colors.navy }]}>{p.name}</Text>
              <Text style={[styles.planDesc, { color: colors.muted }]} numberOfLines={2}>{p.features.slice(0, 2).join(' · ')}</Text>
            </View>
            <Text style={[styles.planPrice, { color: colors.purple[600] }]}>{p.price}<Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.muted }}> {p.period}</Text></Text>
          </TouchableOpacity>
        </Reveal>
      ))}
      <GlassButton label="Continue for free" variant="white" fullWidth onPress={() => setStage('login')} style={{ marginTop: 14 }} />
      <Text style={[styles.tag, { color: colors.muted, textAlign: 'center', marginTop: 14 }]}>You can upgrade anytime from the Buy button.</Text>
    </Shell>
  );
}

/* ------------------------------- login ------------------------------ */
export function LoginScreen() {
  const { colors } = useTheme();
  const { setStage, user } = useShell();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!id.trim() || !pw) { setError('Enter your user ID and password'); playFeedback('error'); return; }
    playFeedback('success');
    setStage('app');
  };

  return (
    <Shell>
      <Reveal><View style={{ alignItems: 'center' }}><Logo size={72} /></View></Reveal>
      <Reveal delay={100}>
        <Text style={[styles.h1, { color: colors.navy, textAlign: 'center', marginTop: 18 }]}>Welcome back</Text>
        <Text style={[styles.tag, { color: colors.muted, textAlign: 'center', marginBottom: 22 }]}>{user.name !== 'Arjun Mehta' ? `Good to see you, ${user.name.split(' ')[0]}` : 'Sign in to continue your practice'}</Text>
      </Reveal>
      <Reveal delay={200}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <Field label="User ID" icon="at-outline" value={id} onChangeText={(v) => { setId(v); setError(null); }} autoCapitalize="none" placeholder="Your user ID" />
          <Field label="Password" icon="lock-closed-outline" value={pw} onChangeText={(v) => { setPw(v); setError(null); }} secureTextEntry placeholder="Your password" error={error} onSubmitEditing={submit} />
          <GlassButton label="Sign in" icon="log-in-outline" variant="primary" fullWidth onPress={submit} />
          <View style={styles.or}><View style={[styles.orLine, { backgroundColor: colors.border }]} /><Text style={[styles.orText, { color: colors.muted }]}>or</Text><View style={[styles.orLine, { backgroundColor: colors.border }]} /></View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[{ i: 'finger-print', l: 'Fingerprint' }, { i: 'scan', l: 'Face ID' }].map((b) => (
              <TouchableOpacity key={b.l} activeOpacity={0.85} onPress={() => { playFeedback('success'); setStage('app'); }} style={[styles.bioBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                <Ionicons name={b.i as any} size={20} color={colors.purple[600]} />
                <Text style={[styles.bioBtnText, { color: colors.navy }]}>{b.l}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Reveal>
      <TouchableOpacity onPress={() => setStage('register')} style={{ alignSelf: 'center', marginTop: 18, padding: 8 }}>
        <Text style={[styles.link, { color: colors.muted }]}>New here? <Text style={{ color: colors.purple[600], fontFamily: fonts.headingBold }}>Create an account</Text></Text>
      </TouchableOpacity>
    </Shell>
  );
}

const styles = StyleSheet.create({
  brand: { fontFamily: fonts.headingExtraBold, fontSize: 30, marginTop: 20 },
  tag: { fontFamily: fonts.body, fontSize: 13.5 },
  h1: { fontFamily: fonts.headingExtraBold, fontSize: 27, lineHeight: 36 },
  quoteCard: { marginTop: 22, padding: 20, borderRadius: radius.xxl, borderWidth: 1, gap: 10, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.14, shadowRadius: 24, elevation: 6 },
  quote: { fontFamily: fonts.headingMedium, fontSize: 15.5, lineHeight: 24 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 20 },
  pill: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 99, borderWidth: 1 },
  pillText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  link: { fontFamily: fonts.bodyMedium, fontSize: 13.5 },
  regHead: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  stepTitle: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  progress: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  bar: { height: 5, borderRadius: 3 },
  stepLabel: { fontFamily: fonts.bodySemi, fontSize: 10.5, marginTop: 6 },
  card: { padding: 18, borderRadius: radius.xxl, borderWidth: 1, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.12, shadowRadius: 24, elevation: 6 },
  sub: { fontFamily: fonts.bodySemi, fontSize: 11.5, marginBottom: 8, marginLeft: 2 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 99, borderWidth: 1.5 },
  choiceText: { fontFamily: fonts.headingSemi, fontSize: 13 },
  errText: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 6 },
  meterRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: -4, marginBottom: 16 },
  meter: { flex: 1, height: 5, borderRadius: 3 },
  meterText: { fontFamily: fonts.bodySemi, fontSize: 11, width: 46, textAlign: 'right' },
  bio: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius.xl, borderWidth: 1.5 },
  bioTitle: { fontFamily: fonts.headingSemi, fontSize: 13 },
  bioSub: { fontFamily: fonts.body, fontSize: 11.5 },
  planCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: radius.xl, borderWidth: 1.5, marginBottom: 10, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 14, elevation: 4 },
  planName: { fontFamily: fonts.headingBold, fontSize: 15 },
  planDesc: { fontFamily: fonts.body, fontSize: 12, marginTop: 2 },
  planPrice: { fontFamily: fonts.headingExtraBold, fontSize: 17 },
  or: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 16 },
  orLine: { flex: 1, height: 1 },
  orText: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  bioBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 48, borderRadius: radius.lg, borderWidth: 1 },
  bioBtnText: { fontFamily: fonts.headingSemi, fontSize: 13 },
});
