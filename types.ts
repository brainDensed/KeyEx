export type keyPairType = {
  keyPair: CryptoKeyPair;
  privateKey: ArrayBuffer;
  publicKey: ArrayBuffer;
}

export interface UserScreenProps {
  ownKeyPair: keyPairType | null;
  setKeyPair: (keyPair: keyPairType | null) => void;
  sharedSecret: string | null;
}
