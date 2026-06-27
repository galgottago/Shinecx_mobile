import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const FIRMS = [
  { name: "Honeywell", role: "Lead Advanced Technician" },
  { name: "Precision Environments", role: "Controls Specialist" },
  { name: "Trane", role: "BAS Engineer" },
  { name: "MARTA", role: "Controls Technician" },
  { name: "Johnson Controls", role: "DDC Specialist" },
];

const SECTORS = [
  { icon: "shield-checkmark-outline" as const, label: "Defense & Naval" },
  { icon: "rocket-outline" as const, label: "Aerospace" },
  { icon: "medkit-outline" as const, label: "Healthcare" },
  { icon: "server-outline" as const, label: "Data Centers" },
  { icon: "flask-outline" as const, label: "Metrology Labs" },
  { icon: "business-outline" as const, label: "Government" },
];

export default function AboutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const [headshotError, setHeadshotError] = useState(false);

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
          ABOUT
        </Text>
        <Text style={[styles.heading, { color: colors.foreground }]}>
          Precision in every system
        </Text>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View
            style={[
              styles.avatarPlaceholder,
              { backgroundColor: colors.secondary, borderColor: colors.border },
            ]}
          >
            {headshotError ? (
              <LinearGradient
                colors={["#6366f1", "#8b5cf6"]}
                style={styles.headshotFallback}
              >
                <Ionicons name="person" size={36} color="#fff" />
              </LinearGradient>
            ) : (
              <Image
                source={require("@/assets/images/headshot.png")}
                style={styles.headshot}
                contentFit="cover"
                transition={300}
                onError={() => setHeadshotError(true)}
              />
            )}
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>
              Bobbi Jo Smith
            </Text>
            <Text style={[styles.profileTitle, { color: colors.primary }]}>
              Senior BAS / DDC Controls Specialist
            </Text>
            <Text
              style={[styles.profileSub, { color: colors.mutedForeground }]}
            >
              Metrology Facilities Expert
            </Text>
          </View>
        </View>

        <Text style={[styles.bio, { color: colors.mutedForeground }]}>
          With over two decades of experience, Bobbi Jo has built and validated
          mission-critical control systems for some of the most demanding
          environments on the planet — from naval shipyards and aerospace test
          facilities to international metrology labs and defense installations.
        </Text>

        <Text style={[styles.bio, { color: colors.mutedForeground }]}>
          Her work spans the full lifecycle: design consultation, panel
          integration, point-to-point validation, commissioning, and long-term
          system maintenance. She holds deep expertise in Honeywell, Trane,
          JCI Metasys, and Niagara 4 platforms.
        </Text>

        <Text style={[styles.subheading, { color: colors.foreground }]}>
          Career Experience
        </Text>

        {FIRMS.map((firm, i) => (
          <View
            key={firm.name}
            style={[
              styles.firmRow,
              {
                borderBottomColor: colors.border,
                borderBottomWidth: i < FIRMS.length - 1 ? 1 : 0,
              },
            ]}
          >
            <View
              style={[
                styles.firmDot,
                { backgroundColor: colors.primary + "33" },
              ]}
            >
              <View
                style={[styles.firmDotInner, { backgroundColor: colors.primary }]}
              />
            </View>
            <View style={styles.firmTextWrap}>
              <Text style={[styles.firmName, { color: colors.foreground }]}>
                {firm.name}
              </Text>
              <Text style={[styles.firmRole, { color: colors.mutedForeground }]}>
                {firm.role}
              </Text>
            </View>
          </View>
        ))}

        <Text style={[styles.subheading, { color: colors.foreground }]}>
          Sectors Served
        </Text>

        <View style={styles.sectorGrid}>
          {SECTORS.map((sector) => (
            <View
              key={sector.label}
              style={[
                styles.sectorCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Ionicons
                name={sector.icon}
                size={24}
                color={colors.primary}
                style={styles.sectorIcon}
              />
              <Text style={[styles.sectorLabel, { color: colors.foreground }]}>
                {sector.label}
              </Text>
            </View>
          ))}
        </View>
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
    marginBottom: 24,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  avatarPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
    overflow: "hidden",
  },
  headshot: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  headshotFallback: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontFamily: "Syne_700Bold",
    marginBottom: 4,
  },
  profileTitle: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  profileSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  bio: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 26,
    marginBottom: 16,
  },
  subheading: {
    fontSize: 20,
    fontFamily: "Syne_700Bold",
    marginTop: 8,
    marginBottom: 16,
  },
  firmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  firmDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  firmDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  firmTextWrap: {
    flex: 1,
  },
  firmName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 2,
  },
  firmRole: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  sectorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  sectorCard: {
    width: "47%",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  sectorIcon: {},
  sectorLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
});
