const fs = require("fs/promises");
const hre = require("hardhat");

async function main() {
  const deployment = JSON.parse(await fs.readFile("outputs/deployment.json", "utf8"));
  const plain = JSON.parse(await fs.readFile("outputs/plain.json", "utf8"));
  const encrypted = JSON.parse(await fs.readFile("outputs/encrypted.json", "utf8"));
  const registry = await hre.ethers.getContractAt("PracticeRegistry", deployment.address);

  const anchors = [];
  for (const item of [plain, encrypted]) {
    const tx = await registry.anchor(item.hash, item.cid);
    const receipt = await tx.wait();
    const anchor = {
      label: item.file.includes("encrypted") ? "encrypted" : "plain",
      cid: item.cid,
      hash: item.hash,
      transactionHash: receipt.hash,
      blockNumber: receipt.blockNumber
    };
    anchors.push(anchor);
    console.log(`Anchored ${anchor.label}: ${item.cid}`);
    console.log(`Transaction: ${receipt.hash}`);
  }

  await fs.writeFile("outputs/anchors.json", JSON.stringify(anchors, null, 2) + "\n");
  console.log("Saved: outputs/anchors.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
