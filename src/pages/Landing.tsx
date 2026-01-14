import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="text-4xl font-bold mb-8">Anima</h1>
      <p className="mb-8 text-xl text-muted-foreground">Bem-vindo ao mundo dos Animas!</p>
      <div className="flex gap-4">
        <Link to="/login">
          <Button variant="default">Login</Button>
        </Link>
        <Link to="/register">
          <Button variant="outline">Registrar</Button>
        </Link>
      </div>
    </div>
  )
}
