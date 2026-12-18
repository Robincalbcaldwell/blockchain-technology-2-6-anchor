const fs = require("fs/promises");
const crypto = require("crypto");
const { startIpfs, downloadCid } = require("./ipfs-lib");

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    throw new Error("Usage: node scripts/verify.js <upload.json>");
  }

  const upload = JSON.parse(await fs.readFile(inputPath, "utf8"));
  const ipfs = await startIpfs();

  try {
    const downloaded = await downloadCid(ipfs, upload.cid);
    const actualHash = "0x" + crypto.createHash("sha256").update(downloaded).digest("hex");
    const verified = actualHash.toLowerCase() === upload.hash.toLowerCase();

    console.log(`CID: ${upload.cid}`);
    console.log(`Expected SHA-256: ${upload.hash}`);
    console.log(`Downloaded SHA-256: ${actualHash}`);
    console.log(`Bytes: ${downloaded.length}`);
    console.log(`VERIFIED: ${verified}`);

    if (!verified) {
      throw new Error("Downloaded bytes do not match the registered hash");
    }
  } finally {
    await ipfs.stop();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
