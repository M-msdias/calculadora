import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

export default function Index() {
  const [idade, setIdade] = useState("");
  const [dia, setDia] = useState("");
  const [mes, setMes] = useState("");
  const [anoNascimento, setAnoNascimento] = useState<number | null>(null);

  useEffect(() => {
    const idadeNum = parseInt(idade);
    const diaNum = parseInt(dia);
    const mesNum = parseInt(mes);

    if (!isNaN(idadeNum) && !isNaN(diaNum) && !isNaN(mesNum)) {
      const hoje = new Date();

      const anoAtual = hoje.getFullYear();
      const mesAtual = hoje.getMonth() + 1;
      const diaAtual = hoje.getDate();

      let anoCalculado = anoAtual - idadeNum;

      if (mesNum > mesAtual || (mesNum === mesAtual && diaNum > diaAtual)) {
        anoCalculado -= 1;
      }

      setAnoNascimento(anoCalculado);
    } else {
      setAnoNascimento(null);
    }
  }, [idade, dia, mes]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.title}>Calculadora de Ano de Nascimento</Text>

      <TextInput
        style={styles.input}
        placeholder="Idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      <TextInput
        style={styles.input}
        placeholder="Dia de nascimento"
        keyboardType="numeric"
        value={dia}
        onChangeText={setDia}
      />

      <TextInput
        style={styles.input}
        placeholder="Mês de nascimento"
        keyboardType="numeric"
        value={mes}
        onChangeText={setMes}
      />

      <Text style={styles.result}>
        Ano de nascimento: {anoNascimento ?? "-"}
      </Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  result: {
    fontSize: 18,
    marginTop: 10,
  },
});
