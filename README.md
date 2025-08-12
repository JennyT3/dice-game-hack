# Dice Game Smart Contract Vulnerability

Ethical hacking project demonstrating predictable randomness vulnerability in Ethereum smart contracts.

## Overview

This project exploits a common vulnerability in blockchain games where randomness is generated using predictable on-chain data (block hashes, contract addresses, and nonces).

## Vulnerability

The DiceGame contract uses:
```solidity
bytes32 prevHash = blockhash(block.number - 1);
bytes32 hash = keccak256(abi.encodePacked(prevHash, address(this), nonce));
uint256 roll = uint256(hash) % 16;
```

All these values are publicly accessible, making the outcome predictable.

## Solution

The RiggedRoll contract replicates the same random number generation logic to predict outcomes and only bets when guaranteed to win.

## Live Demo

- Application: https://jenny-game-343tgntyi-hack-0e441e16.vercel.app
- Verified Contract: https://sepolia.etherscan.io/address/0xfB9495B24dC40bAA7c1719170836cdAe04b2c0da

## Installation

```bash
npm install
yarn chain
yarn deploy
yarn start
```

## Security Recommendations

For production applications requiring randomness:
- Use Chainlink VRF
- Implement commit-reveal schemes
- Use external randomness oracles

## Disclaimer

This project is for educational purposes only. Use responsibly and only on testnets.