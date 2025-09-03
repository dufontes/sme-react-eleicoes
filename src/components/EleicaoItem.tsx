export const EleicaoItem = ({ item }: { item: any }) => {
    return <li className='p-4 bg-gray-50 hover:bg-gray-200 shadow mb-2 rounded-lg'>
        {item.entidade} - {item.periodo}<br />
        <small>{item.titulo}</small>
    </li>
}