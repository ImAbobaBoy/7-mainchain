"use client";

import { getContract, type Address } from "viem";
import { contractAbi } from "./abi";
import { ConnectWalletClient } from "./client";
import { useState } from "react";

export default function TokenComponent() {
    const [contractAddress, setContractAddress] = useState("");
    const [tokenId, setTokenId] = useState("");
    const setValue = (setter: any) => (evt: any) => setter(evt.target.value);
    const walletClient = ConnectWalletClient();

    async function buttonClick() {
        try {
            const walletClient = ConnectWalletClient();
            await walletClient.switchChain({ id: 11155111 });

            const checkedAddress = contractAddress as Address;

            const contract = getContract({
                address: checkedAddress,
                abi: contractAbi,
                client: walletClient,
            });

            const symbol = await contract.read.symbol();
            const name = await contract.read.name();

            const token_id = BigInt(tokenId);
            const owner = await contract.read.ownerOf([token_id]);

            console.log("Contract address:", checkedAddress);
            console.log("Symbol:", symbol);
            console.log("Name:", name);
            console.log("Owner:", owner);

            alert(
                `Symbol: ${symbol}\nName: ${name}\nOwner of token_id = ${token_id} is ${owner}`,
            );
        } catch (error) {
            alert(`Token request failed: ${error}`);
        }
    }

    return (
        <div className="card">
            <label>
                Address:
                <input
                    placeholder="Smart Contract Instance"
                    value={contractAddress}
                    onChange={setValue(setContractAddress)}
                />
            </label>
            <br />
            <label>
                Token Id:
                <input
                    placeholder="1"
                    value={tokenId}
                    onChange={setValue(setTokenId)}
                />
            </label>
            <button
                className="px-8 py-2 rounded-md flex flex-row items-center justify-center"
                onClick={buttonClick}
            >
                <h1 className="text-center">Token Info</h1>
            </button>
        </div>
    );
}