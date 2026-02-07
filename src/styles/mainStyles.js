import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  innerContainer: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    justifyContent: 'flex-start',
  },
  // Updated Header Row to fit the History button
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconBtn: {
    padding: 6,
    backgroundColor: '#eee',
    borderRadius: 8,
    marginLeft: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  historyBtn: {
    padding: 8,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  historyBtnText: {
    fontSize: 16,
  },
  // ... (Keep ResultBox, InputContainer, Input styles same as before) ...
  resultBox: { alignItems: 'center', marginBottom: 30, minHeight: 80 },
  resultLabel: { fontSize: 14, color: '#666' },
  resultText: { fontSize: 36, fontWeight: 'bold', color: '#007AFF', textAlign: 'center' },
  errorText: { fontSize: 24, color: '#D32F2F', fontWeight: 'bold' },
  inputContainer: { backgroundColor: 'white', borderRadius: 10, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  input: { fontSize: 20, color: '#333' },

  // --- NEW TOOLBAR STYLES ---
  toolbarContainer: {
    height: 100, // Taller to fit two rows
    marginBottom: 10,
  },
  toolbarRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8, // Space between rows
  },
  toolButton: {
    backgroundColor: '#e0e0e0', // Grey for Math
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    height: 40,
    justifyContent: 'center',
    marginBottom: 10,
  },
  toolButtonUnit: {
    backgroundColor: '#D1EAFF', // Light Blue for Units (Visually distinct)
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    height: 40,
    justifyContent: 'center',
    marginBottom: 10,
  },
  toolButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  // ... (Keep Main Button styles same) ...
  button: { backgroundColor: '#007AFF', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10, marginTop: 140 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  clearButton: { alignItems: 'center', padding: 10 },
  clearButtonText: { color: '#888', fontSize: 16 },

  // --- SIDEBAR / MODAL STYLES ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Darkens the background
    justifyContent: 'flex-end', // Aligns modal to bottom (or change to 'flex-start' for top)
  },
  sidebar: {
    backgroundColor: 'white',
    height: '60%', // Takes up 60% of the screen
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    elevation: 5,
  },
  sidebarTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 15,
  },
  historyEq: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  historyRes: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  closeBtn: {
    marginTop: 15,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  }
});