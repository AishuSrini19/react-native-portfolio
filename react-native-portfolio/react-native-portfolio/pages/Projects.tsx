import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
} from "react-native";
import BurgerMenu from "../components/BurgerMenu"; // <- fixed path

const { width } = Dimensions.get("window");

const projects = [
  {
    title: "Virtual Avatar",
    image: require("../assets/avatar.jpg"),
    description:
      "Built an interactive virtual avatar using Google Cloud Vertex AI, React, and Three.js, with Rhubarb for lip-sync and Node.js for voice detection and real-time AI-driven interactions.",
  },
  {
    title: "Nurse Assistant",
    image: require("../assets/nurse.jpg"),
    description:
      "Developed an AI-powered Nurse Assistant using GCP to summarize patient history, set medicine reminders, and analyze X-rays, improving shift handovers and patient care efficiency.",
  },
  {
    title: "Code Generation Portal",
    image: require("../assets/code-generation.jpg"),
    description:
      "Built an automated Code Generation Portal using React, Redux, and Node.js that generates project artifacts, code, and test scripts, and deploys applications to GCP with seamless JIRA integration.",
  },
  {
    title: "Delta Airlines",
    image: require("../assets/delta.jpg"),
    description:
      "Designed and maintained Delta Airlines’ Gate Agent Modules, delivering feature enhancements and CRs to improve passenger processing, check-in efficiency, and gate operations.",
  },
  {
    title: "Microsoft BOHS Logistics Portal",
    image: require("../assets/logistics.jpg"),
    description:
      "Developed a Logistics Portal for Microsoft using React, Redux, and Saga to track shipments and inventory, enhancing operational visibility and workflow efficiency.",
  },
  {
    title: "AI-Powered Learning Platform",
    image: require("../assets/learning.jpg"),
    description:
      "Built an AI-powered learning and streaming platform that uses agentic AI to guide students in real-time, generate session summaries, and create quiz-based engagement.",
  },
  {
    title: "AI Care Companion for Alzheimer’s Patients",
    image: require("../assets/elder.jpg"),
    description:
      "Developed an empathetic AI Care Companion that helps Alzheimer’s patients with reminders, exercises, and daily conversations to provide companionship and cognitive support.",
  },
];

export default function Projects() {
  return (
    <View style={styles.container}>
      {/* render BurgerMenu outside the ScrollView so its absolute positioning stays visible */}
      <BurgerMenu />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>My Journey in Code</Text>

        <FlatList
          data={projects}
          keyExtractor={(item, index) => index.toString()}
          numColumns={width > 768 ? 3 : 1} // responsive columns
          columnWrapperStyle={
            width > 768 ? { justifyContent: "space-between" } : undefined
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.cardContent}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
          )}
          scrollEnabled={false}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    position: "relative", // allow absolute-positioned BurgerMenu to show
    paddingTop: 36, // move content down so burger is not overlapped by status bar
  },
  scroll: {
    flex: 1,
  },
  content: {
    alignItems: "center",
    paddingVertical: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#ef3e36",
    marginBottom: 24,
    textAlign: "center",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#ef3e36",
    marginBottom: 20,
    flex: 1,
    marginHorizontal: 6,
    shadowColor: "#ef3e36",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  image: {
    width: "100%",
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    resizeMode: "cover",
  },
  cardContent: {
    padding: 14,
  },
  title: {
    color: "#ef3e36",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    color: "#ccc",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "justify",
  },
});