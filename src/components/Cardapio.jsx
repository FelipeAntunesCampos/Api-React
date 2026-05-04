import { useEffect, useState } from "react"
import styles from './Cardapio.module.css'

function Cardapio() {
  //useState que o professor vai passar
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)

  // useEffect que o professor vai passar
  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=BreakFast')
    .then(Response => Response.json())
    .then(dados => {
      setPratos(dados.meals)
      setCarregando(false)
    })
    .catch(erro => {
      console.error("Deu ruim na busca:", erro)
      setCarregando(false)
      
    })
  })

  
  // carregamento que o professor vai passar
  if (carregando) {
    return <h2> className={styles.loading}Buscando pratos....</h2>
  }

  return (
    <div className={styles.container}>
      <h1>Cardápio BreakFast</h1>
      
      <div className={styles.grid}>
        {pratos.map(item => (
          <div key={item.idMeal} className={styles.card}>
            <img src={item.strMealThumb} alt={item.strMeal} />
            <h3>{item.strMeal}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Cardapio