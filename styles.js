import { StyleSheet } from 'react-native';

export const C = {
  bg: '#F3F7F4', card: '#FFFFFF', green: '#246B55', dark: '#173B32',
  mint: '#DCEFE5', muted: '#718078', line: '#E2EAE4', orange: '#F2A65A',
  red: '#C65B55', white: '#FFFFFF'
};

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg, padding: 22 },
  scroll: { padding: 22, paddingBottom: 40 },
  brand: { color: C.green, fontSize: 15, fontWeight: '900', letterSpacing: 2 },
  heading: { color: C.dark, fontSize: 29, fontWeight: '900', marginTop: 8 },
  subtitle: { color: C.muted, fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 22 },
  label: { color: C.dark, fontWeight: '700', marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 13, paddingHorizontal: 15, paddingVertical: 14, fontSize: 15, color: C.dark },
  button: { backgroundColor: C.green, borderRadius: 13, padding: 15, alignItems: 'center', marginTop: 18 },
  buttonText: { color: C.white, fontWeight: '800', fontSize: 15 },
  secondary: { borderWidth: 1, borderColor: C.green, borderRadius: 13, padding: 14, alignItems: 'center', marginTop: 10 },
  secondaryText: { color: C.green, fontWeight: '800' },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 17, marginBottom: 13, borderWidth: 1, borderColor: C.line },
  small: { color: C.muted, fontSize: 12 },
  link: { color: C.green, fontWeight: '800', textAlign: 'center', marginTop: 18 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }
});
