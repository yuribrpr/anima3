import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

export default function Home() {
  const navigate = useNavigate()

  const handleLogout = () => {
    // TODO: Implementar logout
    navigate("/")
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold">Anima</h1>
        <Button variant="outline" onClick={handleLogout}>Sair</Button>
      </header>
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-bold mb-4">Bem-vindo, Domador!</h2>
        <p className="text-muted-foreground">Aqui será o painel principal do jogo.</p>
        {/* Futuramente aqui entrarão os componentes do jogo */}
      </main>
    </div>
  )
}
