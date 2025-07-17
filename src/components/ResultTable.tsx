import { format } from 'date-fns'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import { Badge } from './ui/badge'
import { ResultItemType } from '@/types'

type ResultTableProps = {
  selected?: string
  items: ResultItemType[]
}
export const ResultTable = ({ selected, items }: ResultTableProps) => {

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
          {items.map((item, index) => (
            <TableRow
              key={index}
              className={`${selected == item.code ? 'border-2 border-sky-700 rounded-lg bg-sky-50' : ''} `}
            >
              <TableCell className="font-medium">{index + 1}º</TableCell>
              <TableCell>{item.code}</TableCell>
              <TableCell>{format(item.date, 'dd/MM/yyyy')}</TableCell>
              <TableCell>{item.initials}</TableCell>
              <TableCell>{item.tutorInitials}</TableCell>
              <TableCell className="text-right">
                <Badge className="bg-lime-300  text-xs " variant="outline">
                  {item.status} {item.registered && '*'}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
