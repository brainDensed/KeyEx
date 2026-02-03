import { UserScreenProps } from "@/types";
import Screen from "../ui/screen";

export function AliceScreen({ ownKeyPair, setKeyPair, sharedSecret }: UserScreenProps) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-4 text-xl font-bold">Alice</h2>
      <Screen ownKeyPair={ownKeyPair} setKeyPair={setKeyPair} sharedSecret={sharedSecret} />
    </div>
  );
}
