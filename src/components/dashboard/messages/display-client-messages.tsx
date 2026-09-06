"use client";
import OrderMessageForm from "@/components/admin/order/order-message-form";
import React, { useEffect, useState } from "react";
import { socket } from "@/lib/socket";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { trpc } from "@/app/_trpc/client";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ORDER_TYPE } from "@/constant/order";

const DisplayClientMessages = ({
  orderID,
  unseen,
  orderType,
}: {
  orderID: string;
  unseen: number;
  orderType: (typeof ORDER_TYPE)[keyof typeof ORDER_TYPE];
}) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: order, refetch } = trpc.message.getOrderMessages.useQuery(
    { orderID, sender: "user", orderType },
    {
      enabled: open,
      refetchOnMount: false,
    }
  );

  const seenMessage = trpc.message.updateUnreadMessage.useMutation({
    onSuccess: () => {
      router.refresh();
    },
  });

  useEffect(() => {
    if (open) {
      // Join the order room when the component mounts
      socket.emit("joinOrder", { orderID });
      // eslint-disable-next-line react-hooks/exhaustive-deps
      socket.on("update", async (data) => {
        await refetch();
        if (data === "closed") {
          return toast("Admin closed the conversation.");
        }
        if (data === "completed") {
          return toast.success("Success! this order has been completed.");
        }
        toast.error("Admin marked this order as invalid.");
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderID, open]);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">Messages{unseen > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground">{unseen}</span>}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="flex max-w-lg flex-col gap-5">
        {order ? (
          <OrderMessageForm
            orderType={orderType}
            initialData={order as any}
            sender="user"
          />
        ) : (
          <div className="w-full h-[min(50dvh,400px)] grid place-items-center">
            <LoaderCircle size={40} className="animate-spin text-primary" />
          </div>
        )}
        <Button
          variant={"secondary"}
          className="w-full"
          onClick={async () => {
            setOpen(false);
            seenMessage.mutateAsync({ sender: "user", orderID, orderType });
          }}
        >
          Close
        </Button>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DisplayClientMessages;
