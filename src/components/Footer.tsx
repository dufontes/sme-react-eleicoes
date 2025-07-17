import { Button } from './ui/button'

export const Footer = () => {
  return (
    <footer className="w-full max-w-screen-xl mx-auto text-center mt-4 p-4">
      <p className="text-gray-500 text-center font-light leading-5">
        <strong>SECRETARIA MUNICIPAL EDUCAÇÃO</strong>
        <br />
        <em>Departamento de Tecnologia Educacional</em>
      </p>

      <Button variant="link" size="lg" asChild>
        <a
          href="https://portal.sme-mogidascruzes.sp.gov.br"
          className=""
          target="_blank"
        >
          https://portal.sme-mogidascruzes.sp.gov.br
        </a>
      </Button>
    </footer>
  )
}
