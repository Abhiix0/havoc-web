import { product } from './config/product'

function App() {
  return (
    <main className="foundation">
      <p className="foundation__eyebrow">HAVOC / W00</p>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="foundation__status">Repository foundation in progress</p>
    </main>
  )
}

export default App
