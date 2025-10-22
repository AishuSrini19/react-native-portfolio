// ...existing code...
import React, { useState } from "react";
import {
  TouchableOpacity,
  Modal,
  Pressable,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const navItems = [
  { key: "Home", label: "Home" },
  { key: "About", label: "About" },
  { key: "Projects", label: "Projects" },
  { key: "Skills", label: "Skills" },
  { key: "Testimony", label: "Testimony" },
];

export default function BurgerMenu() {
  const navigation = useNavigation<any>();
  const [visible, setVisible] = useState(false);

  return (
    <>
      <TouchableOpacity
        style={styles.burgerButton}
        onPress={() => setVisible(true)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="menu" size={28} color="#fff" />
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setVisible(false)}>
          <View style={styles.menuBox}>
            {navItems.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={styles.menuItem}
                onPress={() => {
                  setVisible(false);
                  navigation.navigate(item.key);
                }}
              >
                <Text style={styles.menuText}>{item.label}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[styles.menuItem, styles.closeItem]}
              onPress={() => setVisible(false)}
            >
              <Text style={[styles.menuText, { color: "#ef3e36" }]}>Close</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  burgerButton: {
    position: "absolute",
    top: 40, // adjust to move down/up
    left: 14,
    zIndex: 50,
    padding: 6,
  },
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