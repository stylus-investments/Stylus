import React from 'react'
import OrderHistory from '../liquid-staking/order-history'
import FilterOrderHistory from './filter-order-history'

const SinglePlanData = ({ filter, params,pagination }: {
    filter: {
        status: string | undefined;
        request_chat: string;
    }
    params: {
        planID: string
    }
    pagination: {
        page: string | undefined;
    }
}) => {

    return (

        <div className='py-28 padding flex flex-col gap-10'>
            <FilterOrderHistory planID={params.planID} filter={filter} />
            <div><h1 className="text-3xl font-semibold">Plan payments</h1><p className="mt-3 text-sm text-muted-foreground">Review your payment schedule, receipts, and messages.</p></div>
            <OrderHistory pagination={pagination} plan_id={params.planID} />
        </div>
    )
}

export default SinglePlanData