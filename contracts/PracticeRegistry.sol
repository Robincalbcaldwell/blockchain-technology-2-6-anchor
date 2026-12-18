// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PracticeRegistry {
    struct Anchor {
        string cid;
        address anchorer;
        uint256 timestamp;
    }

    mapping(bytes32 => Anchor) private anchors;

    event Anchored(
        bytes32 indexed hash,
        string cid,
        address indexed anchorer,
        uint256 timestamp
    );

    function anchor(bytes32 hash, string calldata cid) external {
        require(hash != bytes32(0), "hash required");
        require(bytes(cid).length > 0, "CID required");
        require(anchors[hash].timestamp == 0, "already anchored");

        anchors[hash] = Anchor(cid, msg.sender, block.timestamp);
        emit Anchored(hash, cid, msg.sender, block.timestamp);
    }

    function getAnchor(bytes32 hash)
        external
        view
        returns (string memory cid, address anchorer, uint256 timestamp)
    {
        Anchor storage saved = anchors[hash];
        require(saved.timestamp != 0, "anchor not found");
        return (saved.cid, saved.anchorer, saved.timestamp);
    }
}
