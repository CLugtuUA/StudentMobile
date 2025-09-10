import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ConfirmationScreen({ route, navigation }) {
  const { data } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      <Text>Student ID: {data.studentId}</Text>
      <Text>Full Name: {data.fullName}</Text>
      <Text>Course: {data.course}</Text>
      <Text>Year Level: {data.yearLevel}</Text>
      <Text>Date Registered: {data.dateRegistered}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 20, marginBottom: 20, textAlign: "center" },
});

