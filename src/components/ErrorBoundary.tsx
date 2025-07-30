import React from "react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { Badge } from "./ui/badge";

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: any }
> {
  constructor(props: any) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto w-full min-w-0 max-w-3xl p-4">
          <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertTitle><strong>Atenção! Erro.</strong> </AlertTitle>
            <AlertDescription>
              <p>Ocorreu um erro de comunicação com o servidor.</p>
              <ul className="list-inside list-disc mb-4">
                <li>Verifique sua conexão com a internet;</li>
                <li>Tente novamente mais tarde;</li>
                <li>Entre em contato com o DTE.</li>
              </ul>
              <Badge variant="destructive">
                Mensagem: {this.state.error.message}
              </Badge>
            </AlertDescription>
          </Alert>
        </div>
      );
    }

    return this.props.children;
  }
}
