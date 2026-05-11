const { getInitials, createSlug, average, isPalindrome, findPostById } = require("./utils");


describe('Test che manipolano stringhe', () => {
  test('La funzione getInitials restituisce le iniziali del nome completo', () => {
    expect(getInitials('John Doe')).toBe('JD');

  })
  test("La funzione isPalindrome verifica se una stringa è un palindromo.", () => {
    expect(isPalindrome('anna')).toBeTruthy()
  })


});

describe('test che manipolano array',()=>{
test("La funzione average calcola la media aritmetica di un array di numeri.", () => {
  expect(average([2, 5, 7, 7])).toBe(5.25)

})
const posts = [
  {
    id: 1,
    title: "Introduzione a JavaScript",
    slug: "introduzione-a-javascript"
  },
  {
    id: 2,
    title: "React Hooks spiegati bene",
    slug: "react-hooks-spiegati-bene"
  },
  {
    id: 3,
    title: "Come creare uno slug in JS",
    slug: "come-creare-uno-slug-in-js"
  }
];
test("La funzione findPostById restituisce il post corretto dato l’array di post e l’id", () => {

  expect(findPostById(posts, 2)).toEqual({
    id: 2,
    title: "React Hooks spiegati bene",
    slug: "react-hooks-spiegati-bene"
  })
})



})


describe('test che manipolano lo slug',()=>{
  test('La funzione createSlug restituisce una stringa in lowercase.', () => {
  expect(createSlug('MARCO')).toBe('marco');
  expect(createSlug('Mirko')).toBe('mirko')
})




test("La funzione createSlug sostituisce gli spazi con -.", () => {
  expect(createSlug("Questo e un test")).toBe("questo-e-un-test")
})




test("La funzione createSlug lancia un errore se il titolo è vuoto o non valido.", () => {
  expect(() => createSlug("")).toThrow()
})

})






