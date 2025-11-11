// App.js
import React, { useState } from "react";
import {
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [conversionType, setConversionType] = useState("kmToMiles");

  const handleConvert = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult("Invalid Input");
      return;
    }

    let convertedValue = 0;
    switch (conversionType) {
      case "kmToMiles":
        convertedValue = value * 0.621371;
        break;
      case "milesToKm":
        convertedValue = value / 0.621371;
        break;
      case "kgToPounds":
        convertedValue = value * 2.20462;
        break;
      case "poundsToKg":
        convertedValue = value / 2.20462;
        break;
      default:
        break;
    }
    setResult(convertedValue.toFixed(2));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🔄 Unit Converter</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a value"
        keyboardType="numeric"
        value={inputValue}
        onChangeText={setInputValue}
      />

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[
            styles.optionButton,
            conversionType === "kmToMiles" && styles.selected,
          ]}
          onPress={() => setConversionType("kmToMiles")}
        >
          <Text>Km → Miles</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionButton,
            conversionType === "milesToKm" && styles.selected,
          ]}
          onPress={() => setConversionType("milesToKm")}
        >
          <Text>Miles → Km</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionButton,
            conversionType === "kgToPounds" && styles.selected,
          ]}
          onPress={() => setConversionType("kgToPounds")}
        >
          <Text>Kg → Pounds</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionButton,
            conversionType === "poundsToKg" && styles.selected,
          ]}
          onPress={() => setConversionType("poundsToKg")}
        >
          <Text>Pounds → Kg</Text>
        </TouchableOpacity>
      </View>

      <Button title="Convert" onPress={handleConvert} />

      <Text style={styles.result}>Result: {result}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: {
    fontSize: 26,
    textAlign: "center",
    fontWeight: "700",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 18,
  },
  buttons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "#007bff",
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
    width: "48%",
    alignItems: "center",
  },
  selected: { backgroundColor: "#d0e7ff" },
  result: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    textAlign: "center",
  },
});
