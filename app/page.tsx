"use client";

import { AliceScreen } from "./users/alice";
import { BobScreen } from "./users/bob";
import { useEffect, useState } from "react";
import { bufferToBase64, derivedSecretToBase64 } from "./utils/crypto";
import { keyPairType } from "@/types";

export default function Home() {
  const [bobKeyPair, setBobKeyPair] = useState<keyPairType | null>(null);
  const [aliceKeyPair, setAliceKeyPair] = useState<keyPairType | null>(null);
  const [aliceSharedSecret, setAliceSharedSecret] = useState<string | null>(null);
  const [bobSharedSecret, setBobSharedSecret] = useState<string | null>(null);

  function derivedSharedSecret() {
    if(aliceKeyPair && bobKeyPair) {
      derivedSecretToBase64(bobKeyPair.keyPair.publicKey, aliceKeyPair.keyPair.privateKey).then((secret) => {
        console.log("Alice derived secret key:", secret);
        setAliceSharedSecret(secret);
      });
      derivedSecretToBase64(aliceKeyPair.keyPair.publicKey, bobKeyPair.keyPair.privateKey).then((secret) => {
        console.log("Bob derived secret key:", secret);
        setBobSharedSecret(secret);
      });
    }
  }

  useEffect(() => {
    derivedSharedSecret();
  }, [aliceKeyPair, bobKeyPair]);

  aliceKeyPair?.publicKey && bufferToBase64(aliceKeyPair.publicKey).then((base64) => console.log("Alice's Public Key:", base64));
  bobKeyPair?.publicKey && bufferToBase64(bobKeyPair.publicKey).then((base64) => console.log("Bob's Public Key:", base64));
  console.log("Alice's Shared Secret:", aliceSharedSecret);
  console.log("Bob's Shared Secret:", bobSharedSecret);
  console.log("Shared secrets match:", aliceSharedSecret && bobSharedSecret && aliceSharedSecret === bobSharedSecret);
  return (
    <div>
      <AliceScreen  keyPair={bobKeyPair} setKeyPair={setAliceKeyPair} />
      <BobScreen keyPair={aliceKeyPair} setKeyPair={setBobKeyPair} />
    </div>
  );
}
