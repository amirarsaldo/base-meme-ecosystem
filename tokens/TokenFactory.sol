// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./MemeToken.sol";

contract TokenFactory {
    address[] public deployedTokens;

    function createToken(uint256 initialSupply) public returns (address) {
        MemeToken token = new MemeToken(initialSupply);
        deployedTokens.push(address(token));
        return address(token);
    }

    function getDeployed() public view returns (address[] memory) {
        return deployedTokens;
    }
}
