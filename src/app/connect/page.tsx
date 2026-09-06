'use client'
import React, { useEffect } from 'react'
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowUpRight, Wallet, Layers, ArrowLeftRight, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ToggleTheme } from '@/components/ui/toggle-theme';
import { trpc } from '../_trpc/client';
import { useRouter } from 'next-nprogress-bar';

const ConnectPage = () => {

    const router = useRouter()

    const { refetch } = trpc.user.getCurrentUserInfo.useQuery(undefined, {
        enabled: false
    })

    const { login, user, ready, authenticated, createWallet } = usePrivy();

    const wallet = useWallets().wallets.find(item => item.walletClientType === 'privy')

    useEffect(() => {
        if (ready && user?.hasAcceptedTerms && authenticated && user.wallet?.address && wallet?.address) {
            // Refetch user info once authenticated and wallet address is available
            refetch().then(() => {
                // After refetching, redirect to the dashboard
                router.push('/dashboard/wallet')
            });
        }

        if (ready && user?.hasAcceptedTerms && authenticated && user.wallet?.address && !wallet?.address) {
            createWallet()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, ready, user?.wallet?.address, user?.hasAcceptedTerms, wallet?.address, authenticated]);


    const connecting = ready && authenticated && !!user?.wallet?.address

    return (
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-10 lg:px-16">
            <header className="flex h-24 items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5 text-2xl font-bold tracking-tight"><Image src="/icons/logo/logo.svg" width={30} height={30} alt="" />stylus<span className="text-primary">.</span></Link>
                <div className="flex items-center gap-4"><Link href="/" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground"><ArrowLeft size={14} />Back to home</Link><ToggleTheme /></div>
            </header>
            <main className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-20">
                <section className="rounded-3xl border bg-card p-7 shadow-xl shadow-black/[.03] sm:p-10" aria-labelledby="connect-title">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15"><Wallet size={26} className="text-primary" /></div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Get started</p>
                    <h2 id="connect-title" className="mt-3 text-3xl font-bold">Welcome to Stylus</h2>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">Sign in or create an account to access your wallet and explore the app.</p>
                    <Button onClick={login} disabled={!ready || connecting} className="mt-8 h-12 w-full gap-2 rounded-xl font-semibold">
                        {!ready || connecting ? <><LoaderCircle size={18} className="animate-spin" />{connecting ? 'Opening your wallet…' : 'Getting ready…'}</> : <>Connect to Stylus <ArrowUpRight size={18} /></>}
                    </Button>
                    <p role="status" className="mt-4 text-center text-xs leading-5 text-muted-foreground">{connecting ? 'Setting up your session. You’ll be redirected shortly.' : 'Choose your sign-in method in the next step.'}</p>
                    <div className="mt-8 flex items-center justify-between border-t pt-6 text-xs text-muted-foreground"><span>One account. Your DeFi workspace.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-blue-500" />Base</span></div>
                </section>
                <section className="lg:order-first">
                    <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium"><span className="h-2 w-2 rounded-full bg-blue-500" />Built on Base</span>
                    <h1 className="mt-7 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">Your next move.<br /><span className="text-primary">All in one app.</span></h1>
                    <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">Access your wallet, explore liquid staking, and stay connected to the Stylus ecosystem.</p>
                    <div className="mt-9 grid gap-5">
                        {[{ icon: Wallet, title: 'A clear view of your assets', text: 'Manage supported tokens from one wallet.' }, { icon: ArrowLeftRight, title: 'Move funds with ease', text: 'Send, receive, and review your activity.' }, { icon: Layers, title: 'Explore staking', text: 'Review available plans and track your positions.' }].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-card"><Icon size={18} /></div><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{text}</p></div></div>)}
                    </div>
                </section>
            </main>
            <footer className="flex flex-wrap justify-between gap-3 border-t py-6 text-xs text-muted-foreground"><span>© {new Date().getFullYear()} Stylus</span><span>Wallet · Staking · Community</span></footer>
        </div>
    )
}

export default ConnectPage
