# Blockchain File Anchor - Assignment 2.6

This project demonstrates:

1. Uploading a sample file to a local IPFS node.
2. Computing its SHA-256 hash.
3. Anchoring the CID and hash in a Solidity practice registry.
4. Downloading by CID and re-hashing to verify integrity.
5. Encrypting the file, uploading ciphertext, and verifying that ciphertext.

## Install

```powershell
npm.cmd install
npm.cmd run compile
```

## Run the IPFS demo

```powershell
npm.cmd run encrypt
npm.cmd run upload:plain
npm.cmd run upload:encrypted
npm.cmd run verify:plain
npm.cmd run verify:encrypted
```

The upload scripts create `outputs/plain.json` and `outputs/encrypted.json`.
The encrypted key is generated locally and ignored by Git.

## Run the on-chain demo

Start a local Hardhat blockchain in one terminal:

```powershell
npm.cmd run node
```

In another terminal:

```powershell
npm.cmd run deploy:local
npm.cmd run anchor:local
```

`outputs/deployment.json` contains the registry address. `outputs/anchors.json`
contains the transaction hashes and block numbers.

## Public testnet deployment

Copy `.env.example` to `.env`, set a Sepolia RPC URL and testnet private key,
then run:

```powershell
npx hardhat run scripts/deploy.js --network sepolia
npx hardhat run scripts/anchor.js --network sepolia
```

The `anchor.js` script uses the local deployment file, so update
`outputs/deployment.json` with the public testnet registry address before
running it.

## Plain vs encrypted verification

For the plain file, the SHA-256 hash is computed over the original document
bytes. The CID resolves to those same bytes.

For the encrypted file, the SHA-256 hash is computed over the AES-256-GCM
ciphertext (including the authentication tag). The CID resolves to that
ciphertext. This proves the encrypted object has not changed, but it does not
prove what the plaintext contains. The encrypted object is confidential only
while the generated key remains secret. Anyone with the key can decrypt it.

The on-chain registry stores only the CID and hash, never the file contents or
the encryption key.
