const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    throw new Error("Usage: node scripts/encrypt.js <file>");
  }

  const plaintext = await fs.readFile(inputPath);
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  const encrypted = Buffer.concat([ciphertext, authTag]);
  const originalHash = "0x" + crypto.createHash("sha256").update(plaintext).digest("hex");

  await fs.mkdir("outputs", { recursive: true });
  await fs.writeFile("outputs/encrypted.bin", encrypted);
  await fs.writeFile("outputs/encrypted.key", key);
  await fs.writeFile(
    "outputs/encrypted.meta.json",
    JSON.stringify(
      {
        algorithm: "AES-256-GCM",
        iv: iv.toString("hex"),
        originalHash,
        encryptedFile: "outputs/encrypted.bin",
        keyFile: "outputs/encrypted.key"
      },
      null,
      2
    ) + "\n"
  );

  console.log(`Encrypted ${inputPath}`);
  console.log(`Plaintext SHA-256: ${originalHash}`);
  console.log(`Ciphertext bytes: ${encrypted.length}`);
  console.log("Created outputs/encrypted.bin and outputs/encrypted.meta.json");
  console.log("Key written to outputs/encrypted.key (gitignored)");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
