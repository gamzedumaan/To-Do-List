import { Colors } from "@/constants/Colors";
import React, { FC } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface ClickButton {
  text: string;
  onPress: () => void;
}
const CustomButton: FC<ClickButton> = ({ text, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    width: 278,
    height: 63,
    backgroundColor: Colors.dark.tabIconDefault,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  text: {
    color: Colors.dark.text,
    fontWeight: "bold",
    fontSize: 20,
  },
});
