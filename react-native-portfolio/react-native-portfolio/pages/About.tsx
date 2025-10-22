import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import BurgerMenu from "../components/BurgerMenu";

const { width } = Dimensions.get("window");

export default function About() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* LEFT PANEL */}
      <BurgerMenu />
      <View style={styles.leftPanel}>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/work.jpg")} // 👈 same path as your asset
            style={styles.image}
          />
        </View>
      </View>

      {/* RIGHT PANEL */}
      <View style={styles.rightPanel}>
        <Text style={styles.heading}>Who I Am?</Text>
        <Text style={styles.bodyText}>
          I’m <Text style={styles.bold}>Aishwarya Srinivasan</Text>, a passionate
          Frontend Developer who loves building elegant, user-focused web
          applications. I enjoy blending creativity with clean code to craft
          interfaces that are both beautiful and functional.{"\n\n"}
          With a strong foundation in modern JavaScript frameworks and responsive
          design, I focus on building scalable, maintainable, and
          performance-optimized solutions. My goal is to create seamless
          experiences that connect design and technology.{"\n\n"}
          Outside of work, I love learning emerging technologies, exploring
          design trends, and mentoring new developers.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  content: {
    flexDirection: width > 768 ? "row" : "column", // ✅ Responsive layout
    alignItems: "center",
    justifyContent: "center",
  },
  leftPanel: {
    flex: 1,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  imageContainer: {
    width: 250,
    height: 250,
    borderRadius: 125,
    overflow: "hidden",
    borderWidth: 6,
    borderColor: "#ef3e36",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10, // Android shadow
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  rightPanel: {
    flex: 1.2,
    backgroundColor: "#222",
    padding: 24,
    justifyContent: "center",
  },
  heading: {
    color: "#ef3e36",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
    letterSpacing: 1,
  },
  bodyText: {
    color: "#ccc",
    fontSize: 16,
    lineHeight: 26,
  },
  bold: {
    fontWeight: "700",
    color: "#fff",
  },
});
