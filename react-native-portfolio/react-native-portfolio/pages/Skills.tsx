import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  ScrollView,
} from "react-native";
import BurgerMenu from "../components/BurgerMenu";

const { width } = Dimensions.get("window");

const skills = [
  { name: "React", img: require("../assets/react.jpg") },
  { name: "Redux", img: require("../assets/Redux.png") },
  { name: "Redux-Saga", img: require("../assets/redux-saga.png") },
  { name: "JavaScript", img: require("../assets/javascript.png") },
  { name: "HTML5", img: require("../assets/html.png") },
  { name: "CSS3", img: require("../assets/css.png") },
  { name: "TypeScript", img: require("../assets/typescript.png") },
  { name: "Node.js", img: require("../assets/node.png") },
  { name: "Git / GitHub", img: require("../assets/git.png") },
  { name: "Figma", img: require("../assets/figma.jpg") },
  { name: "Azure DevOps", img: require("../assets/Azure-DevOps-Logo.png") },
  { name: "Visual Studio", img: require("../assets/Visual_Studio_Code_icon.png") },
  { name: "Confluence", img: require("../assets/Confluence-Emblem.png") },
  { name: "Google Cloud", img: require("../assets/googlecloud.png") },
  { name: "JIRA", img: require("../assets/Atlassian-Jira-Logo-Vector.png") },
  { name: "Docker", img: require("../assets/docker.png") },
  { name: "Canva", img: require("../assets/canva.jpg") },
  { name: "Android Studio", img: require("../assets/Android_Studio_Logo_2024.png") },
];

export default function Skills() {
  const CARD_WIDTH = 140;
  const SPACING = 16; // marginHorizontal * 2
  const row1 = skills.slice(0, 9);
  const row2 = skills.slice(9, 18);

  const totalWidth1 = (CARD_WIDTH + SPACING) * row1.length * 2; // duplicated
  const totalWidth2 = (CARD_WIDTH + SPACING) * row2.length * 2;

  // use single Animated.Value so both rows move together in same direction
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const longest = Math.max(totalWidth1, totalWidth2);
    const toValue = -longest / 2;
    const duration = 12000;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scrollX, {
          toValue,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(scrollX, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [scrollX, totalWidth1, totalWidth2]);

  const renderRow = (rowSkills: typeof skills, animValue: Animated.Value, totalWidth: number) => (
    <Animated.View
      style={[
        styles.skillsRow,
        {
          width: totalWidth,
          minWidth: totalWidth,
       
          transform: [{ translateX: animValue }],
        },
      ]}
    >
      {[...rowSkills, ...rowSkills].map((skill, index) => (
        <View key={`${skill.name}-${index}`} style={styles.card}>
          <Image source={skill.img} style={styles.image} />
          <Text style={styles.skillName}>{skill.name}</Text>
        </View>
      ))}
    </Animated.View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <BurgerMenu />
      <Text style={styles.heading}>Building Blocks of My Code</Text>

      {/* Row 1 */}
      <View style={styles.rowWrapper}>{renderRow(row1, scrollX, totalWidth1)}</View>

      {/* Row 2 (moves the same as row 1) */}
      <View style={styles.rowWrapper}>{renderRow(row2, scrollX, totalWidth2)}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  content: {
    alignItems: "stretch",   // changed from "center" -> let rowWrapper be full width
    justifyContent: "center",
    paddingVertical: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#ef3e36",
    marginBottom: 40,
    letterSpacing: 1,
    marginTop: 30,
  },
  rowWrapper: {
    overflow: "hidden",
    width: "100%",
    marginBottom: 30,
  },
  skillsRow: {
    flexDirection: "row",
    flexWrap: "nowrap",
  },
  card: {
    width: 140,
    height: 140,
    backgroundColor: "#1c1c1c",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#ef3e36",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ef3e36",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    marginHorizontal: 8,
    elevation: 8,
  },
  image: {
    width: 60,
    height: 60,
    marginBottom: 12,
    resizeMode: "contain",
  },
  skillName: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
    fontSize: 14,
  },
});