const path = require("path");

async function startIpfs() {
  const { create } = await import("ipfs-core");
  return create({
    repo: path.join(process.cwd(), ".ipfs-data"),
    start: true,
    offline: true,
    config: {
      Addresses: {
        Swarm: []
      }
    }
  });
}

async function downloadCid(ipfs, cid) {
  const chunks = [];
  for await (const chunk of ipfs.cat(cid)) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

module.exports = { startIpfs, downloadCid };
