import { createWalletClient, createPublicClient, custom, http } from "viem";
import { sepolia } from "viem/chains";
import "viem/window";

export function ConnectPublicClient() {
    return createPublicClient({
        chain: sepolia,
        transport: http(),
    });
}

export function ConnectWalletClient() {
    if (!window.ethereum) {
        throw new Error("Web3 wallet is not installed. Please install one.");
    }

    return createWalletClient({
        chain: sepolia,
        transport: custom(window.ethereum),
    });
}