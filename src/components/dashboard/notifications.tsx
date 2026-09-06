'use client'
import React, { useEffect } from 'react'
import { Button } from '../ui/button'
import { BellIcon } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Label } from '../ui/label'
import { Separator } from '../ui/separator'
import { trpc } from '@/app/_trpc/client'
import { toast } from 'sonner'
import { socket } from '@/lib/socket'
import { usePrivy } from '@privy-io/react-auth'
import { useRouter } from 'next/navigation'

//notification need improvements to prevent refetching

const Notifications = () => {

    const { user } = usePrivy()
    const router = useRouter()
    const { data, refetch } = trpc.notification.getNotifications.useQuery()

    const { mutateAsync } = trpc.notification.readAllNotif.useMutation({
        onSuccess: () => {
            refetch()
        },
        onError: (err) => {
            toast.error(err.message)
        }
    })

    const updateNotif = trpc.notification.seenNotif.useMutation({
        onError: (err) => {
            toast.error(err.message)
        }
    })

    const clickNotif = async ({ link, id, seen }: { link: string | null, id: string, seen: boolean }) => {

        if (!seen) {
            await updateNotif.mutateAsync({
                notif_id: id
            })
        }
        refetch()
        if (link) {
            router.push(link)
        }
    }

    useEffect(() => {

        socket.connect()
        if (user) {
            socket.emit("listen", { user_id: user.id })
        }
        socket.on("new-notif", () => {
            refetch()
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user])

    const unseenCount = data ? data.filter(item => !item.seen).length : 0;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-10 w-10" aria-label={`Notifications${unseenCount ? `, ${unseenCount} unread` : ''}`}>
                    <BellIcon size={19} />
                    {unseenCount > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">{unseenCount > 9 ? '9+' : unseenCount}</span>}
                </Button>
            </DropdownMenuTrigger>
            {data && data.length > 0 ? <DropdownMenuContent align='end' className='w-[calc(100vw-2rem)] max-w-sm max-h-[70dvh] overflow-y-auto rounded-2xl p-2'>
                <DropdownMenuLabel className="px-3 py-3 text-sm font-semibold">Notifications</DropdownMenuLabel>
                {data.map(notif => (
                    <DropdownMenuItem key={notif.id} className={`my-1 rounded-xl px-3 py-3 ${notif.seen ? "text-muted-foreground" : "text-foreground"}`} onClick={async () => {
                        await clickNotif({
                            seen: notif.seen,
                            id: notif.id,
                            link: notif.link
                        })
                    }}>
                        <div className='flex flex-col gap-2 w-full'>
                            <Label>{notif.message}</Label>
                            <div className='w-full flex items-center justify-between'>
                                <small>{notif.from}</small>
                                <small>{new Date(notif.created_at).toISOString().split("T")[0]}</small>
                            </div>
                        </div>
                    </DropdownMenuItem>
                ))}
                < DropdownMenuSeparator />
                <DropdownMenuItem className='flex justify-center w-full' onClick={async () => await mutateAsync()}>
                    Mark all as read
                </DropdownMenuItem>
            </DropdownMenuContent> :
                <DropdownMenuContent align='end' className='w-[calc(100vw-2rem)] max-w-sm max-h-[70dvh] overflow-y-auto rounded-2xl p-2'>
                    <DropdownMenuItem className='flex justify-center'>You’re all caught up</DropdownMenuItem>
                </DropdownMenuContent>
            }
        </DropdownMenu >

    )
}

export default Notifications