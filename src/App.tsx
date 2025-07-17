import { Footer } from './components/Footer'
import Header from './components/Header'
import { Home } from './components/Home'

export function App() {
  return (
    <div className="flex flex-col w-full min-h-svh bg-slate-100">
      <Header />
      <div className="grow mx-auto w-full min-w-0 max-w-3xl bg-white shadow-lg md:rounded-md p-4">
        <Home />
      </div>
      <Footer />
    </div>
  )
}
