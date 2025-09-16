import { ItemEleicao } from './ItemEleicao'
import { PageTitle } from './PageTitle'

export const HomePage = () => {
  
  return (
    <div>
     

      <PageTitle
        title="Inscrição infantil: fila de espera"
        subtitle="Consulte a fila de espera por atendimento da unidade escolar."
        info="(informação atualizada em 30/08/2025)"
      />

      <ItemEleicao
        titulo="CONSELHO MUNICIPAL DE EDUCAÇÃO (CME) - 01 VAGA PARA SUPLENTE DE
                REPRESENTANTE DE ASSOCIAÇÕES DE PAIS E MESTRES (APM) DE ESCOLAS
                MUNICIPAIS - 05/2025"
        periodoCandidatura="de 14/08/2025 08:00 a 29/08/2025 17:00"
        descricaoCandidatura=" Descrição: Representante de Associações de Pais e Mestres
                      (APM) de escolas municipais - 1 vagas para Suplente. Prazo
                      para interposição de recurso das candidaturas: 05 e
                      08/09/2025, diretamente no Prédio da Secretaria Municipal
                      de Educação, situado à Avenida Vereador Narciso Yague
                      Guimarães, 02 - Centro Cívico, ou por meio do e-mail
                      sme@se-pmmc.com.br. Divulgação dos resultados de
                      interposição de recurso: a partir de 11/09/2025."


tituloLinkCandidatura= "Clique aqui == "
  urlCandidatura= "Candidatar-Se"
periodoValidacao=" de 04/09/2025 14:00 a 24/10/2025 17:00"
tituloLinkValidacao="Em breve - " 
urlValidacao="lista de candidatos validados"

periodoPleito = "de 12/09/2025 08:00 a 19/09/2025 17:00"
  tituloLinkPleito= "Período de votação. Aguarde == ."
  urlPleito="Resultados"

  periodoResulta="de 24/09/2025 14:00 a 24/10/2025 17:00"
  descricaoResulta=""
  tituloLinkResulta="Serão divulgados os eleitos nesta"
  urlResulta=" - Lista - "

      ></ItemEleicao>
    </div>
  )
}
