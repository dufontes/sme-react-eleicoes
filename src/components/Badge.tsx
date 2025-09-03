import { ReactNode } from "react"

export const Badge = ({children, isDanger = false}:{children:ReactNode, isDanger?:boolean}) => {

    
    return <span className={`${isDanger ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"} text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm`}>{children}</span>

}