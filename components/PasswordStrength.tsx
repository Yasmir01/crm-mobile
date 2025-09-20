import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  password: string;
};

export default function PasswordStrength({ password }: Props) {
  const getPasswordStrength = (pw: string) => {
    if (!pw) return { label: "", color: "transparent" };

    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{12,}$/;
    const mediumRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (strongRegex.test(pw)) return { label: "Strong", color: "#22c55e" }; // green
    if (mediumRegex.test(pw)) return { label: "Medium", color: "#eab308" }; // yellow
    return { label: "Weak", color: "#ef4444" }; // red
  };

  const passwordChecklist = [
    { test: (pw: string) => pw.length >= 8, label: "At least 8 characters" },
    { test: (pw: string) => /[A-Z]/.test(pw), label: "One uppercase letter" },
    { test: (pw: string) => /[a-z]/.test(pw), label: "One lowercase letter" },
    { test: (pw: string) => /\d/.test(pw), label: "One number" },
    {
      test: (pw: string) => /[@$!%*?&]/.test(pw),
      label: "One special character (@$!%*?&)",
    },
  ];

  const strength = getPasswordStrength(password);

  if (!password) return null;

  return (
    <View style={styles.wrapper}>
      {/* Strength bar */}
      <View style={styles.strengthContainer}>
        <View
          style={[styles.strengthBar, { backgroundColor: strength.color }]}
        />
        <Text style={[styles.strengthLabel, { color: strength.color }]}>
          {strength.label}
        </Text>
      </View>

      {/* Checklist */}
      <View style={styles.checklist}>
        {passwordChecklist.map((item, i) => {
          const passed = item.test(password);
          return (
            <Text
              key={i}
              style={[
                styles.checklistItem,
                { color: passed ? "#22c55e" : "#ef4444" },
              ]}
            >
              {passed ? "✅" : "❌"} {item.label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12, width: "100%" },
  strengthContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    marginTop: 4,
  },
  strengthBar: {
    width: 60,
    height: 6,
    borderRadius: 4,
    marginRight: 10,
  },
  strengthLabel: { fontSize: 12, fontWeight: "bold" },
  checklist: { alignSelf: "flex-start" },
  checklistItem: { fontSize: 12, marginVertical: 1 },
});

