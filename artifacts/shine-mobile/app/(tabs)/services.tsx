import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

type ServiceItem = {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

const SERVICES: ServiceItem[] = [
  {
    id: "bas",
    icon: "hardware-chip-outline",
    title: "BAS / DDC Commissioning",
    subtitle: "Full-lifecycle system checkout & startup",
    description:
      "End-to-end commissioning of building automation and direct digital control systems. Covers design review, point mapping, loop tuning, trending, and final acceptance testing across Honeywell, Trane, JCI Metasys, and Niagara 4 platforms.",
    tags: ["Honeywell", "Trane", "Niagara 4", "JCI Metasys"],
  },
  {
    id: "metrology",
    icon: "flask-outline",
    title: "Metrology & Calibration Lab Buildout",
    subtitle: "Defense-grade precision facility delivery",
    description:
      "Specialist delivery of research, defense, and aerospace calibration lab environments. Ensures environmental controls meet ANAB/ISO 17025 standards, with verified temperature, humidity, and vibration specifications for instrument accuracy.",
    tags: ["ISO 17025", "ANAB", "Defense Labs", "Aerospace"],
  },
  {
    id: "p2p",
    icon: "git-branch-outline",
    title: "Point-to-Point Validation",
    subtitle: "Systematic sensor & alarm verification",
    description:
      "Methodical field-level verification of every sensor input, control output, and alarm condition. Generates comprehensive documentation for code compliance and owner turnover — eliminating guesswork from system handoffs.",
    tags: ["Field Verification", "Documentation", "Code Compliance"],
  },
  {
    id: "programming",
    icon: "code-slash-outline",
    title: "Controls Programming & Integration",
    subtitle: "Custom logic for complex systems",
    description:
      "Custom sequence-of-operations programming, graphics development, and third-party system integration. Specializing in DDC panel wiring, controller programming, and cross-platform communication protocols (BACnet, Modbus, LonWorks).",
    tags: ["BACnet", "Modbus", "LonWorks", "DDC"],
  },
];

function ServiceCard({ service }: { service: ServiceItem }) {
  const colors = useColors();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[
          styles.serviceCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        testID={`service-${service.id}`}
      >
        <View style={styles.cardHeader}>
          <LinearGradient
            colors={["#38bdf8", "#818cf8", "#e879f9"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconWrap}
          >
            <Ionicons name={service.icon} size={22} color="#fff" />
          </LinearGradient>
          <View style={styles.cardTitleWrap}>
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>
              {service.title}
            </Text>
            <Text
              style={[styles.cardSubtitle, { color: colors.mutedForeground }]}
            >
              {service.subtitle}
            </Text>
          </View>
        </View>

        <View
          style={[styles.divider, { backgroundColor: colors.border }]}
        />

        <Text style={[styles.cardDescription, { color: colors.mutedForeground }]}>
          {service.description}
        </Text>

        <View style={styles.tagsRow}>
          {service.tags.map((tag) => (
            <View
              key={tag}
              style={[
                styles.tag,
                { backgroundColor: colors.secondary, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.tagText, { color: colors.mutedForeground }]}>
                {tag}
              </Text>
            </View>
          ))}
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function ServicesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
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
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          SERVICES
        </Text>
        <Text style={[styles.heading, { color: colors.foreground }]}>
          Mission-critical expertise
        </Text>
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          Specialized services for systems where failure is not an option.
        </Text>

        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  serviceCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    marginBottom: 16,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardTitleWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontFamily: "Syne_700Bold",
    lineHeight: 22,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
  divider: {
    height: 1,
    marginBottom: 14,
  },
  cardDescription: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
    marginBottom: 14,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
