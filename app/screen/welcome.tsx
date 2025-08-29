import CustomButton from "@/components/CustomButton";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
export default function Welcome() {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.welcomeText}>WELCOME TO </Text>
          <Text style={styles.notepadText}> NOTEPAD</Text>
        </View>
        <Image
          style={styles.image}
          source={require("./../../assets/images/welcome.png")}
        />
        <View style={{ marginTop: 60 }}>
          <CustomButton
            text="Get Started"
            onPress={() => {
              router.push("/screen/notes");
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  itemContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 2,
  },
  textContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  welcomeText: {
    fontSize: 17,
    fontFamily: "Bold",
  },
  notepadText: {
    fontSize: 17,
    fontFamily: "Bold",
    color: Colors.light.tabIconDefault,
  },
  image: {
    width: 312,
    height: 250,
    margin: 40,
    marginTop: 50,
  },
});
