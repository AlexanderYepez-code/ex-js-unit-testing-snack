const getInitials = (string) => {
  return string
    .split(" ")
    .map(n => n[0])
    .join("");
};

const createSlug = (str) => {
if(typeof str !== "string"|| str.trim() === ""){
    throw new Error ( 'lo Spazione è vuoto')

  }
  return str
    .toLowerCase()
    .trim()
    .split(" ")
    .join("-");
};

const average = (arr) =>{
  const sum = arr.reduce((acc, num) => acc + num,0)
  const media = sum / arr.length
  return media 

}
const isPalindrome = (str) => {
  const stringa = str.toLowerCase();
  return(
    stringa === stringa.split("").reverse().join("")
  )


}

const findPostById = ( posts, id)=>{
  const postByID = posts.find(p => p.id === id);
  return postByID

}
module.exports = {
  getInitials,
  createSlug,
  average,
  isPalindrome,
  findPostById,
};