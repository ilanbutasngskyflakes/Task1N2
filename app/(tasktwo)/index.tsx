import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

interface CustomButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  borderRadius?: number;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  borderWidth?: number;
  shadowColor?: string;
  shadowOpacity?: number;
  shadowRadius?: number;
  elevation?: number;
}

function CustomButton({
  label,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
  fullWidth = false,
  icon,
  style,
  textStyle,
  borderRadius = 8,
  backgroundColor,
  textColor,
  borderColor,
  borderWidth,
  shadowColor = "#000",
  shadowOpacity = 0.25,
  shadowRadius = 3.84,
  elevation = 5,
}: CustomButtonProps) {
  const isSecondary = variant === "secondary";

  const getPadding = () => {
    switch (size) {
      case "small":
        return { padding: 8 };
      case "large":
        return { padding: 16 };
      default:
        return { padding: 12 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case "small":
        return 14;
      case "large":
        return 18;
      default:
        return 16;
    }
  };

  const buttonStyle = {
    backgroundColor: backgroundColor || (isSecondary ? "#fff" : "#db5079"),
    borderColor: borderColor || "#db5079",
    borderWidth: borderWidth ?? (isSecondary ? 2 : 0),
    borderRadius,
    ...getPadding(),
    shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity,
    shadowRadius,
    elevation,
  };

  const textColorValue = textColor || (isSecondary ? "#db5079" : "#fff");

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        buttonStyle,
        pressed &&
          !disabled && [
            isSecondary ? styles.secondaryPressed : styles.primaryPressed,
          ],
        disabled && styles.disabled,
        fullWidth && { width: "100%" },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      {({ pressed }) => (
        <Text
          style={[
            styles.text,
            {
              color:
                pressed && isSecondary && !disabled ? "#fff" : textColorValue,
              fontSize: getFontSize(),
            },
            textStyle,
          ]}
        >
          {icon && icon}
          {label}
        </Text>
      )}
    </Pressable>
  );
}

function ControlInput({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}) {
  return (
    <View style={styles.controlGroup}>
      <Text style={styles.controlLabel}>{label}:</Text>
      <TextInput
        style={styles.controlInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
    </View>
  );
}

export default function TaskOne() {
  const [buttonLabel, setButtonLabel] = useState("Customized");
  const [bgColor, setBgColor] = useState("#db5079");
  const [textColor, setTextColor] = useState("#fff");
  const [borderColor, setBorderColor] = useState("#db5079");
  const [borderRadius, setBorderRadius] = useState("8");
  const [borderWidth, setBorderWidth] = useState("0");
  const [buttonSize, setButtonSize] = useState<"small" | "medium" | "large">(
    "medium",
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Button Customizer</Text>

      {/* Customizer Controls */}
      <View style={styles.controlsSection}>
        <Text style={styles.sectionTitle}>Customize Button</Text>

        <ControlInput
          label="Button Label"
          value={buttonLabel}
          onChangeText={setButtonLabel}
        />

        <ControlInput
          label="Background Color"
          value={bgColor}
          onChangeText={setBgColor}
        />

        <ControlInput
          label="Text Color"
          value={textColor}
          onChangeText={setTextColor}
        />

        <ControlInput
          label="Border Color"
          value={borderColor}
          onChangeText={setBorderColor}
        />

        <ControlInput
          label="Border Radius"
          value={borderRadius}
          onChangeText={setBorderRadius}
        />

        <ControlInput
          label="Border Width"
          value={borderWidth}
          onChangeText={setBorderWidth}
        />

        {/* Size Selector */}
        <View style={styles.controlGroup}>
          <Text style={styles.controlLabel}>Size:</Text>
          <View style={styles.sizeButtons}>
            {(["small", "medium", "large"] as const).map((sz) => (
              <Pressable
                key={sz}
                style={[
                  styles.sizeButton,
                  buttonSize === sz && styles.activeSizeButton,
                ]}
                onPress={() => setButtonSize(sz)}
              >
                <Text
                  style={[
                    styles.sizeButtonText,
                    buttonSize === sz && styles.activeSizeButtonText,
                  ]}
                >
                  {sz}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>

      {/* Preview */}
      <View style={styles.previewSection}>
        <Text style={styles.sectionTitle}>Preview</Text>
        <View style={styles.previewBox}>
          <CustomButton
            label={buttonLabel}
            onPress={() => alert("Button Pressed!")}
            backgroundColor={bgColor}
            textColor={textColor}
            borderColor={borderColor}
            borderRadius={parseInt(borderRadius) || 8}
            borderWidth={parseInt(borderWidth) || 0}
            size={buttonSize}
            fullWidth
          />
        </View>
      </View>

      {/* Color Presets */}
      <View style={styles.presetsSection}>
        <Text style={styles.sectionTitle}>Color Presets</Text>
        <View style={styles.presetButtons}>
          <Pressable
            style={[styles.presetButton, { backgroundColor: "#db5079" }]}
            onPress={() => {
              setBgColor("#db5079");
              setTextColor("#fff");
              setBorderColor("#db5079");
            }}
          >
            <Text style={styles.presetText}>Pink</Text>
          </Pressable>
          <Pressable
            style={[styles.presetButton, { backgroundColor: "#6c5ce7" }]}
            onPress={() => {
              setBgColor("#6c5ce7");
              setTextColor("#fff");
              setBorderColor("#6c5ce7");
            }}
          >
            <Text style={styles.presetText}>Purple</Text>
          </Pressable>
          <Pressable
            style={[styles.presetButton, { backgroundColor: "#00b894" }]}
            onPress={() => {
              setBgColor("#00b894");
              setTextColor("#fff");
              setBorderColor("#00b894");
            }}
          >
            <Text style={styles.presetText}>Green</Text>
          </Pressable>
          <Pressable
            style={[styles.presetButton, { backgroundColor: "#fdcb6e" }]}
            onPress={() => {
              setBgColor("#fdcb6e");
              setTextColor("#333");
              setBorderColor("#fdcb6e");
            }}
          >
            <Text style={styles.presetText}>Yellow</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },
  controlsSection: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  controlGroup: {
    marginBottom: 15,
  },
  controlLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  controlInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#f9f9f9",
  },
  sizeButtons: {
    flexDirection: "row",
    gap: 10,
  },
  sizeButton: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#ddd",
    alignItems: "center",
  },
  activeSizeButton: {
    borderColor: "#db5079",
    backgroundColor: "#ffebf0",
  },
  sizeButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },
  activeSizeButtonText: {
    color: "#db5079",
  },
  previewSection: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  previewBox: {
    paddingVertical: 30,
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  presetsSection: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 40,
  },
  presetButtons: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  presetButton: {
    flex: 1,
    minWidth: "45%",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  presetText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  text: {
    fontWeight: "600",
  },
  secondaryPressed: {
    backgroundColor: "#d94f7c",
    opacity: 0.8,
  },
  primaryPressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
});
