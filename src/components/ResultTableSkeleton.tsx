import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import { Skeleton } from './ui/skeleton'

const ResultTableSkeleton = () => {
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
              <TableCell>
                <Skeleton className="h-6 w-6 rounded-full" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-[60px]" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-[100px]" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-[40px]" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-[40px]" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-5 w-[100px]" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default ResultTableSkeleton
