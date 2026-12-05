// function getBookRows(){
//     return [...document.querySelectorAll(".book")]
// }

// function getRowByBookId(id){
//     return document.querySelector(`.book[data-id="${id}"]`)
// }

// function getAvailableTitles(){
//     return [...document.querySelectorAll(`.book[data-available="true"]`)].map((el) =>{
//         return el.querySelector(`.title`).textContent
//     })
// }

// function findByAuthor(text){
//    return [...document.querySelectorAll(".book")]
//     .filter(el => el.querySelector(".author").textContent.trim().toLowerCase().includes(`${text.toLowerCase()}`))
//     .map(el => el.querySelector(".title").textContent)
// }


// function getRowFromButton(btn) {
//     return btn.closest(".book");
// }

// function readBooks(){
//     return [...document.querySelectorAll(`.book`)].map((el) =>{
//         return {
//             id: Number(el.dataset.id),
//             title: el.querySelector(`.title`).textContent,
//             author: el.querySelector(`.author`).textContent,
//             year: Number(el.querySelector(`.year`).textContent),
//             genre: el.dataset.genre,
//             rating: Number(el.querySelector(`.rating`).textContent),
//             available: Boolean(el.dataset.available === "true")
//         }
//     })
// }
// console.log(readBooks())