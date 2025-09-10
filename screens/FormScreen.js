import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    studentId: "",
    fullName: "",
    course: "",
    yearLevel: "",
    dateRegistered: "",
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={formData.studentId}
        onChangeText={(text) => setFormData({ ...formData, studentId: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={formData.fullName}
        onChangeText={(text) => setFormData({ ...formData, fullName: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={formData.course}
        onChangeText={(text) => setFormData({ ...formData, course: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        value={formData.yearLevel}
        onChangeText={(text) => setFormData({ ...formData, yearLevel: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Date Registered"
        value={formData.dateRegistered}
        onChangeText={(text) =>
          setFormData({ ...formData, dateRegistered: text })
        }
      />

      <Button
        title="Submit"
        onPress={() => navigation.navigate("Confirmation", { data: formData })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 20, marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
