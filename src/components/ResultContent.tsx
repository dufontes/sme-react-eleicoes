import { useResponsive } from "@/hooks/useResponsive";
import { RejectedUnitType, SearchType } from "@/types";
import { ResultList } from "./ResultList";
import { ResultTable } from "./ResultTable";
import { useEffect, useState } from "react";
import { useProtocolo, useResultado } from "@/hooks/useApiQueries";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { FileWarning, InfoIcon } from "lucide-react";
import { format } from "date-fns";

export const ResultContent = ({ code, cpf, unit, phase }: SearchType) => {
    const { data: items } = useResultado({ code, cpf, unit, phase })
    const { data: protocolo } = useProtocolo({ code, cpf })

    const { isMobile } = useResponsive()
    const [selected, setSelected] = useState<string | undefined>()

    useEffect(() => {
        if (code) {
            setSelected(code)
        }
    }, [code])

    if (items.length == 0) {
        return <Alert variant={'destructive'}>
            <FileWarning className="h-4 w-4" />
            <AlertDescription>Nenhum registro encontrado com os parâmetros pesquisados. </AlertDescription>
        </Alert>
    }

    return <>
        {protocolo && (
            <Alert className='bg-primary/10 border-primary' >
                <InfoIcon className="h-4 w-4" />
                <AlertTitle>DADOS DA INSCRIÇÃO</AlertTitle>
                <AlertDescription>
                    <div className="leading text-primary">
                        <p>
                            Nome: <strong>{protocolo.name}</strong>
                        </p>
                        <p>
                            Responsáveis: <strong>{protocolo.parents}</strong>
                        </p>
                        <p>
                            Intenção: <strong>{protocolo.intention}</strong>
                        </p>
                        <p>
                            Período: <strong>{protocolo.period}</strong>
                        </p>
                        <p>
                            Unidade preferencial: <strong>{protocolo.unit}</strong>
                        </p>
                        <hr className="h-px my-4 bg-primary border-0" />
                        <p>
                            Setor: <strong>{protocolo.sector}</strong>
                        </p>
                        <p>
                            Fase de ensino: <strong>{protocolo.phase}</strong>
                        </p>
                    </div>
                    {protocolo.rejected.length > 0 && (
                        <div className="mt-4 text-xs">
                            <h2 className="mb-1 font-medium tracking-tight uppercase">Escolas rejeitadas pelos responsáveis:</h2>
                            <ul className="max-w-md ms-4 space-y-1 list-disc list-inside">
                                {protocolo.rejected.map((i: RejectedUnitType, index) => (
                                    <li key={index}>{format(i.date, 'dd/MM/yyyy')}: {i.unit}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </AlertDescription>
            </Alert>
        )}

        {isMobile ? (
            <ResultList selected={selected} items={items} />
        ) : (
            <ResultTable selected={selected} items={items} />
        )}

        <p className="font-light text-center text-muted-foreground italic">
            *Com matricula em outra unidade escolar ou em atendimento parcial.
        </p>
    </>
}
