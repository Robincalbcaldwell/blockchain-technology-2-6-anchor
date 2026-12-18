const assert = require("node:assert/strict");
const hre = require("hardhat");

describe("PracticeRegistry", function () {
  it("anchors and retrieves a CID and SHA-256 hash", async function () {
    const Registry = await hre.ethers.getContractFactory("PracticeRegistry");
    const registry = await Registry.deploy();
    await registry.waitForDeployment();

    const hash = "0x" + "ab".repeat(32);
    const cid = "QmTestCid";
    const [signer] = await hre.ethers.getSigners();

    await registry.anchor(hash, cid);
    const saved = await registry.getAnchor(hash);

    assert.equal(saved.cid, cid);
    assert.equal(saved.anchorer, signer.address);
    assert.ok(saved.timestamp > 0n);
  });
});
