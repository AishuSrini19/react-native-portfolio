import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Linking,
    ScrollView,
    Modal,
    Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import cvFile from "../assets/Aishwarya_Resume_Frontend_Dev.pdf";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Asset } from "expo-asset";
import ContactPopup from "./ContactPopup";
// ...existing code...
export default function Home() {
    const navigation = useNavigation<any>();
    const [menuVisible, setMenuVisible] = useState(false);
const [openContact, setOpenContact] = useState(false);
    const navItems = [
        { key: "Home", label: "Home" },
        { key: "About", label: "About" },
        { key: "Projects", label: "Projects" },
        { key: "Skills", label: "Skills" },
        { key: "Testimony", label: "Testimony" },
    ];
  const handleDownload = async () => {
    try {
      // Load the local asset (PDF)
      const asset = Asset.fromModule(cvFile);
      await asset.downloadAsync(); // ensure it’s available locally

      // Share the local file (system dialog)
      await Sharing.shareAsync(asset.localUri || "");
    } catch (error) {
      console.error("Error sharing PDF:", error);
    }
  };
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* BURGER ICON */}
            <TouchableOpacity
                style={styles.burgerButton}
                onPress={() => setMenuVisible(true)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <Ionicons name="menu" size={30} color="#fff" />
            </TouchableOpacity>

            {/* LEFT PANEL */}
            <View style={styles.leftPanel}>
                <Text style={styles.name}>Aishwarya Srinivasan</Text>

                <View style={styles.socialIcons}>
                    <TouchableOpacity
                        onPress={() =>
                            Linking.openURL(
                                "https://www.linkedin.com/in/aishwarya-srinivasan23/"
                            )
                        }
                        style={styles.iconButton}
                    >
                        <Ionicons name="logo-linkedin" size={28} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* CENTERED IMAGE OVERLAP - placed between panels so it visually sits on top/bottom */}
            <View style={styles.profileCircle}>
                <Image
                    source={require("../assets/Crop_face.jpg")}
                    style={styles.profileImage}
                />
            </View>

            {/* RIGHT PANEL */}
            <View style={styles.rightPanel}>
                <View style={styles.textBox}>
                    <Text style={styles.subtitle}>Web Developer</Text>
                    <Text style={styles.title}>Aishwarya Srinivasan</Text>
                    <Text style={styles.description}>
                        I’m a passionate frontend developer who loves building scalable and
                        user-friendly applications. I focus on clean code, modern UI design,
                        and seamless user experiences across devices.
                    </Text>

                    <TouchableOpacity
                        style={styles.cvButton}
                       onPress={handleDownload}
                    >
                        <Text style={styles.cvButtonText}>Download CV</Text>
                    </TouchableOpacity>

                      <TouchableOpacity style={styles.button} onPress={() => setOpenContact(true)} activeOpacity={0.8}>
      <Text style={styles.text}>Contact</Text>
    </TouchableOpacity>
     <ContactPopup open={openContact} onClose={() => setOpenContact(false)} />
                </View>
            </View>

            {/* MENU MODAL */}
            <Modal visible={menuVisible} transparent animationType="fade">
                <Pressable style={styles.modalOverlay} onPress={() => setMenuVisible(false)}>
                    <View style={styles.menuBox}>
                        {navItems.map((item) => (
                            <TouchableOpacity
                                key={item.key}
                                style={styles.menuItem}
                                onPress={() => {
                                    setMenuVisible(false);
                                    navigation.navigate(item.key);
                                }}
                            >
                                <Text style={styles.menuText}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            style={[styles.menuItem, styles.closeItem]}
                            onPress={() => setMenuVisible(false)}
                        >
                            <Text style={[styles.menuText, { color: "#ef3e36" }]}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
        </ScrollView>
    );
}
// ...existing code...

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111",
        position: "relative", // allow overlap positioning
    },
    content: {
        paddingTop: 40,
        paddingBottom: 40, // space for overlap
        alignItems: "stretch",
    },
    burgerButton: {
        position: "absolute",
        top: 60,
        left: 14,
        zIndex: 30,
        backgroundColor: "transparent",
        padding: 6,
    },
     button: {
  

    backgroundColor: "#ef3e36",
    borderRadius: 25,
    paddingVertical: 10,    // same as py: "0.4rem"
    paddingHorizontal: 25, // same as px: "1.5rem"
   alignSelf: "flex-start",
        marginTop: 24,

  },
  text: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
    textTransform: "none",
  },
    leftPanel: {
        backgroundColor: "#ef3e36",
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: "center",
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    name: {
        fontFamily: "DancingScript-Italic",
        fontSize: 22,
        color: "#fff",
        fontWeight: "600",
        bottom:15,
    },
    socialIcons: {
        flexDirection: "row",
        marginBottom: 15,
    },
    iconButton: {
        marginRight: 16, // spacing if you add more icons later
    },
    rightPanel: {
        backgroundColor: "#111",
        paddingHorizontal: 30,
        paddingVertical: 60, // a bit more to show separation with the overlapping image
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
        marginTop: 0,
    },
    textBox: {
        marginTop: 8,
    },
    subtitle: {
        color: "#b3b3b3",
        fontSize: 18,
    },
    title: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "700",
        marginTop: 6,
    },
    description: {
        color: "#aaa",
        marginTop: 16,
        lineHeight: 24,
        fontSize: 16,
    },
    cvButton: {
        borderWidth: 1,
        borderColor: "#ef3e36",
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 25,
        alignSelf: "flex-start",
        marginTop: 24,
    },
    cvButtonText: {
        color: "#ef3e36",
        fontWeight: "600",
    },
    profileCircle: {
        alignSelf: "center",
        marginTop: -50, // pull the circle up so top half overlays the bottom of leftPanel and bottom half sits on top of rightPanel
        width: 220,
        height: 220,
        borderRadius: 110,
        overflow: "hidden",
        backgroundColor: "#fff",
        elevation: 10,
        zIndex: 20,
        borderWidth: 4,
        borderColor: "#ef3e36",
    },
    profileImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },

    /* modal / menu styles */
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "center",
        alignItems: "center",
    },
    menuBox: {
        width: 260,
        backgroundColor: "#111",
        borderRadius: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: "#ef3e36",
        alignItems: "stretch",
    },
    menuItem: {
        paddingVertical: 14,
        paddingHorizontal: 18,
        borderBottomColor: "#222",
        borderBottomWidth: 1,
    },
    menuText: {
        color: "#fff",
        fontSize: 16,
    },
    closeItem: {
        borderBottomWidth: 0,
        alignItems: "center",
    },
});