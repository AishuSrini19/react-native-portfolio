import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Pressable,
} from "react-native";
import { Ionicons, MaterialIcons, Entypo, FontAwesome5 } from "@expo/vector-icons";

interface ContactPopupProps {
  open: boolean;
  onClose: () => void;
}

const ContactPopup: React.FC<ContactPopupProps> = ({ open, onClose }) => {
  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Background overlay */}
      <Pressable style={styles.overlay} onPress={onClose}>
        {/* Press outside to close */}
      </Pressable>

      {/* Centered modal card */}
      <View style={styles.modalContainer}>
        {/* Close button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Ionicons name="close" size={26} color="#ef3e36" />
        </TouchableOpacity>

        <Text style={styles.title}>Contact Details</Text>

        {/* Contact info rows */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <FontAwesome5 name="phone" size={18} color="#ef3e36" style={styles.icon} />
            <Text style={styles.text}>+1 (902) 877-1326</Text>
          </View>

          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={20} color="#ef3e36" style={styles.icon} />
            <Text style={styles.text}>aishwarya.loksh@gmail.com</Text>
          </View>

          <View style={styles.infoRow}>
            <Entypo name="location-pin" size={20} color="#ef3e36" style={styles.icon} />
            <Text style={styles.text}>Halifax, NS, Canada</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="logo-linkedin" size={20} color="#ef3e36" style={styles.icon} />
            <Text
              style={[styles.text, styles.link]}
              onPress={() =>
                Linking.openURL(
                  "https://www.linkedin.com/in/aishwarya-srinivasan23/"
                )
              }
            >
              linkedin.com/in/aishwarya-srinivasan23/
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ContactPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  modalContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -175 }, { translateY: -200 }],
    width: 350,
    backgroundColor: "rgba(17,17,17,0.95)",
    borderColor: "#ef3e36",
    borderWidth: 2,
    borderRadius: 16,
    padding: 24,
    shadowColor: "#ef3e36",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  title: {
    color: "#ef3e36",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  infoSection: {
    marginTop: 20,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    color: "#fff",
    fontSize: 15,
    flexShrink: 1,
  },
  link: {
    color: "#1e90ff",
    textDecorationLine: "underline",
  },
});
