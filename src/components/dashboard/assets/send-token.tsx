"use client";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ABI } from "@/constant/abi";
import { BASE_CHAIN_ID } from "@/lib/token_address";
import { useWallets } from "@privy-io/react-auth";
import { ethers } from "ethers";
import { ArrowUp, LoaderCircle, QrCode } from "lucide-react";
import { ActionButton } from '../ui/dashboard-ui';
import React, { useState } from "react";
import { toast } from "sonner";
import jsQR from "jsqr";
import { Scanner } from "@yudiel/react-qr-scanner";
import { trpc } from "@/app/_trpc/client";
import { getTokenName } from "@/utils/token";
import { gaslessFuncObj } from "@/utils/gaslessFunc";

const SendToken = () => {
  const [tokenAddress, setTokenAddress] = useState("");

  const tokenName = getTokenName(tokenAddress);
  const walletData = trpc.dashboard.getWalletData.useQuery(undefined, {
    refetchOnMount: false,
    enabled: false,
  });
  const getUserInfo = trpc.user.getCurrentUserInfo.useQuery(undefined, {
    enabled: false,
  });

  const getWalletData = trpc.dashboard.getWalletData.useQuery(undefined, {
    enabled: false,
  });

  const useGasCredit = trpc.user.useGasCreditFee.useMutation({
    onSuccess: () => {
      getUserInfo.refetch();
      getWalletData.refetch();
    },
    onError: (err) => {
      setLoading(false);
      return toast.error(err.message);
    },
  });

  const { wallets } = useWallets();
  const wallet = wallets[0];
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const [formData, setFormData] = useState({
    recipientAddress: "",
    amount: "",
  });

  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e: any) {
      const img = new Image();
      img.src = e.target.result;

      img.onload = function () {
        // Create a canvas to extract image data
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Get image data from the canvas
        const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height);
        if (!imageData) return toast.error("No Image");

        // Use jsQR to decode the QR code from the image data
        const code = jsQR(imageData.data, canvas.width, canvas.height);
        if (code) {
          toast.success("Success! Wallet address has been uploaded");
          setFormData((prev) => ({ ...prev, recipientAddress: code.data })); // Set the decoded value
        } else {
          toast.error("QR code is invalid");
        }
      };
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const sendToken = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { amount, recipientAddress } = formData;
      setLoading(true);
      // Check if amount is greater than 0
      if (Number(amount) <= 0) {
        setLoading(false);
        return toast.error("Amount must be greater than 0");
      }
      if (!ethers.isAddress(recipientAddress)) {
        setLoading(false);
        return toast.error("Invalid wallet address");
      }
      await wallet.switchChain(BASE_CHAIN_ID);

      const provider = await wallet.getEthersProvider();
      const signer = provider.getSigner() as any;
      const tokenContract = new ethers.Contract(tokenAddress, ABI, signer);
      const decimals = await tokenContract.decimals();

      // Get the user's balance
      const userWalletAddress = wallet.address; // Get user's wallet address
      const userBalance = await tokenContract.balanceOf(userWalletAddress);

      // Convert the user's balance to a readable format
      const readableBalance = ethers.formatUnits(userBalance, decimals);
      if (Number(readableBalance) < Number(amount)) {
        setLoading(false);
        return toast.error("You don't have enough token to cashout.");
      }

      console.log("Estimating gas");

      const gasCost = await gaslessFuncObj.estimateGasCost({
        provider,
        userWalletAddress,
        amount,
        decimals,
        recipientAddress,
        setLoading,
        tokenContract,
      });
      console.log("Gas estimated");

      if (gasCost) {
        const {
          userEthBalance,
          transactionGasCost,
          gasPrice,
          gasCostInETH,
          convertedAmount,
        } = gasCost;

        if (userEthBalance < transactionGasCost) {
          await useGasCredit.mutateAsync({
            gasAmount: gasCostInETH,
          });
        }

        const transactionResponse = await tokenContract.transfer(
          recipientAddress,
          convertedAmount
        );

        setLoading(false);
        setFormData({ recipientAddress: "", amount: "" });
        setOpen(false);
        toast.success("Success! token has been sent.");
        return;
      }

      toast.error("Please refresh the page.");
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong.");
      console.error("Error sending token:", error);
    }
  };

  return (
    <div>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger asChild>
          <ActionButton icon={ArrowUp} label="Send" description="Transfer tokens" />
        </AlertDialogTrigger>
        {tokenAddress ? (
          <AlertDialogContent className="max-w-md">
            <AlertDialogHeader>
              <AlertDialogTitle>Send {tokenName}</AlertDialogTitle>
              <AlertDialogDescription>
                Enter the recipient’s address and the amount to send on Base.
                Review both before confirming the transfer.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <form onSubmit={sendToken} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl border bg-background p-4">
                <div className="flex flex-col gap-2">
                  <Label>Upload QR</Label>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <Label>QR Code</Label>
                  <AlertDialog open={scannerOpen} onOpenChange={setScannerOpen}>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="outline" className="flex items-center gap-2">
                        Scan
                        <QrCode size={20} />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader><AlertDialogTitle>Scan a wallet address</AlertDialogTitle><AlertDialogDescription>Point your camera at the recipient’s QR code.</AlertDialogDescription></AlertDialogHeader>
                      <Scanner
                        onScan={(result) => {
                          const walletAddress = result[0].rawValue;

                          if (!ethers.isAddress(walletAddress)) {
                            return toast.error(
                              "Invalid wallet address. Please scan a valid QR code or enter the address manually."
                            );
                          }

                          setFormData((prev) => ({
                            ...prev,
                            recipientAddress: result[0].rawValue,
                          }));
                          toast.success(
                            "Success! QR code has been scanned. Proceed with your transaction."
                          );
                          setScannerOpen(false);
                        }}
                        onError={(err) => {
                          toast.error(
                            "Failed to scan the QR code. Check the lighting and try again."
                          );
                        }}
                      />
                      <AlertDialogFooter>
                        <Button type="button" onClick={() => setScannerOpen(false)}>
                          Close
                        </Button>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="send-recipient">Recipient address</Label>
                <Input
                  id="send-recipient" placeholder="0x…" className="font-mono"
                  value={formData.recipientAddress}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      recipientAddress: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="send-amount">Amount ({tokenName})</Label>
                <Input
                  id="send-amount" placeholder="0.00" inputMode="decimal" className="h-16 text-2xl sm:text-2xl font-semibold"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, amount: e.target.value }))
                  }
                />
              </div>
              <AlertDialogFooter className="grid grid-cols-2 gap-3">
                <AlertDialogCancel
                  className="w-full"
                  onClick={() => setTokenAddress("")}
                >
                  Close
                </AlertDialogCancel>
                <Button className="w-full" disabled={loading}>
                  {loading ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    "Send"
                  )}
                </Button>
              </AlertDialogFooter>
            </form>
          </AlertDialogContent>
        ) : (
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Choose an asset</AlertDialogTitle>
              <AlertDialogDescription>
                Select the token you want to send from your wallet.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex flex-col gap-3 pb-2">
              {walletData.data?.balances.assets.map((asset, i) => (
                <button
                  type="button"
                  key={i}
                  className="flex items-center justify-between rounded-xl border bg-background px-4 py-4 text-left text-sm font-medium transition hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setTokenAddress(asset.address)}
                >
                  {asset.name}<span className="text-xs text-muted-foreground">{asset.symbol} →</span>
                </button>
              ))}
            </div>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </div>
  );
};

export default SendToken;
