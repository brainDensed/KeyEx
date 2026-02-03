import { UserScreenProps } from "@/types";
import { generateKeyPair, bufferToBase64 } from "../utils/crypto";
import { useEffect, useState } from "react";

export default function Screen({ ownKeyPair, setKeyPair, sharedSecret }: UserScreenProps) {
  const [publicKeyBase64, setPublicKeyBase64] = useState<string | null>(null);

  async function getKeyPair() {
    const result = await generateKeyPair();
    console.log(result);
    setKeyPair(result);
  }

  useEffect(() => {
    if (ownKeyPair?.publicKey) {
      bufferToBase64(ownKeyPair.publicKey).then(setPublicKeyBase64);
    } else {
      setPublicKeyBase64(null);
    }
  }, [ownKeyPair]);

  return (
    <div className="flex flex-col gap-4 p-6 border rounded-lg shadow-md bg-white dark:bg-gray-900 dark:border-gray-700 w-full max-w-md transition-colors duration-200">
      {!ownKeyPair ? (
        <button
          onClick={getKeyPair}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Generate Key Pair
        </button>
      ) : (
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg dark:text-gray-100">Keys Generated</h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded break-all transition-colors duration-200">
            <span className="font-semibold text-xs text-gray-500 dark:text-gray-400 uppercase">Public Key:</span>
            <p className="font-mono text-sm dark:text-gray-300">{publicKeyBase64}</p>
          </div>
        </div>
      )}

      {sharedSecret && (
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded transition-colors duration-200">
          <h3 className="font-bold text-green-800 dark:text-green-400">Shared Secret Established</h3>
          <div className="mt-2 break-all">
            <span className="font-semibold text-xs text-green-600 dark:text-green-500 uppercase">Secret:</span>
            <p className="font-mono text-sm text-green-900 dark:text-green-200">{sharedSecret}</p>
          </div>
        </div>
      )}
    </div>
  );
}
