import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

const EXPERTISE = [
  "Building Automation Systems",
  "Mission-Critical Controls",
  "Metrology Facilities",
  "Defense & Aerospace",
];

function StatCard({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
}) {
  const colors = useColors();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.statCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <Text style={[styles.statValue, { color: colors.primary }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
        {label}
      </Text>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleContact = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await Linking.openURL("mailto:71wagon@gmail.com?subject=Inquiry from Shine App");
  };

  const handleCapabilityStatement = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await Linking.openURL("mailto:71wagon@gmail.com?subject=Capability Statement Request");
  };

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: topPad + 20,
          paddingBottom: isWeb ? 34 + 84 : insets.bottom + 84,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View style={styles.badgeRow}>
            <View
              style={[
                styles.badge,
                { backgroundColor: colors.secondary, borderColor: colors.border },
              ]}
            >
              <View style={styles.badgeDot} />
              <Text
                style={[
                  styles.badgeText,
                  { color: colors.mutedForeground },
                ]}
              >
                Available for Projects
              </Text>
            </View>
          </View>

          <Text style={[styles.heroName, { color: colors.foreground }]}>
            Bobbi Jo{"\n"}Smith
          </Text>

          <LinearGradient
            colors={["#38bdf8", "#818cf8", "#e879f9", "#fb7185"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.chromeBar}
          />

          <Text style={[styles.heroTitle, { color: colors.mutedForeground }]}>
            Senior BAS & DDC Controls Specialist
          </Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            20+ years building mission-critical systems for defense, aerospace,
            healthcare & metrology labs.
          </Text>

          <View style={styles.expertiseWrap}>
            {EXPERTISE.map((item) => (
              <View
                key={item}
                style={[
                  styles.expertiseTag,
                  {
                    backgroundColor: colors.secondary,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[styles.expertiseText, { color: colors.mutedForeground }]}
                >
                  {item}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.statsRow}>
            <StatCard value="20+" label="Years Experience" delay={200} />
            <StatCard value="100+" label="Projects Delivered" delay={350} />
            <StatCard value="6" label="Major Firms" delay={500} />
          </View>

          <Pressable
            testID="cta-contact"
            onPress={handleContact}
            style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}
          >
            <LinearGradient
              colors={["#38bdf8", "#818cf8", "#e879f9", "#fb7185"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.ctaButton}
            >
              <Text style={styles.ctaText}>Request a Quote</Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" />
            </LinearGradient>
          </Pressable>

          <Pressable
            testID="cta-capability"
            onPress={handleCapabilityStatement}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                backgroundColor: colors.secondary,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Ionicons
              name="document-text-outline"
              size={18}
              color={colors.mutedForeground}
            />
            <Text
              style={[
                styles.secondaryButtonText,
                { color: colors.mutedForeground },
              ]}
            >
              Capability Statement
            </Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: "row",
    marginBottom: 28,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4ade80",
  },
  badgeText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.5,
  },
  heroName: {
    fontSize: 56,
    fontFamily: "Syne_800ExtraBold",
    lineHeight: 60,
    letterSpacing: -1,
    marginBottom: 16,
  },
  chromeBar: {
    width: 64,
    height: 3,
    borderRadius: 2,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  heroSub: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 26,
    marginBottom: 24,
  },
  expertiseWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 32,
  },
  expertiseTag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  expertiseText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontFamily: "Syne_700Bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 15,
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  ctaText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
});
