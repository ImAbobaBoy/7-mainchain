"use client";

import { useState } from "react";
import { parseGwei, type Address, isAddress } from "viem";
import { ConnectWalletClient } from "./client";

export default function TransactionComponent() {
    const [amount, setAmount] = useState("");
    const [recipient, setRecipient] = useState("");

    const setValue = (setter: (value: string) => void) => (evt: React.ChangeEvent<HTMLInputElement>) =>
        setter(evt.target.value);

    async function handleClick() {
        try {
            const walletClient = ConnectWalletClient();

            await walletClient.switchChain({ id: 11155111 });

            const [address] = await walletClient.requestAddresses();

            if (!isAddress(recipient)) {
                throw new Error("Recipient address is invalid");
            }

            const hash = await walletClient.sendTransaction({
                account: address,
                to: recipient as Address,
                value: parseGwei(amount),
            });

            alert(`Transaction successful. Transaction Hash: ${hash}`);
        } catch (error) {
            alert(`Transaction failed: ${error}`);
        }
    }

    return (
        <div className="card">
            <label>
                Amount:
                <input
                    placeholder="GWei"
                    value={amount}
                    onChange={setValue(setAmount)}
                />
            </label>
            <br />
            <label>
                Recipient:
                <input
                    placeholder="Address"
                    value={recipient}
                    onChange={setValue(setRecipient)}
                />
            </label>
            <button
                className="px-8 py-2 rounded-md flex flex-row items-center justify-center"
                onClick={handleClick}
            >
                Send Transaction
            </button>
        </div>
    );
}