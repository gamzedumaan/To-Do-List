import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddNote() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSave = () => {
    if (text.trim() !== "") {
      setSubmitted(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.borderContainer}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 10,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="left" size={24} color="black" />
          </TouchableOpacity>
          <Text style={styles.label}>New Note</Text>
        </View>
        <TextInput
          value={text}
          onChangeText={setText}
          style={styles.input}
          placeholder="Time something here..."
          placeholderTextColor="#aaa"
        />
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        {submitted && (
          <Text style={styles.successMessage}>
            ✅ It has been successfully added.
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    backgroundColor: "#fff",
  },
  borderContainer: {
    marginTop: 50,
  },
  label: {
    fontSize: 32,
    fontWeight: "600",
    textAlign: "center",
    marginLeft: 70,
    fontFamily: "Montserrat",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#6D28D9",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  successMessage: {
    marginTop: 20,
    fontSize: 16,
    color: "green",
    textAlign: "center",
  },
});
