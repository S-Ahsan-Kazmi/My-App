// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAuth,
           createUserWithEmailAndPassword,
           signInWithEmailAndPassword,
            } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
 import { getFirestore,collection, addDoc,getDocs,doc, deleteDoc,updateDoc  } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";          
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDos1T6jHYxRNDGMiLbgtYKTXeanGC6yGQ",
    authDomain: "my-first-project-29a98.firebaseapp.com",
    projectId: "my-first-project-29a98",
    storageBucket: "my-first-project-29a98.firebasestorage.app",
    messagingSenderId: "568843571334",
    appId: "1:568843571334:web:4d5d5100e7857e877c8107",
    measurementId: "G-CMGFR93NX5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

let semail = document.querySelector("#semail");
let spass = document.querySelector("#spass");
let lemail = document.querySelector("#lemail");
let lpass = document.querySelector("#lpass");
let loginBtn = document.querySelector("#login-btn");
// console.log(lemail,lpass,loginBtn);
let signupBtn = document.querySelector("#signup-btn");
let logoutBtn = document.querySelector(".logout-btn");

// console.log(logoutBtn);
if (signupBtn) {

    signupBtn.addEventListener("click",()=>{
    // console.log(semail.value,spass.value);
    

createUserWithEmailAndPassword(auth, semail.value, spass.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log("user==>",user);
    window.location.href = "login.html"
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
    console.log("errorMessage==>",errorMessage);
    console.log("errorCode==>",errorCode);
    alert(errorMessage)
    
  });
  semail.value = "";
  spass.value = "";
})

}




if(loginBtn){
 loginBtn.addEventListener("click",()=>{
// console.log("ahsan");
signInWithEmailAndPassword(auth, lemail.value, lpass.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    // ...
    // console.log("user===>",user);
    window.location.href = "dashboard.html"
    
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log("errorMessage====>",errorMessage);
    
  });

 
})

}






if (logoutBtn) {
    
   logoutBtn.addEventListener("click",()=>{
    window.location.href = "index.html"
})


}


let cardsContainer = document.querySelector(".cards-container");

let imageURL = document.querySelector("#image-url");
let text = document.querySelector("#text");
let addProductBtn = document.querySelector(".add-product-btn");
addProductBtn.addEventListener("click",async()=>{

// console.log(db);
try {
  const docRef = await addDoc(collection(db, "users"), {
    img:imageURL.value,
    textValue:text.value

  });
  console.log("Document written with ID: ", docRef.id);
  imageURL.value = ""
  text.value = ""
  readData()
} catch (e) {
  console.error("Error adding document: ", e);
}

})

let readData = async ()=>{
cardsContainer.innerHTML = ""
const querySnapshot = await getDocs(collection(db, "users"));
querySnapshot.forEach((doc) => {
  // console.log(doc.data());
  cardsContainer.innerHTML += `<div class="card">
    <img src="${doc.data().img}" alt="">
    <div class="item-container">
    <ul>
    <li>${doc.data().textValue}</li>
   
    </ul>
    </div>

    <div class="btn">

       <button onclick='edit("${doc.id}")'>Edit</button> <button onclick='delet("${doc.id}")'>delete</button>

    </div>
</div>`
});



}
readData()

async function delet(e) {
  // console.log(e);
  cardsContainer.innerHTML = ""
  await deleteDoc(doc(db, "users", e));
readData()
  
}
window.delet = delet


// edit wala kaam okay abhi nahi ha

async function edit (e) {
text.value = ""      
const cityRef = doc(db, "user", e);
let getValue = prompt("Enter value","");

// Remove the 'capital' field from the document
await updateDoc(cityRef, {
    textValue: getValue

});

readData();

}
window.edit = edit