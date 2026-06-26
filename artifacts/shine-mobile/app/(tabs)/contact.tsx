import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useColors } from "@/hooks/useColors";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

type FormErrors = Partial<FormState>;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(form.email))
    errors.email = "Enter a valid email";
  if (!form.message.trim()) errors.message = "Message is required";
  return errors;
}

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailRef = useRef<TextInput>(null);
  const companyRef = useRef<TextInput>(null);
  const messageRef = useRef<TextInput>(null);

  const update = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setSubmitting(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const res = await fetch("https://formsubmit.co/ajax/71wagon@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company || "Not provided",
          message: form.message,
          _subject: `Shine App Inquiry from ${form.name}`,
        }),
      });
      const data = await res.json();
      if (data.success === "true" || data.success === true) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setSubmitted(true);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Submission failed",
        "Please try again or email directly at 71wagon@gmail.com",
        [{ text: "OK" }]
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmail = () => {
    Linking.openURL("mailto:71wagon@gmail.com");
  };

  if (submitted) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <LinearGradient
          colors={["#38bdf8", "#818cf8", "#e879f9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.successIcon}
        >
          <Ionicons name="checkmark" size={36} color="#fff" />
        </LinearGradient>
        <Text style={[styles.successTitle, { color: colors.foreground }]}>
          Message Sent
        </Text>
        <Text style={[styles.successSub, { color: colors.mutedForeground }]}>
          Bobbi Jo will be in touch shortly. Thank you for reaching out.
        </Text>
        <Pressable
          onPress={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", company: "", message: "" });
          }}
          style={({ pressed }) => [
            styles.resetButton,
            {
              backgroundColor: colors.secondary,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text style={[styles.resetText, { color: colors.mutedForeground }]}>
            Send Another
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollViewCompat
        style={styles.scroll}
        contentContainerStyle={{
          paddingTop: topPad + 20,
          paddingBottom: isWeb ? 34 + 84 : insets.bottom + 100,
          paddingHorizontal: 24,
        }}
        bottomOffset={80}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          CONTACT
        </Text>
        <Text style={[styles.heading, { color: colors.foreground }]}>
          Start a project
        </Text>
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          Ready to bring precision to your next facility? Get in touch for a
          quote or consultation.
        </Text>

        <View style={styles.formSection}>
          <InputField
            label="Name"
            placeholder="Your full name"
            value={form.name}
            onChangeText={update("name")}
            error={errors.name}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            colors={colors}
          />
          <InputField
            ref={emailRef}
            label="Email"
            placeholder="your@email.com"
            value={form.email}
            onChangeText={update("email")}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => companyRef.current?.focus()}
            colors={colors}
          />
          <InputField
            ref={companyRef}
            label="Company"
            placeholder="Company name (optional)"
            value={form.company}
            onChangeText={update("company")}
            returnKeyType="next"
            onSubmitEditing={() => messageRef.current?.focus()}
            colors={colors}
          />
          <InputField
            ref={messageRef}
            label="Message"
            placeholder="Tell me about your project..."
            value={form.message}
            onChangeText={update("message")}
            error={errors.message}
            multiline
            numberOfLines={5}
            returnKeyType="default"
            colors={colors}
          />
        </View>

        <Pressable
          testID="submit-form"
          onPress={handleSubmit}
          disabled={submitting}
          style={({ pressed }) => [{ opacity: pressed || submitting ? 0.8 : 1 }]}
        >
          <LinearGradient
            colors={["#38bdf8", "#818cf8", "#e879f9", "#fb7185"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitButton}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.submitText}>Send Message</Text>
                <Ionicons name="send" size={16} color="#fff" />
              </>
            )}
          </LinearGradient>
        </Pressable>

        <View style={styles.dividerRow}>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.border }]}
          />
          <Text style={[styles.dividerText, { color: colors.mutedForeground }]}>
            or
          </Text>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.border }]}
          />
        </View>

        <Pressable
          onPress={handleEmail}
          style={({ pressed }) => [
            styles.emailButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Ionicons name="mail-outline" size={20} color={colors.mutedForeground} />
          <Text style={[styles.emailText, { color: colors.mutedForeground }]}>
            71wagon@gmail.com
          </Text>
        </Pressable>
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (v: string) => void;
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: React.ComponentProps<typeof TextInput>["keyboardType"];
  autoCapitalize?: React.ComponentProps<typeof TextInput>["autoCapitalize"];
  returnKeyType?: React.ComponentProps<typeof TextInput>["returnKeyType"];
  onSubmitEditing?: () => void;
  colors: ReturnType<typeof useColors>;
};

const InputField = React.forwardRef<TextInput, InputFieldProps>(
  function InputField(
    {
      label,
      placeholder,
      value,
      onChangeText,
      error,
      multiline,
      numberOfLines,
      keyboardType,
      autoCapitalize,
      returnKeyType,
      onSubmitEditing,
      colors,
    },
    ref
  ) {
    return (
      <View style={styles.fieldWrap}>
        <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
          {label}
        </Text>
        <TextInput
          ref={ref}
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            {
              backgroundColor: colors.secondary,
              borderColor: error ? colors.destructive : colors.border,
              color: colors.foreground,
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground + "80"}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          numberOfLines={numberOfLines}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize ?? "words"}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={!multiline}
          keyboardAppearance="dark"
          selectionColor={colors.primary}
        />
        {error && (
          <Text style={[styles.fieldError, { color: colors.destructive }]}>
            {error}
          </Text>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  scroll: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  heading: {
    fontSize: 32,
    fontFamily: "Syne_700Bold",
    lineHeight: 38,
    marginBottom: 12,
  },
  intro: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
    marginBottom: 28,
  },
  formSection: {
    gap: 16,
    marginBottom: 24,
  },
  fieldWrap: {},
  fieldLabel: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  inputMultiline: {
    height: 120,
    textAlignVertical: "top",
    paddingTop: 13,
  },
  fieldError: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  submitText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  emailButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  emailText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 28,
    fontFamily: "Syne_700Bold",
    marginBottom: 12,
    textAlign: "center",
  },
  successSub: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 32,
  },
  resetButton: {
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  resetText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
});
