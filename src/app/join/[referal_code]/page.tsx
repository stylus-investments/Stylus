'use client'
import { setReferal } from '@/actions/referal'
import { LoaderCircle } from 'lucide-react'
import { useEffect } from 'react'

const Page = ({ params }: {
    params: {
        referal_code: string
    }
}) => {

    useEffect(() => {

        setReferal(params.referal_code)

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div className='flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center'>
            <LoaderCircle size={32} className='animate-spin text-primary' /><h1 className='text-2xl font-semibold'>Welcome to Stylus</h1><p role='status' className='text-sm text-muted-foreground'>Preparing your invitation…</p>
        </div>
    )

}

export default Page