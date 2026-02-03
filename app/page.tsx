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
    if (aliceKeyPair && bobKeyPair) {
      derivedSecretToBase64(bobKeyPair.keyPair.publicKey, aliceKeyPair.keyPair.privateKey).then((secret) => {
        setAliceSharedSecret(secret);
      });
      derivedSecretToBase64(aliceKeyPair.keyPair.publicKey, bobKeyPair.keyPair.privateKey).then((secret) => {
        setBobSharedSecret(secret);
      });
    }
  }

  useEffect(() => {
    derivedSharedSecret();
  }, [aliceKeyPair, bobKeyPair]);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 dark:text-white">
      <div className="w-1/2 p-10 border-r border-gray-200 dark:border-gray-800 flex justify-center items-start pt-20">
        <AliceScreen ownKeyPair={aliceKeyPair} setKeyPair={setAliceKeyPair} sharedSecret={aliceSharedSecret} />
      </div>
      <div className="w-1/2 p-10 flex justify-center items-start pt-20">
        <BobScreen ownKeyPair={bobKeyPair} setKeyPair={setBobKeyPair} sharedSecret={bobSharedSecret} />
      </div>
    </div>
  );
}
