export type keyPairType = {
  keyPair: CryptoKeyPair;
  privateKey: ArrayBuffer;
  publicKey: ArrayBuffer;
}

export interface UserScreenProps {
  keyPair: keyPairType | null;
  setKeyPair: (keyPair: keyPairType | null) => void;
}
