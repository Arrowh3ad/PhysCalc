import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, Keyboard, KeyboardAvoidingView, Platform, Modal, Alert } from 'react-native';
import { evaluate, format } from 'mathjs';
import * as Clipboard from 'expo-clipboard'; // Import Clipboard

// Imports
import { styles } from './src/styles/mainStyles';
import { MATH_KEYS, UNIT_KEYS } from './src/constants/keys';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('0');
  const [error, setError] = useState(null);
  const [helpVisible, setHelpVisible] = useState(false);
  // New State for History
  const [history, setHistory] = useState([]);
  const [historyVisible, setHistoryVisible] = useState(false);

  const handleCalculate = () => {
    Keyboard.dismiss(); 
    setError(null);
    
    try {
      if (!input.trim()) return; 

      // --- THE FIX STARTS HERE ---
      // We create a "clean" version of the input just for the computer.
      // The user still sees "Ω" on screen, but the math brain sees "ohm".
      let cleanInput = input
        .replace(/Ω/g, 'ohm')   // Replace Omega symbol with "ohm"
        .replace(/µ/g, 'u')     // Replace Micro symbol with "u" (mathjs prefers 'u')
        .replace(/×/g, '*')     // (Optional) If you ever use a pretty multiply sign
        .replace(/÷/g, '/');    // (Optional) If you ever use a pretty divide sign

      const answer = evaluate(cleanInput);
      // --- THE FIX ENDS HERE ---

      const formattedResult = format(answer, { 
        precision: 10, lowerExp: -9, upperExp: 9 
      });

      setResult(formattedResult);
      
      const newEntry = { equation: input, result: formattedResult };
      setHistory(prev => [newEntry, ...prev].slice(0, 20));

    } catch (err) {
      console.log(err); // Good for debugging
      setError("Error");
      setResult('---');
    }
  };

  const addSymbol = (symbol) => {
    let textToAdd = symbol;
    let spacing = ' ';

    // 1. Logic for the Convert Button
    if (symbol === '-> units') {
      textToAdd = 'in'; // The code word math.js understands
      spacing = ' ';    // Needs space on both sides: " in "
    } 
    // 2. Logic for functions like sqrt
    else if (symbol === 'sqrt') {
      textToAdd = 'sqrt(';
      spacing = '';
    } 
    // 3. Logic for operators (no extra space before them usually)
    else if (['*', '/', '^2', '^0.5', '(', ')', '+', '-'].includes(symbol)) {
      spacing = '';
    }

    setInput(prev => prev + spacing + textToAdd);
  };

  // Copy Function
  const copyToClipboard = async (text) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copied!", text); // Simple feedback popup
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.innerContainer}>
        
        {/* Header with History Button */}
        <View style={styles.headerRow}>
          

          <Text style={styles.header}>Physics Calc</Text>

          <TouchableOpacity onPress={() => setHelpVisible(true)} style={styles.iconBtn}>
              <Text style={{fontSize: 20}}>❓</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setHistoryVisible(true)} style={styles.historyBtn}>
             <Text style={styles.historyBtnText}>History 🕒</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Result:</Text>
            {error ? <Text style={styles.errorText}>{error}</Text> : <Text style={styles.resultText}>{result}</Text>}
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type equation..."
            placeholderTextColor="#999"
            value={input}
            onChangeText={text => setInput(text)}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* --- WRAPPING TOOLBAR --- */}
        <View style={styles.toolbarContainer}>
          
          {/* Label for Math */}
          <Text style={styles.sectionLabel}>Math</Text>
          <View style={styles.toolbarRow}>
            {MATH_KEYS.map((item) => (
              <TouchableOpacity key={item} style={styles.toolButton} onPress={() => addSymbol(item)}>
                <Text style={styles.toolButtonText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Label for Units */}
          <Text style={styles.sectionLabel}>Units</Text>
          <View style={styles.toolbarRow}>
            {UNIT_KEYS.map((item) => (
              <TouchableOpacity key={item} style={styles.toolButtonUnit} onPress={() => addSymbol(item)}>
                <Text style={styles.toolButtonText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>

        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>CALCULATE</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.clearButton} onPress={() => { setInput(''); setResult('0'); }}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>

      </View>

      {/* --- HISTORY SIDEBAR (MODAL) --- */}
      <Modal
        animationType="slide"
        transparent={true} // Allows seeing the background slightly
        visible={historyVisible}
        onRequestClose={() => setHistoryVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sidebar}>
            <Text style={styles.sidebarTitle}>History</Text>
            <ScrollView style={styles.historyList}>
              {history.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <Text style={styles.historyEq}>{item.equation}</Text>
                  <TouchableOpacity onPress={() => copyToClipboard(item.result)}>
                    <Text style={styles.historyRes}>= {item.result} ❐</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setHistoryVisible(false)}>
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* --- HELP MODAL (MODAL) --- */}
      <Modal animationType="fade" transparent={true} visible={helpVisible} onRequestClose={() => setHelpVisible(false)}>
        <View style={styles.modalOverlay}>
            <View style={styles.sidebar}>
            <Text style={styles.sidebarTitle}>How to Use</Text>
            <ScrollView>
                <Text style={styles.helpText}>1. <Text style={{fontWeight:'bold'}}>Basic Math:</Text> Type equations normally.</Text>
                <Text style={styles.codeBlock}>10 mA * 500 ohm</Text>
                
                <Text style={styles.helpText}>2. <Text style={{fontWeight:'bold'}}>Conversions:</Text> Use the "-{'>'} units" button to force a specific output unit.</Text>
                <Text style={styles.codeBlock}>2 m * 5 m in cm^2</Text>
                
                <Text style={styles.helpText}>3. <Text style={{fontWeight:'bold'}}>Square Root:</Text> Use parentheses!</Text>
                <Text style={styles.codeBlock}>sqrt( 4 m^2 )</Text>
            </ScrollView>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setHelpVisible(false)}>
                <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
            </View>
        </View>
      </Modal>

    </KeyboardAvoidingView>
  );
}