export async function generateKeyPair() {
  try {
    const keyPair = (await crypto.subtle.generateKey(
      {
        name: "X25519",
      },
      true,
      ["deriveKey"],
    )) as CryptoKeyPair;

    const publicKey = await crypto.subtle.exportKey("raw", keyPair.publicKey);
    const privateKey = await crypto.subtle.exportKey(
      "pkcs8",
      keyPair.privateKey,
    );

    return { keyPair, publicKey, privateKey };
  } catch (error) {
    console.error("Error generating key pair:", error);
    throw error;
  }
}

export async function deriveSecretKey(publicKey: CryptoKey, privateKey: CryptoKey) {
    return crypto.subtle.deriveKey(
        {
            name: "X25519",
            public: publicKey
        },
        privateKey,
        {
            name: "AES-GCM",
            length: 256
        },
        true,
        ["encrypt", "decrypt"]
    )
}

export async function bufferToBase64(buffer: ArrayBuffer) {
    return btoa(String.fromCharCode(... new Uint8Array(buffer)));
}

export async function derivedSecretToBase64(publicKey: CryptoKey, privateKey: CryptoKey) {
    const secretKey = await deriveSecretKey(publicKey, privateKey);
    const rawKey = await crypto.subtle.exportKey("raw", secretKey);
    return bufferToBase64(rawKey);
}

