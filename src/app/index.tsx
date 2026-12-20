import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Təkrar istifadə olunan komponent
type FormFieldProps = {
  title: string;
  value: string;
  placeholder: string;
  error: string;
  keyboardType?: "default" | "decimal-pad";
  onChangeText: (text: string) => void;
};

function FormField({
  title,
  value,
  placeholder,
  error,
  keyboardType = "default",
  onChangeText,
}: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{title}</Text>

      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export default function Index() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [nameError, setNameError] = useState("");
  const [amountError, setAmountError] = useState("");
  const [categoryError, setCategoryError] = useState("");

  const categories = ["Ərzaq", "Nəqliyyat", "Əyləncə"];

  const addExpense = () => {
    let valid = true;

    setNameError("");
    setAmountError("");
    setCategoryError("");

    if (!name.trim()) {
      setNameError("Ad boş ola bilməz");
      valid = false;
    }

    const number = Number(amount.replace(",", "."));

    if (!amount.trim() || !Number.isFinite(number) || number <= 0) {
      setAmountError("Məbləğ 0-dan böyük olmalıdır");
      valid = false;
    }

    if (!category) {
      setCategoryError("Kateqoriya seçilməlidir");
      valid = false;
    }

    if (!valid) return;

    Alert.alert("Uğurlu!", `${category}: ${number} ₼ əlavə olundu`);

    setName("");
    setAmount("");
    setCategory("");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Xərc Dəftəri</Text>

        <Text style={styles.subtitle}>Yeni xərc əlavə et</Text>

        <FormField
          title="Xərcin adı"
          value={name}
          placeholder="Məsələn: Market"
          error={nameError}
          onChangeText={setName}
        />

        <FormField
          title="Məbləğ (₼)"
          value={amount}
          placeholder="Məsələn: 12"
          error={amountError}
          keyboardType="decimal-pad"
          onChangeText={setAmount}
        />

        <Text style={styles.label}>Kateqoriya</Text>

        <View style={styles.categories}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.selectedCategory,
              ]}
              onPress={() => {
                setCategory(item);
                setCategoryError("");
              }}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {categoryError !== "" && (
          <Text style={styles.error}>{categoryError}</Text>
        )}

        <TouchableOpacity style={styles.addButton} onPress={addExpense}>
          <Text style={styles.addButtonText}>Xərc əlavə et</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f3f4f6",
    padding: 24,
    paddingTop: 65,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1e293b",
  },
  subtitle: {
    fontSize: 17,
    textAlign: "center",
    color: "#64748b",
    marginTop: 10,
    marginBottom: 30,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#334155",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
  },
  error: {
    color: "#dc2626",
    fontSize: 13,
    marginTop: 5,
  },
  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 5,
    marginBottom: 8,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 13,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 9,
    alignItems: "center",
  },
  selectedCategory: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  categoryText: {
    fontSize: 13,
    color: "#334155",
    fontWeight: "600",
  },
  selectedText: {
    color: "white",
  },
  addButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
    marginBottom: 30,
  },
  addButtonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});
