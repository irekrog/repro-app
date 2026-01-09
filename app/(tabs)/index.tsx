import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { useRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function HomeScreen() {
  const sheet = useRef<TrueSheet>(null);

  const present = async () => {
    await sheet.current?.present();
    console.log("Sheet has been opened! 🎉");
  };

  const dismiss = async () => {
    await sheet.current?.dismiss();
    console.log("Sheet has been closed 👋");
  };

  return (
    <>
      <View style={styles.container}>
        <ThemedText
          type="defaultSemiBold"
          style={styles.button}
          onPress={present}
        >
          Open Bottom Sheet
        </ThemedText>
      </View>
      <TrueSheet ref={sheet} detents={[0.9]} cornerRadius={24} scrollable>
        <ThemedView style={styles.sheetHeader}>
          <ThemedText type="title" style={styles.sheetTitle}>
            Welcome to Bottom Sheet!
          </ThemedText>
          <ThemedText style={styles.sheetSubtitle}>
            Drag down to close or scroll the content below.
          </ThemedText>
        </ThemedView>
        <ScrollView nestedScrollEnabled style={styles.scrollView}>
          <ThemedView style={styles.scrollContent}>
            {Array.from({ length: 20 }, (_, i) => (
              <ThemedView key={i} style={styles.listItem}>
                <ThemedText type="subtitle">Item {i + 1}</ThemedText>
                <ThemedText>
                  This is sample content for item #{i + 1}. You can scroll this
                  list up and down within the bottom sheet. ScrollView supports
                  nested scrolling, so you can drag the sheet from anywhere
                  within the scroll area.
                </ThemedText>
              </ThemedView>
            ))}
            <ThemedView style={styles.buttonContainer}>
              <ThemedText
                type="defaultSemiBold"
                style={[styles.button, styles.dismissButton]}
                onPress={dismiss}
              >
                Close Sheet
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ScrollView>
      </TrueSheet>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  button: {
    backgroundColor: "#007AFF",
    color: "white",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    textAlign: "center",
    minWidth: 150,
  },
  buttonContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  dismissButton: {
    backgroundColor: "#FF3B30",
  },
  sheetHeader: {
    padding: 24,
    paddingBottom: 16,
    alignItems: "center",
  },
  sheetTitle: {
    marginBottom: 8,
    textAlign: "center",
  },
  sheetSubtitle: {
    textAlign: "center",
    lineHeight: 20,
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 0,
  },
  listItem: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
});
