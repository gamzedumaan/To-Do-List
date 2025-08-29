import { toDoList } from "@/src/data/data";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { router, useLocalSearchParams } from "expo-router";

import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Details() {
  const { id } = useLocalSearchParams();
  const selectedItem = toDoList.find((item) => item.id === id);

  if (!selectedItem) return <Text style={styles.notFound}>Item not found</Text>;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            height: 40,
            width: 40,
            backgroundColor: "#f2f2f2",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            marginRight: 12,
          }}
        >
          <EvilIcons name="chevron-left" size={35} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>{selectedItem.title}</Text>
      </View>

      {selectedItem.categories.map((category, index) => (
        <View key={index} style={styles.categoryBox}>
          <Text style={styles.categoryTitle}>{category.name}</Text>

          {category.items.map((item, i) => (
            <Text key={i} style={styles.itemText}>
              • {item}
            </Text>
          ))}

          {category.subject ? (
            <Text style={styles.subjectText}>Subject: {category.subject}</Text>
          ) : null}

          {category.subjectTwo ? (
            <Text style={styles.subjectText}>Extra: {category.subjectTwo}</Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 50,
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 18,
    color: "#F4F4F4",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    flexShrink: 1,
    color: "#333",
  },
  categoryBox: {
    marginBottom: 20,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#555",
  },
  itemText: {
    fontSize: 16,
    marginLeft: 10,
    color: "#444",
    padding: 10,
  },
  subjectText: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#666",
    marginTop: 4,
  },
  statusText: {
    marginTop: 30,
    fontSize: 16,
    fontWeight: "600",
  },
});
