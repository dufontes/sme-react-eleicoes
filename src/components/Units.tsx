import { fetchData } from '@/api'
import { use } from 'react'
import { Button } from './ui/button'
import { UnitType } from '@/types'

const Units = ({ onClose }: { onClose: () => void }) => {
  const units: UnitType[] = use(fetchData('/unidades'))

  return (
    <div>
      <Button onClick={onClose}>fechar</Button>
      <p>Unidades</p>
      <table>
        <tbody>
          {units.map((unit, index) => (
            <tr key={index}>
              <td>{unit.id}</td>
              <td>{unit.name}</td>
              <td>{unit.sector}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Units
