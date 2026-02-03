import { UserScreenProps } from "@/types";
import Screen from "../ui/screen";

export function BobScreen({ keyPair, setKeyPair }: UserScreenProps) {
  return (
    <Screen keyPair={keyPair} setKeyPair={setKeyPair} />
  );
}
