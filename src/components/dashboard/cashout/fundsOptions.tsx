"use client";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { HandCoins } from "lucide-react";
import { ActionButton } from '../ui/dashboard-ui';
import React, { useState } from "react";
import CashoutConvert from "./cashout-convert";
import BuySPHP from "../project/sphp/buy-sphp";
import ConvertUsdcToSPHP from "../project/sphp/convert-usdc-to-sphp";

const Cashout = () => {
  const [open, setOpen] = useState(false);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <ActionButton icon={HandCoins} label="Funds" description="Cash in or convert" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Manage funds</AlertDialogTitle>
        </AlertDialogHeader>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border bg-background p-4 sm:flex-row sm:items-center">
            <div className="space-y-1 flex flex-col">
              <Label>Cash in SPHP</Label>
              <small className="text-muted-foreground">
                Add sPHP to your wallet using an available payment method.
              </small>
            </div>
            <BuySPHP />
            {/* <CashoutCompound /> */}
          </div>



          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border bg-background p-4 sm:flex-row sm:items-center">
            <div className="space-y-1 flex flex-col">
              <Label>Cash out SPHP</Label>
              <small className="text-muted-foreground">
                Withdraw sPHP to your payment account.
              </small>
            </div>
            <CashoutConvert />
          </div>



          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border bg-background p-4 sm:flex-row sm:items-center">
            <div className="space-y-1 flex flex-col">
              <Label>Convert USDC into SPHP</Label>
              <small className="text-muted-foreground">
                Convert your USDC balance to sPHP.
              </small>
            </div>
            <ConvertUsdcToSPHP />
          </div>


        </div>
        <div className="flex w-full items-center gap-5 ">
          <Button
            type="button"
            variant={"secondary"}
            className="w-full"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Cashout;
