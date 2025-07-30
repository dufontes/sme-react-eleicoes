import { Skeleton } from './ui/skeleton'


export const FormSearchByUnitSkeleton = () => {

    return <>
        <div className='flex w-full justify-between items-center mb-4'>
            <Skeleton className="h-6 basis-1/5 rounded-full" />
            <Skeleton className="h-8 basis-3/5 rounded-sm" />
        </div>
        <div className='flex w-full justify-between items-center mb-4'>
            <Skeleton className="h-6 basis-1/5 rounded-full" />
            <Skeleton className="h-8 basis-3/5 rounded-sm" />
        </div>
        <Skeleton className="h-8 w-28 rounded-sm" />
    </>

}