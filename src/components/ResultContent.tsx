import { useResponsive } from "@/hooks/useResponsive";
import { ResultItemType, SearchType } from "@/types";
import { ResultList } from "./ResultList";
import { ResultTable } from "./ResultTable";
import { use, useEffect, useState } from "react";
import { fetchData } from "@/api";

export const ResultContent = ({ code, cpf, unit, phase }: SearchType) => {
    const items: ResultItemType[] = use(fetchData('/fila', { unit: unit, phase: phase, code: code, cpf: cpf }))

    const { isMobile } = useResponsive()
    const [selected, setSelected] = useState<string | undefined>()

    useEffect(() => {
        if (code) {
            setSelected(code)
        }
    }, [code])


    return <>
        {isMobile ? (
            <ResultList selected={selected} items={items} />
        ) : (
            <ResultTable selected={selected} items={items} />
        )}
    </>
}
