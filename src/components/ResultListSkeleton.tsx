import { useResponsive } from '@/hooks/useResponsive'
import { Skeleton } from './ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'

export const ResultListSkeleton = () => {
  const { isMobile} = useResponsive()

  if (isMobile) {
    return (
      <div>
        <ul className="w-full divide-y divide-gray-200 dark:divide-gray-700">
          <li className="pb-3 sm:pb-4 ">
            <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm uppercase">
              <div className="shrink-0 w-10 text-center">#</div>
              <div className="flex-1 min-w-0">Dados da inscrição</div>
              <div className="inline-flex items-center text-xs font-semibold text-gray-900 dark:text-white">
                Status
              </div>
            </div>
          </li>

          {[...Array(3).keys()].map((i) => (
            <li key={i} className="pb-3 sm:pb-4 ">
              <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm uppercase">
                <div className="shrink-0 w-10 text-center p-2">
                  <Skeleton className="h-7 w-7 rounded-full" />
                </div>
                <div className="flex-1 min-w-0 space-y-1 py-2">
                  <Skeleton className="h-4 w-[180px]" />
                  <Skeleton className="h-3 w-[160px]" />
                  <Skeleton className="h-3 w-[170px]" />
                </div>
                <div className="inline-flex items-center text-xs font-semibold text-gray-900 dark:text-white">
                  <Skeleton className="h-6 w-[100px]" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ordem</TableHead>
            <TableHead>Protocolo</TableHead>
            <TableHead>Data de inscrição</TableHead>
            <TableHead>Iniciais da criança</TableHead>
            <TableHead>Iniciais do responsável</TableHead>
            <TableHead className="text-right">Situação*</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-sm">
          {[...Array(3).keys()].map((i) => (
            <TableRow key={i}>
              <TableCell><Skeleton className="h-5 w-5 rounded-full" /></TableCell>
              <TableCell><Skeleton className="h-4 w-[50px]" /></TableCell>
              <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
              <TableCell><Skeleton className="h-4 w-[60px]" /></TableCell>
              <TableCell><Skeleton className="h-4 w-[60px]" /></TableCell>
              <TableCell className="text-right"><Skeleton className="h-4 w-[100px]" /></TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}