import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import Header from './components/Header'
import { Home } from './components/Home'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { Card, CardContent } from './components/ui/card'

const queryClient = new QueryClient()

export function App() {
  return (
    <div className="flex flex-col w-full min-h-svh bg-secondary">
      <Header />
      <ErrorBoundary >
        <Card className="grow mx-auto w-full min-w-0 max-w-3xl">
          <CardContent>
            <QueryClientProvider client={queryClient}>
              <Home />
            </QueryClientProvider>
          </CardContent>
        </Card>
      </ErrorBoundary>
      <Footer />
    </div>
  )
}
