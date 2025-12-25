import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
// Импортируем иконки из встроенной библиотеки Expo
import { Feather } from '@expo/vector-icons';

export default function App() {
  // === СОСТОЯНИЕ (ПАМЯТЬ ПРИЛОЖЕНИЯ) ===
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState([]); // Массив для хранения истории
  const [showHistory, setShowHistory] = useState(false); // Переключатель экранов

  // === ЛОГИКА ===
  const handlePress = (value) => {
    if (value === '=') {
      try {
        if (!input) return;
        const formattedInput = input.replace(/x/g, '*');
        const calculated = new Function('return ' + formattedInput)();
        const finalResult = String(calculated);

        setResult(finalResult);

        // Добавляем запись в историю (в начало массива)
        const newHistoryItem = {
          equation: input,
          result: finalResult,
          id: Date.now().toString() // Уникальный ID
        };
        setHistory([newHistoryItem, ...history]);

      } catch (error) {
        setResult('Ошибка');
      }
    } else if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '⌫') {
      setInput(input.slice(0, -1));
    } else {
      // Если было вычисление и мы нажимаем цифру, начинаем заново, 
      // если знак операции - продолжаем
      if (result && !['/', 'x', '-', '+'].includes(value)) {
        setInput(value);
        setResult('');
      } else if (result && ['/', 'x', '-', '+'].includes(value)) {
        setInput(result + value);
        setResult('');
      } else {
        setInput(input + value);
      }
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  // === КОМПОНЕНТ ЭКРАНА ИСТОРИИ ===
  if (showHistory) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowHistory(false)} style={styles.iconButton}>
            <Feather name="arrow-left" size={28} color="#00d2ff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>История</Text>
          <TouchableOpacity onPress={clearHistory} style={styles.iconButton}>
            <Feather name="trash-2" size={24} color="#ff4757" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.historyList}>
          {history.length === 0 ? (
            <Text style={styles.emptyText}>История пуста</Text>
          ) : (
            history.map((item) => (
              <View key={item.id} style={styles.historyItem}>
                <Text style={styles.historyEquation}>{item.equation}</Text>
                <Text style={styles.historyResult}>= {item.result}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // === КОМПОНЕНТ ОСНОВНОГО КАЛЬКУЛЯТОРА ===
  const buttons = [
    ['C', '⌫', '%', '/'],
    ['7', '8', '9', 'x'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['00', '0', '.', '=']
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Кнопка открытия истории */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setShowHistory(true)} style={styles.historyButton}>
          <Feather name="clock" size={24} color="#00d2ff" />
          <Text style={styles.historyButtonText}>История</Text>
        </TouchableOpacity>
      </View>

      {/* Экран вывода */}
      <View style={styles.displayContainer}>
        <Text style={styles.inputText} numberOfLines={1} adjustsFontSizeToFit>{input}</Text>
        <Text style={styles.resultText} numberOfLines={1} adjustsFontSizeToFit>{result}</Text>
      </View>

      {/* Кнопки */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  // Стилизация разных типов кнопок
                  ['/', 'x', '-', '+', '='].includes(btn) ? styles.operatorButton : null,
                  ['C', '⌫', '%'].includes(btn) ? styles.functionButton : null,
                  btn === '=' ? styles.equalButton : null // Особый стиль для равно
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={[
                  styles.buttonText,
                  ['/', 'x', '-', '+'].includes(btn) ? styles.operatorText : null,
                  ['C', '⌫', '%'].includes(btn) ? styles.functionText : null,
                  btn === '=' ? styles.equalText : null
                ]}>
                  {btn}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

// === СТИЛИ ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111625', // Темно-синий фон
  },
  // -- Верхняя панель --
  topBar: {
    padding: 15,
    alignItems: 'flex-start',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f293a',
    padding: 8,
    borderRadius: 20,
  },
  historyButtonText: {
    color: '#00d2ff', // Неоновый голубой
    marginLeft: 8,
    fontWeight: '600',
  },
  // -- Экран вывода --
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    paddingBottom: 30,
  },
  inputText: {
    color: '#7f8fa6',
    fontSize: 40,
    textAlign: 'right',
  },
  resultText: {
    color: '#fff',
    fontSize: 60,
    marginTop: 10,
    textAlign: 'right',
    fontWeight: 'bold',
  },
  // -- Кнопки --
  buttonsContainer: {
    paddingBottom: 20,
    backgroundColor: '#161e2e',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 25,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 15,
  },
  button: {
    width: 75,
    height: 75,
    borderRadius: 25, // Более квадратные кнопки
    backgroundColor: '#1f293a',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2, // Тень для Android
    shadowColor: "#000", // Тень для iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '600',
  },
  // Цветные кнопки
  functionButton: {
    backgroundColor: '#2d3b55',
  },
  functionText: {
    color: '#00d2ff',
  },
  operatorButton: {
    backgroundColor: '#1f293a',
  },
  operatorText: {
    color: '#ff4757', // Ярко-красный/розовый
    fontSize: 32,
  },
  equalButton: {
    backgroundColor: '#00d2ff', // Неоновая кнопка Равно
  },
  equalText: {
    color: '#111625',
  },

  // -- Экран Истории --
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1f293a',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 10,
  },
  historyList: {
    flex: 1,
    padding: 20,
  },
  historyItem: {
    backgroundColor: '#1f293a',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  historyEquation: {
    color: '#7f8fa6',
    fontSize: 18,
    textAlign: 'right',
    marginBottom: 5,
  },
  historyResult: {
    color: '#00d2ff',
    fontSize: 24,
    textAlign: 'right',
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#555',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
  }
});
