// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IERC20Like {
    function transfer(address to, uint256 value) external returns (bool);
}

contract Airdrop {
    function airdrop(address token, address[] calldata recipients, uint256 amount) external {
        for (uint i = 0; i < recipients.length; i++) {
            IERC20Like(token).transfer(recipients[i], amount);
        }
    }
}
