import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

export default function App() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [age, setAge] = useState<number | null>(null);
  const [screen, setScreen] = useState<"age" | "movies" | "underage">("age");
  const [movie, setMovie] = useState("");
  const [message, setMessage] = useState("");

  
  const calculateAge = (d: number, m: number, y: number): number => {
    const today = new Date();
    const birthDate = new Date(y, m - 1, d);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const verifyAge = () => {
    const d = parseInt(day);
    const m = parseInt(month);
    const y = parseInt(year);

    if (!d || !m || !y) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }

    const calculated = calculateAge(d, m, y);
    setAge(calculated);

    if (calculated < 18) {
      setScreen("underage");
    } else if (calculated >= 21) {
      setScreen("movies");
    } else {
      setMessage(`⚠️ You are ${calculated}. Must be at least 21.`);
    }
  };

  const confirmMovie = () => {
    const choice = parseInt(movie);
    const movies = [
      "The Shawshank Redemption",
      "The Godfather",
      "The Dark Knight",
      "Pulp Fiction",
      "Forrest Gump",
    ];

    if (isNaN(choice) || choice < 1 || choice > 5) {
      setMessage("⚠️ Enter a number between 1 and 5.");
      return;
    }

    setMessage(`✅ You selected: ${movies[choice - 1]}`);
  };

  
  if (screen === "age") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Age Verification</Text>
        <Text>Please enter your date of birth</Text>

        <TextInput style={styles.input} placeholder="Day" keyboardType="numeric" value={day} onChangeText={setDay} />
        <TextInput style={styles.input} placeholder="Month" keyboardType="numeric" value={month} onChangeText={setMonth} />
        <TextInput style={styles.input} placeholder="Year" keyboardType="numeric" value={year} onChangeText={setYear} />

        <Button title="Verify Age" onPress={verifyAge} />
        {message ? <Text style={styles.error}>{message}</Text> : null}
      </View>
    );
  }

  if (screen === "movies") {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Movie Selection</Text>
        <Text>Enter a number (1–5):</Text>

        <Text style={styles.movie}>1. The Shawshank Redemption</Text>
        <Text style={styles.movie}>2. The Godfather</Text>
        <Text style={styles.movie}>3. The Dark Knight</Text>
        <Text style={styles.movie}>4. Pulp Fiction</Text>
        <Text style={styles.movie}>5. Forrest Gump</Text>

        <TextInput style={styles.input} placeholder="Movie Number" keyboardType="numeric" value={movie} onChangeText={setMovie} />
        <Button title="Confirm Selection" onPress={confirmMovie} />
        {message ? <Text style={styles.success}>{message}</Text> : null}

        <TouchableOpacity onPress={() => { setScreen("age"); setMovie(""); setMessage(""); }}>
          <Text style={styles.back}>⬅️ Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (screen === "underage") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Access Denied</Text>
        <Text>Sorry, you must be at least 18.</Text>
        <Text>Your age: {age}</Text>
        <Button title="Try Again" onPress={() => { setScreen("age"); setMessage(""); }} />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginVertical: 5, width: "80%", textAlign: "center" },
  movie: { marginVertical: 5 },
  error: { color: "red", marginTop: 10 },
  success: { color: "green", marginTop: 10 },
  back: { color: "blue", marginTop: 20 },
});

