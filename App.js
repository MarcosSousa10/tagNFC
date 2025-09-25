import React, { useEffect } from "react";
import { View, Text, Button, Alert } from "react-native";
import NfcManager, { NfcTech } from "react-native-nfc-manager";

// Inicializa o NFC
NfcManager.start();

export default function App() {
  const [isReading, setIsReading] = React.useState(false);

  async function readNFC() {
    if (isReading) return;
    setIsReading(true);
  
    try {
      await NfcManager.cancelTechnologyRequest().catch(() => {});
      await NfcManager.requestTechnology(NfcTech.Ndef);
  
      const tag = await NfcManager.getTag();
      console.log(JSON.stringify(tag))
      Alert.alert("Tag detectada!", JSON.stringify(tag));
    } catch (ex) {
      console.warn("Erro NFC", ex);
    } finally {
      await NfcManager.cancelTechnologyRequest().catch(() => {});
      setIsReading(false);
    }
  }
  useEffect(() => {
    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);
  
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Ler NFC no Expo</Text>
      <Button title="Ler Tag" onPress={readNFC} />
    </View>
  );
}
