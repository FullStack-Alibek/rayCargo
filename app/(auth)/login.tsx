import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Image, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { z } from "zod";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const schema = z.object({
  phone: z.string().regex(
    /^(\+998|998)?\d{9}$/,
    "Telefon raqam noto'g'ri. Masalan: +998901234567"
  ),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const router = useRouter();
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? "light"];

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("LOGIN DATA", data);
    router.replace("/(tabs)");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image source={require("@/assets/images/rayCargo.png")} style={styles.image} />
        <Text style={[styles.title, { color: colors.text }]}>
          Login
        </Text>
        <Text style={[styles.subtitle, { color: colors.icon }]}>
          Login to continue
        </Text>
      </View>

      {/* FORM CARD */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.background,
            borderColor: colors.border,
          },
        ]}
      >
        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Phone number"
              mode="outlined"
              keyboardType="phone-pad"
              left={<TextInput.Icon icon="phone" />}
              value={value}
              onChangeText={onChange}
              error={!!errors.phone}
              outlineColor={colors.backgroundColor}
              activeOutlineColor={colors.backgroundColor}
              style={styles.input}
            />
          )}
        />
        {!!errors.phone && (
          <Text style={styles.error}>{errors.phone.message}</Text>
        )}

        {/* BUTTON */}
        <Button
          mode="contained"
          onPress={handleSubmit(onSubmit)}
          contentStyle={styles.buttonContent}
          style={[styles.button, { backgroundColor: colors.backgroundColor }]}
        >
          Login
        </Button>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={{ color: colors.icon }}>
          Don't have an account?
        </Text>
        <Text
          style={[styles.link, { color: colors.backgroundColor }]}
          onPress={() => router.push("/(auth)/register")}
        >
          Register
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },

  header: {
    marginBottom: 32,
  },

  image: {
    width: 200,
    height: 200,
    alignSelf: "center",
    borderRadius: 50
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    alignSelf: "center"
  },

  subtitle: {
    fontSize: 16,
    marginTop: 8,
    alignSelf: "center"
  },

  card: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },

  input: {
    marginBottom: 12,
  },

  error: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 8,
  },

  button: {
    marginTop: 12,
    borderRadius: 12,
  },

  buttonContent: {
    height: 52,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
    gap: 6,
  },

  link: {
    fontWeight: "600",
  },
});
