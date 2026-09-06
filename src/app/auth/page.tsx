'use client'
import LoginForm from '@/components/auth/LoginForm'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const AdminAuthPage = () => {

    const router = useRouter()
    const session = useSession()

    useEffect(() => {
        if (session.status === 'authenticated') {
            router.push('/admin/user')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [session])

    return (
        <div className='grid min-h-screen place-items-center px-5 py-12'>
            <Card className='w-full max-w-md rounded-3xl shadow-xl shadow-black/[.03]'>
                <CardHeader>
                    <CardTitle className='text-3xl'>Admin sign in</CardTitle>
                    <CardDescription>Enter your username and password below to sign in.</CardDescription>
                </CardHeader>
                <CardContent className='flex flex-col gap-2'>
                    <LoginForm />
                    <Link href={'/'}>
                        <Button variant={'link'} className='px-0'>
                            Back to Stylus
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}

export default AdminAuthPage