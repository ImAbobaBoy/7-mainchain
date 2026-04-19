"use client";

import { useState } from "react";
import { getContract, type Address, isAddress, formatUnits } from "viem";
import { ConnectPublicClient, ConnectWalletClient } from "./client";
import { erc20Abi } from "./erc20Abi";

export default function Erc20Component() {
    const [contractAddress, setContractAddress] = useState(
        "0xfff9976782d46cc05630d1f6ebab18b2324d6b14",
    );
    const [holderAddress, setHolderAddress] = useState("");
    const [result, setResult] = useState("");

    const setValue =
        (setter: (value: string) => void) =>
        (evt: React.ChangeEvent<HTMLInputElement>) =>
            setter(evt.target.value);

    async function buttonClick() {
        try {
            const walletClient = ConnectWalletClient();
            const publicClient = ConnectPublicClient();

            await walletClient.switchChain({ id: 11155111 });

            const [myAddress] = await walletClient.requestAddresses();
            const checkedContract = contractAddress as Address;
            const checkedHolder = (holderAddress || myAddress) as Address;

            if (!isAddress(checkedContract)) {
                throw new Error("Contract address is invalid");
            }

            if (!isAddress(checkedHolder)) {
                throw new Error("Holder address is invalid");
            }

            const contract = getContract({
                address: checkedContract,
                abi: erc20Abi,
                client: publicClient,
            });

            const name = await contract.read.name();
            const symbol = await contract.read.symbol();
            const decimals = await contract.read.decimals();
            const balance = await contract.read.balanceOf([checkedHolder]);

            const formattedBalance = formatUnits(balance, decimals);

            const text =
                `Name: ${name}\n` +
                `Symbol: ${symbol}\n` +
                `Decimals: ${decimals}\n` +
                `Holder: ${checkedHolder}\n` +
                `Balance: ${formattedBalance} ${symbol}`;

            setResult(text);
            alert(text);
        } catch (error) {
            alert(`ERC20 request failed: ${error}`);
        }
    }

    return (
        <div className="card">
            <label>
                ERC20 Address:
                <input
                    placeholder="ERC20 contract address"
                    value={contractAddress}
                    onChange={setValue(setContractAddress)}
                />
            </label>
            <br />
            <label>
                Holder Address:
                <input
                    placeholder="Wallet address; leave empty to use current wallet"
                    value={holderAddress}
                    onChange={setValue(setHolderAddress)}
                />
            </label>
            <button
                className="px-8 py-2 rounded-md flex flex-row items-center justify-center"
                onClick={buttonClick}
            >
                <h1 className="text-center">ERC20 Info</h1>
            </button>

            {result && <div className="mt-4 whitespace-pre-line">{result}</div>}
        </div>
    );
}