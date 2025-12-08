// let n = document.getElementById("num");
// let q = document.getElementById("qosh");
// let a = document.getElementById('ayir');
// let r = document.getElementById("reset")

// let yig = 0;
// q.addEventListener("click", () => {
//     yig++;
//     n.style.color = "#43ec49";
//     n.textContent = yig;
// });
// a.addEventListener('click', () => {
//     yig--;
//     n.style.color = "red";
//     n.textContent = yig;
// });
// r.addEventListener('click', () => {
//     yig = 0;
//     n.style.color = "blue";
//     n.textContent = yig;
// });
// ---------------------------------------------------------------
// ---------------------------------------------------------------
// function todo() {
//     // e.preventDefault()
//     const input =document.getElementById('input__two');
//     const text =input.value.trim();
//     if (text === '') return;
//     const li =document.createElement('li');
//     li.innerHTML = `
//         <span> ${text} </span>
//         <button onclick = "deleteTodo(this)"> Delete </button>
//     `;
//     const ul =document.getElementById('userLIst');
//     ul.appendChild(li);
//     input.value = "";
// };
// function deleteTodo (button){
//     const li =button.parentElement;
//     li.remove();
// }
// // ---------------------------------------------------------------
// // ---------------------------------------------------------------
// let input = document.getElementById("input__two");
// input.value=localStorage.getItem("input__two");

// input.addEventListener("input", ()=>{
//     localStorage.setItem("input__two", input.value);
// });

// let q ="irgji";
// let w =2;
// x = q/w;
// console.log(x);
// ------------------------------------------------------------------
// ------------------------------------------------------------------
// const data = [
//     {
//         img: "../img/choynak.jpg",
//         title: "Choynak",
//         text: "Bu yangi tavar",
//         narxi: "15000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Kitob",
//         text: "Bu yangi tavar",
//         narxi: "10000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Choy",
//         text: "Bu yangi tavar",
//         narxi: "1000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chontak",
//         text: "Bosh",
//         narxi: "0 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chinni",
//         text: "Bu yangi tavar",
//         narxi: "150000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Pioz",
//         text: "Bu tavar bozordan",
//         narxi: "5999 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Oy",
//         text: "Bu yangi tavar qomagan",
//         narxi: "Be baxo"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chualchang",
//         text: "Bu yangi tavar",
//         narxi: "0 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Ertak",
//         text: "Bu yangi tavar",
//         narxi: "500 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "On sakkiz",
//         text: "Bu yangi tavar",
//         narxi: "18000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Teskari",
//         text: "Bu yangi tavar",
//         narxi: "00051 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Bugagagaga",
//         text: "Bu yangi tavar",
//         narxi: "Be baxo"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Choynak",
//         text: "Bu yangi tavar",
//         narxi: "15000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Kitob",
//         text: "Bu yangi tavar",
//         narxi: "10000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Choy",
//         text: "Bu yangi tavar",
//         narxi: "1000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chontak",
//         text: "Bosh",
//         narxi: "0 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chinni",
//         text: "Bu yangi tavar",
//         narxi: "150000 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Pioz",
//         text: "Bu tavar bozordan",
//         narxi: "5999 som"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Oy",
//         text: "Bu yangi tavar qomagan",
//         narxi: "Be baxo"
//     },
//     {
//         img: "../img/choynak.jpg",
//         title: "Chualchang",
//         text: "Bu yangi tavar",
//         narxi: "0 som"
//     },
// ]
// function addUser() {
//     let result = "";
//     setTimeout(() => {
//         data.forEach((user) => {
//             result += `<li class="item" >
//             <img class="img" src="${user.img}">
//             <h1 class="title"> ${user.title}</h1>
//             <p class="text"> ${user.text}</p>
//             <b class="bold"> ${user.narxi}</b>
//             <h1 class="h1">0</h1>
//             <div class="div">
//                 <button class="qoshish btn" >+</button>
//                 <button class="resett  btn" >0</button>
//                 <button class="ayirish btn" >-</button>
//             </div>
//             </li>`
//         })
//         document.getElementById("list").innerHTML = result;
//         // 
//         document.querySelectorAll(".item").forEach((item) => {
//             let nomber = item.querySelector(".h1")
//             let nol = 0;
//             let qoshish = item.querySelector(".qoshish")
//             qoshish.addEventListener("click", () => {
//                 nol++;
//                 nomber.textContent = nol;
//             });
//             let ayirish = item.querySelector(".ayirish")
//             ayirish.addEventListener("click", () => {
//                 nol--;
//                 nomber.textContent = nol;
//             });
//             let reset = item.querySelector(".resett")
//             reset.addEventListener("click", () => {
//                 nol = 0;
//                 nomber.textContent = nol;
//             });
//         })
//     }, 1000);
// }
// addUser();
// ==============================
// ==============================
// DATA FACE API
// let card = document.getElementById("card");
// function app() {
//   fetch('https://jsonplaceholder.typicode.com/users')
//     .then(response => response.json())
//     .then(data => {
//       data.forEach(item => {
//         card.innerHTML += `
//             <li class="item">
//                 <img class="img" src="https://picsum.photos/id/1083
//                 /200/300" alt="">
//                 <p class="text">${item.id}</p>
//                 <b class="text">${item.name}</b>
//                 <h2 class="title">${item.username}</h2>
//                 <a class="link" href="${item.email}">${item.email}</a>
//             </li>
//             `
//       });
//     })
// }
// app()
// -------------------------------------------------------------
// -------------------------------------------------------------
// USER  email
// let btn =document.getElementById("btn");
// function user() {
//   let email =document.getElementById("email").value;
//   let password =document.getElementById("password").value;
//   let messag =document.getElementById("messag");

//   let realemail = "Gaz@gmail.com"
//   let realpassword = "734";

//   if (email === realemail && password === realpassword){
//     messag.innerHTML="Perfect";
//     messag.style.color="green";
//   }else{
//     messag.innerHTML="BAN uch oyga";
//     messag.style.color="red";
//   }
// }
// -----------------------------------------------------------
// let messag = document.getElementById("messag");
// let btn = document.getElementById("btn");

// btn.addEventListener("click", function (e) {
//   e.preventDefault();
//   let email = document.getElementById("email").value;
//   let password = document.getElementById("password").value;

//   let realemail = "Gaz@gmail.com"
//   let realpassword = "734";

//   if (email === realemail && password === realpassword) {
//     messag.innerHTML = "Perfect";
//     messag.style.color = "green";
//   } else {
//     messag.innerHTML = "BAN uch oyga";
//     messag.style.color = "red";
//   }
// })














