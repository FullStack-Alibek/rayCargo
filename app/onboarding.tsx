import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height, width } = Dimensions.get("window");

const onboardingPages = [
  {
    title: "Welcome!",
    subtitle: "This is your app onboarding screen",
    image: require("../assets/onBoarding/courier.png"),
  },
  {
    title: "Track",
    subtitle: "Track your shipments easily",
    image: require("../assets/onBoarding/curier.png"),
  },
  {
    title: "Get Started",
    subtitle: "Let’s get started!",
    image: require("../assets/onBoarding/delevr.png"),
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(0);

  const scheme = useColorScheme();
  const colors = Colors[scheme ?? "light"];

  const finishOnboarding = async () => {
    await AsyncStorage.setItem("@viewedOnboarding", "true");
    router.replace("/(auth)/register");
  };

  const nextPage = () => {
    if (currentPage < onboardingPages.length - 1) {
      setCurrentPage((p) => p + 1);
    } else {
      finishOnboarding();
    }
  };

  const page = onboardingPages[currentPage];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Image source={page.image} style={styles.image} resizeMode="contain" />

      <View style={[styles.overlay, { backgroundColor: colors.background }]}>
        {/* TEXT */}
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.text }]}>
            {page.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.icon }]}>
            {page.subtitle}
          </Text>
        </View>

        {/* DOTS */}
        <View style={styles.dots}>
          {onboardingPages.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === currentPage ? colors.tint : colors.border,
                  width: i === currentPage ? 20 : 8,
                },
              ]}
            />
          ))}
        </View>

        {/* BUTTONS */}
        <View style={styles.buttons}>
          <TouchableOpacity onPress={finishOnboarding}>
            <Ionicons name="arrow-back" style={[styles.skip, { color: colors.icon }]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextBtn, { backgroundColor: colors.tint }]}
            onPress={nextPage}
          >
            <Ionicons
              name={
                currentPage === onboardingPages.length - 1
                  ? "checkmark"
                  : "arrow-forward"
              }
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width,
    height: height * 0.55,
  },
  overlay: {
    flex: 1,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    padding: 24,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 12,
    boxShadow: "0px -6px 20px rgba(0,0,0,0.15)",
  },

  textContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 12,
    textAlign: "center",
    lineHeight: 22,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  skip: {
    fontSize: 24,
  },
  nextBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
  }
});
