import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Switch,
} from "react-native";
import { api } from "../lib/api";

export default function ChapterOptionsModal({
  visible,
  onClose,
  chapter,
  token,
}) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isOutOfOrder, setIsOutOfOrder] = useState(false);

  useEffect(() => {
	if(!visible){
		setIsOutOfOrder(false);
	}
	let cancelled = false;
	var outOfOrder = chapter?.outOfOrderSections ?? 0;
	setIsOutOfOrder((outOfOrder == 0)? false: true);
  }, [visible, chapter, token]);

  async function handleSubmit(){
  	const body = {
		outOfOrderSections: (isOutOfOrder == false)? 0:1
	}
	setSaving(true)
	try{
		await api.patch(
			`/chapters/${chapter.courseId}/chapters/${chapter.id}/update`,
			body,
			token
		);
		Alert.alert("Success", "Chapter updated successfully.");
		onClose?.();
	}catch(error){
		console.error(error);
		Alert.alert(
			"Error",
			"Unable to update the section."
		);
	} finally {
		setSaving(false);
	}
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Chapter Options:</Text>

            <Pressable
              onPress={onClose}
              disabled={saving}
            >
              <Text style={styles.closeButton}>×</Text>
            </Pressable>
          </View>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : tags.length === 0 ? (
            <Text style={styles.emptyText}>
              No tags were found for this section.
            </Text>
          ) : (
            <ScrollView>
	      	<View style={styles.tagRow}>
                  <View style={styles.tagInfo}>
                    <Text style={styles.tagName}>Allow Out Of Order Section Completion:</Text>
                  </View>

                 <Switch
                	value={isOutOfOrder}
                	onValueChange={setIsOutOfOrder}
          	 />

		</View>

            </ScrollView>
          )}

          <View style={styles.actions}>
            <Pressable
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <Pressable
              style={[
                styles.button,
                styles.saveButton,
                saving && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={loading || saving}
            >
              {saving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveButtonText}>Save</Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modal: {
    maxHeight: "85%",
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  closeButton: {
    fontSize: 30,
    color: "#666",
  },
  description: {
    marginBottom: 16,
    color: "#555",
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  tagInfo: {
    flex: 1,
  },
  tagName: {
    fontSize: 16,
    fontWeight: "600",
  },
  maximumText: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },
  input: {
    width: 75,
    height: 44,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    textAlign: "center",
  },
  emptyText: {
    paddingVertical: 20,
    color: "#666",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 20,
  },
  button: {
    minWidth: 90,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingHorizontal: 18,
  },
  cancelButton: {
    backgroundColor: "#eee",
  },
  cancelButtonText: {
    color: "#333",
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: "#2563eb",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  disabledButton: {
    opacity: 0.6,
  },
});

