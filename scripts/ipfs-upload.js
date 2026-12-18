const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");
const { startIpfs } = require("./ipfs-lib");

async function main() {
  const filePath = process.argv[2];
  const outputPath = process.argv[3] || "outputs/upload.json";

  if (!filePath) {
    throw new Error("Usage: node scripts/ipfs-upload.js <file> [output.json]");
  }

  const data = await fs.readFile(filePath);
  const hash = "0x" + crypto.createHash("sha256").update(data).digest("hex");
  const ipfs = await startIpfs();

  try {
    const result = await ipfs.add(data, { pin: true });
    const cid = result.cid.toString();
    const output = {
      file: path.relative(process.cwd(), path.resolve(filePath)),
      cid,
      hash,
      algorithm: "SHA-256",
      bytes: data.length
    };

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, JSON.stringify(output, null, 2) + "\n");
    console.log(`Uploaded ${filePath}`);
    console.log(`CID: ${cid}`);
    console.log(`SHA-256: ${hash}`);
    console.log(`Saved: ${outputPath}`);
  } finally {
    await ipfs.stop();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
