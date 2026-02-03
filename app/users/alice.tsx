import { UserScreenProps } from "@/types";
import Screen from "../ui/screen";

export function AliceScreen({ keyPair, setKeyPair }: UserScreenProps) {
  return <Screen keyPair={keyPair} setKeyPair={setKeyPair} />;
}
