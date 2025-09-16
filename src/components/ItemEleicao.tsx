interface ItemEleicaoProps {
  titulo: string

  periodoCandidatura?: string
  descricaoCandidatura?: string
  tituloLinkCandidatura?: string
  urlCandidatura?: string

  periodoValidacao?: string
  tituloLinkValidacao?: string
  urlValidacao?: string

  periodoPleito?: string
  tituloLinkPleito?: string
  urlPleito?: string

  periodoResulta?: string
  descricaoResulta?: string
  tituloLinkResulta?: string
  urlResulta?: string
}

export const ItemEleicao = ({
  titulo,
  periodoCandidatura,
  descricaoCandidatura,
  tituloLinkCandidatura,
  urlCandidatura,
  periodoValidacao,
  tituloLinkValidacao,
  urlValidacao,
  periodoPleito,
  tituloLinkPleito,
  urlPleito,
  periodoResulta,
  descricaoResulta,
  tituloLinkResulta,
  urlResulta,
}: ItemEleicaoProps) => {
  return (
    <div className="">
      <div className="w-180 flex items-center border-gray-200 rounded-sm shadow-2xl mt-4">
        <div id="accordion-nested-parent" data-accordion="open">
          <h2 id="accordion-collapse-heading-11111">
            <button
              type="button"
              className="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 rounded-t-xl focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3"
              data-accordion-target="#accordion-collapse-body-11"
              aria-expanded="true"
              aria-controls="accordion-collapse-body-11111"
            >
              <span>
                {titulo}
              </span>
              <svg
                data-accordion-icon
                className="w-3 h-3 rotate-180 shrink-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5 5 1 1 5"
                />
              </svg>
            </button>
          </h2>
          <div
            id="accordion-collapse-body-11111"
            className=""
            aria-labelledby="accordion-collapse-heading-11111"
          >
            <div className="p-5 border border-b-0 border-gray-200 dark:border-gray-700 dark:bg-gray-900">
              <div id="accordion-nested-collapse" data-accordion="open">
                <h2 id="accordion-nested-collapse-heading-11111">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full p-5 rounded-t-xl font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3"
                    data-accordion-target="#accordion-nested-collapse-body-1"
                    aria-expanded="false"
                    aria-controls="accordion-nested-collapse-body-1"
                  >
                    <span>Candidatura</span>
                    <svg
                      data-accordion-icon
                      className="w-3 h-3 rotate-180 shrink-0"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 10 6"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5 5 1 1 5"
                      />
                    </svg>
                  </button>
                </h2>
                <div
                  id="accordion-nested-collapse-body-11111"
                  className=""
                  aria-labelledby="accordion-nested-collapse-heading-11111"
                >
                  <div className="p-5 border border-b-0 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400">
                      {periodoCandidatura}
                    </p>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                     {descricaoCandidatura}
                    </p>
                    =={tituloLinkCandidatura}
                    <a
                      href="https://sge.sme-mogidascruzes.sp.gov.br/form_votacoes_candidatos/form_votacoes_candidatos.php?id=0&votacao_id=456"
                      className="text-blue-600 dark:text-blue-500 hover:underline"
                    >
                      {urlCandidatura}
                    </a>
                  </div>
                </div>
                <h2 id="accordion-nested-collapse-heading-21111">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3"
                    data-accordion-target="#accordion-nested-collapse-body-2"
                    aria-expanded="false"
                    aria-controls="accordion-nested-collapse-body-2"
                  >
                    <span>Validação dos candidatos</span>
                    <svg
                      data-accordion-icon
                      className="w-3 h-3 rotate-180 shrink-0"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 10 6"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5 5 1 1 5"
                      />
                    </svg>
                  </button>
                </h2>
                <div
                  id="accordion-nested-collapse-body-21111"
                  className=""
                  aria-labelledby="accordion-nested-collapse-heading-21111"
                >
                  <div className="p-5 border border-b-0 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400">
                     {periodoValidacao}
                    </p>
                    {tituloLinkValidacao}
                    <a
                      href="https://sge.sme-mogidascruzes.sp.gov.br/form_votacoes_candidatos/form_votacoes_candidatos.php?id=0&votacao_id=456"
                      className="text-blue-600 dark:text-blue-500 hover:underline"
                    >
                      {urlValidacao}
                    </a>
                  </div>
                </div>
                <h2 id="accordion-nested-collapse-heading-31111">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-gray-200 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3"
                    data-accordion-target="#accordion-nested-collapse-body-3"
                    aria-expanded="false"
                    aria-controls="accordion-nested-collapse-body-3"
                  >
                    <span>Pleito</span>
                    <svg
                      data-accordion-icon
                      className="w-3 h-3 rotate-180 shrink-0"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 10 6"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5 5 1 1 5"
                      />
                    </svg>
                  </button>
                </h2>
                <div
                  id="accordion-nested-collapse-body-31111"
                  className=""
                  aria-labelledby="accordion-nested-collapse-heading-31111"
                >
                  <div className="p-5 border border-gray-200 dark:border-gray-700">
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                     {periodoPleito}
                    </p>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                      {tituloLinkPleito} {urlPleito}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h2 id="accordion-collapse-heading-21111">
            <button
              type="button"
              className="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-gray-200 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3"
              data-accordion-target="#accordion-collapse-body-2"
              aria-expanded="false"
              aria-controls="accordion-collapse-body-21111"
            >
              <span>Resultado</span>
              <svg
                data-accordion-icon
                className="w-3 h-3 rotate-180 shrink-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5 5 1 1 5"
                />
              </svg>
            </button>
          </h2>
          <div
            id="accordion-collapse-body-21111"
            aria-labelledby="accordion-collapse-heading-21111"
            className=""
          >
            <div className="p-5 border border-gray-200 dark:border-gray-700">
              <p className="mb-2 text-gray-500 dark:text-gray-400">
                {descricaoResulta}
              </p>
              <p className="text-gray-500 dark:text-gray-400">
                {tituloLinkResulta}
                <a
                  href="https://flowbite.com/figma/"
                  className="text-blue-600 dark:text-blue-500 hover:underline"
                >
                 {urlResulta}
                </a>{' '}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
