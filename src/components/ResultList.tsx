import { Badge } from './ui/badge'
import { ResultItemType } from '@/types'

type ResultListProps = {
  selected?: string
  items: ResultItemType[]
}
export const ResultList = ({ selected, items }: ResultListProps) => {
  return (
    <div>
      <ul className="w-full divide-y divide-gray-200 dark:divide-gray-700">
        <li className="pb-3 sm:pb-4 ">
          <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm uppercase">
            <div className="shrink-0 w-10 text-center">#</div>
            <div className="flex-1 min-w-0">Dados da inscrição</div>
            <div className="inline-flex items-center text-xs font-semibold dark:text-white">
              Situação
            </div>
          </div>
        </li>
        {items.map((item, index) => (
          <li
            key={index}
            className={`pb-3 sm:pb-4 ${selected == item.code ? 'text-primary bg-primary/10 rounded-lg p-2' : ''} `}
          >
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="shrink-0 w-10 text-lg text-center font-bold">
                {item.order}º
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  Protocolo: {item.code}{' '}
                </p>
                <p className="text-sm">
                  Iniciais da criança: <strong>{item.initials}</strong>
                  <br />
                  Iniciais do responsável:{' '}
                  <strong>{item.tutorInitials} </strong>
                </p>
              </div>
              <div>
                <Badge variant={"warning"}>
                  {item.status}
                </Badge>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
