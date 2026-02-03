import { UserScreenProps } from "@/types";
import { generateKeyPair } from "../utils/crypto";

export default function Screen({keyPair: _key, setKeyPair}: UserScreenProps) {
  async function getKeyPair() {
    const result = await generateKeyPair();
    console.log(result);
    setKeyPair(result);
  }
  return (
    <div>
      <button onClick={getKeyPair}>GenerateKeyPair</button>
    </div>
  );
}
