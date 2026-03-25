import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const RATING_STEPS = [2, 4, 6, 8, 10];

export default function LogScreen() {
  const insets = useSafeAreaInsets();
  const [artist, setArtist] = useState("");
  const [festival, setFestival] = useState("");
  const [stage, setStage] = useState("");
  const [year, setYear] = useState("2025");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = () => {
    if (!artist || !festival) {
      Alert.alert("Missing info", "Artist and festival are required.");
      return;
    }
    if (rating === 0) {
      Alert.alert("Missing rating", "Please give this set a rating.");
      return;
    }
    Alert.alert("Set Logged! 🎉", `${artist} at ${festival} — ${rating}.0`, [
      {
        text: "Nice!",
        onPress: () => {
          setArtist("");
          setFestival("");
          setStage("");
          setRating(0);
          setReview("");
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.title}>LOG A SET</Text>
        <Text style={styles.subtitle}>Add a set to your history</Text>
      </View>

      {/* Artist */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Artist</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Fred again.."
          placeholderTextColor="#444"
          value={artist}
          onChangeText={setArtist}
          autoCapitalize="words"
        />
      </View>

      {/* Festival */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Festival or Venue</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Coachella, Red Rocks..."
          placeholderTextColor="#444"
          value={festival}
          onChangeText={setFestival}
          autoCapitalize="words"
        />
      </View>

      {/* Year + Stage row */}
      <View style={styles.row}>
        <View style={[styles.formGroup, { flex: 1 }]}>
          <Text style={styles.label}>Year</Text>
          <TextInput
            style={styles.input}
            placeholder="2025"
            placeholderTextColor="#444"
            value={year}
            onChangeText={setYear}
            keyboardType="numeric"
            maxLength={4}
          />
        </View>
        <View style={[styles.formGroup, { flex: 1 }]}>
          <Text style={styles.label}>Stage</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Sahara"
            placeholderTextColor="#444"
            value={stage}
            onChangeText={setStage}
            autoCapitalize="words"
          />
        </View>
      </View>

      {/* Rating */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Your Rating</Text>
        <View style={styles.ratingRow}>
          {RATING_STEPS.map((step) => (
            <Pressable
              key={step}
              onPress={() => setRating(step)}
              style={styles.ratingBtn}
            >
              <View
                style={[
                  styles.ratingDot,
                  rating >= step && styles.ratingDotActive,
                ]}
              />
            </Pressable>
          ))}
          <Text style={styles.ratingDisplay}>
            {rating === 0 ? "—" : `${rating}.0`}
          </Text>
        </View>
        <Text style={styles.ratingHint}>Tap to rate · each dot = 2 points</Text>
      </View>

      {/* Review */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Your Review (optional)</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="What made this set special? What moment defined it?"
          placeholderTextColor="#444"
          value={review}
          onChangeText={setReview}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Photos */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Photos (optional)</Text>
        <Pressable
          style={styles.photoBox}
          onPress={() =>
            Alert.alert(
              "Coming soon",
              "Photo uploads coming in the next version!",
            )
          }
        >
          <Text style={styles.photoIcon}>📸</Text>
          <Text style={styles.photoText}>Add photos from the set</Text>
        </Pressable>
      </View>

      {/* Submit */}
      <Pressable style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit Set →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 46,
    color: "#f0ede8",
    letterSpacing: 2,
    lineHeight: 50,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
  formGroup: {
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  label: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    color: "#666",
    fontWeight: "600",
    marginBottom: 7,
  },
  input: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 14,
    padding: 13,
    paddingHorizontal: 18,
    fontSize: 15,
    color: "#f0ede8",
    fontFamily: "Geist_400Regular",
  },
  textarea: {
    height: 100,
    paddingTop: 13,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  ratingBtn: {
    padding: 8,
  },
  ratingDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#222",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.14)",
  },
  ratingDotActive: {
    backgroundColor: "#E8FF47",
    borderColor: "#E8FF47",
  },
  ratingDisplay: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 32,
    color: "#E8FF47",
    marginLeft: 8,
    lineHeight: 34,
  },
  ratingHint: {
    fontSize: 11,
    color: "#444",
    marginTop: 7,
  },
  photoBox: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderStyle: "dashed",
    borderRadius: 14,
    padding: 24,
    alignItems: "center",
  },
  photoIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  photoText: {
    fontSize: 13,
    color: "#666",
  },
  submitBtn: {
    marginHorizontal: 20,
    marginTop: 8,
    backgroundColor: "#E8FF47",
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
  },
  submitText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 0.4,
    fontFamily: "Geist_700Bold",
  },
});
