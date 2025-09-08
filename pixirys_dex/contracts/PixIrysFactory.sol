/ SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PixIrysFactory {
    mapping(address => mapping(address => address)) public getPair;
    address[] public allPairs;
    event PairCreated(address indexed token0, address indexed token1, address pair, uint);

    function createPair(address tokenA, address tokenB) external returns (address pair) {
        bytes32 salt = keccak256(abi.encodePacked(tokenA, tokenB));
        pair = address(uint160(uint(keccak256(abi.encodePacked(block.timestamp, tokenA, tokenB)))));
        getPair[tokenA][tokenB] = pair;
        getPair[tokenB][tokenA] = pair;
        allPairs.push(pair);
        emit PairCreated(tokenA, tokenB, pair, allPairs.length);
    }

    function allPairsLength() external view returns (uint) {
        return allPairs.length;
    }
}