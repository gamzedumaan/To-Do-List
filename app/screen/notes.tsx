import InputComp from "@/components/InputComp";
import { toDoList } from "@/src/data/data";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Notes = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((prev) => !prev);
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isEnabled ? "black" : "#fff" },
      ]}
    >
      <View style={styles.itemContainer}>
        <Text
          style={[styles.note_Text, { color: isEnabled ? "#fff" : "black" }]}
        >
          Notes
        </Text>
        <View>
          <Switch
            value={isEnabled}
            onValueChange={toggleSwitch}
            trackColor={{ false: "#767577", true: "gray" }}
            thumbColor={isEnabled ? "green" : "#f4f3f4"}
          />
        </View>
      </View>
      <View
        style={{
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <InputComp placeHolder=" Sarch your notes" />
      </View>
      <FlatList
        numColumns={2}
        showsHorizontalScrollIndicator={true}
        data={toDoList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={(item) => {
          return (
            <TouchableOpacity
              activeOpacity={0.4}
              style={styles.clickButton}
              onPress={() =>
                router.push({
                  pathname: "/screen/details",
                  params: { id: item.item.id },
                })
              }
            >
              <Image style={styles.itemImage} source={item.item.image} />
              <Text style={styles.itemText}>{item.item.title}</Text>
            </TouchableOpacity>
          );
        }}
      />
      <TouchableOpacity
        onPress={() => router.push("/screen/addNote")}
        activeOpacity={0.8}
        style={styles.plusButton}
      >
        <Image source={require("./../../assets/images/+.png")} />
      </TouchableOpacity>
    </View>
  );
};

export default Notes;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    padding: 30,
  },
  note_Text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  clickButton: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    margin: 8,

    aspectRatio: 1,
    elevation: 2,
    shadowColor: "#000",
    shadowRadius: 2,
    shadowOpacity: 0.2,
    shadowOffset: {
      height: 0.2,
      width: 2,
    },
  },
  itemImage: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
    fontFamily: "Bold",
    color: "#333",
  },
  plusButton: {
    width: 100,
    height: 100,
    backgroundColor: "#D9D9D9",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    position: "absolute",
    bottom: 50,
    right: 30,
    padding: 10,
    margin: 10,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
