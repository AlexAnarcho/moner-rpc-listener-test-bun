import { connectToWalletRpc, MoneroWalletListener } from "monero-ts";

const walletRpc = await connectToWalletRpc("http://localhost:9876");
const isConnected = await walletRpc.isConnectedToDaemon();
console.log(`WalletRPC connection: ${isConnected ? "✅" : "❌"}`);

const wallet = await walletRpc.openWallet("dev-main");
console.log(`Wallet opened`);

await wallet.addListener(
  new (class extends MoneroWalletListener {
    async onSyncProgress(height, startHeight, endHeight, percentDone, message) {
      console.log(height, startHeight, endHeight, percentDone, message);
      await wallet.announceSyncProgress(
        height,
        startHeight,
        endHeight,
        percentDone,
        message,
      );
    }
  })(),
);
const listeners = wallet.getListeners();
console.log(`Listener added: `, listeners);
