import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
	<div><h1>Hello TS World</h1></div>
`

function calcolaBiglietto(passeggero:string ,km: number, eta: number): string {
  const prezzoBase: number = km * 0.21
  let prezzoFinale: number
  if (eta < 18) {
    prezzoFinale = prezzoBase * 0.8
  } else if (eta >= 65) {
    prezzoFinale = prezzoBase * 0.6
  } else {
    prezzoFinale = prezzoBase
  }
  return `${passeggero}: ${prezzoFinale.toFixed(2)}€`
}

console.log(calcolaBiglietto("Alice", 100, 17))
console.log(calcolaBiglietto("Bob", 100, 65))
console.log(calcolaBiglietto("Charlie", 100, 30))