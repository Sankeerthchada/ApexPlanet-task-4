// Welcome

function welcomeMessage(){

alert(
"Welcome to My Portfolio Website"
);

}

// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let message =
document.getElementById("message").value;

let output =
document.getElementById("formMessage");

let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name === ""){

output.innerHTML =
"Enter Name";

output.style.color="red";
return;

}

if(!emailPattern.test(email)){

output.innerHTML =
"Invalid Email";

output.style.color="red";
return;

}

if(message === ""){

output.innerHTML =
"Enter Message";

output.style.color="red";
return;

}

output.innerHTML =
"Message Sent Successfully";

output.style.color="green";

});

// TO-DO WITH LOCAL STORAGE

loadTasks();

function addTask(){

let taskInput =
document.getElementById("taskInput");

let task =
taskInput.value.trim();

if(task === ""){
return;
}

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

tasks.push(task);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

taskInput.value="";

loadTasks();

}

function loadTasks(){

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

let list =
document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li =
document.createElement("li");

li.innerHTML=
`${task}
<button onclick="deleteTask(${index})">
Delete
</button>`;

list.appendChild(li);

});

}

function deleteTask(index){

let tasks =
JSON.parse(
localStorage.getItem("tasks")
);

tasks.splice(index,1);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

loadTasks();

}

// PRODUCTS

let products = [

{
name:"Dell Laptop",
category:"Laptop",
price:55000
},

{
name:"HP Laptop",
category:"Laptop",
price:60000
},

{
name:"Samsung Phone",
category:"Phone",
price:25000
},

{
name:"iPhone",
category:"Phone",
price:70000
}

];

displayProducts();

function displayProducts(){

let category =
document.getElementById(
"filterCategory"
).value;

let sort =
document.getElementById(
"sortPrice"
).value;

let filtered =
products;

if(category !== "all"){

filtered =
filtered.filter(
p=>p.category===category
);

}

if(sort==="low"){

filtered.sort(
(a,b)=>a.price-b.price
);

}

if(sort==="high"){

filtered.sort(
(a,b)=>b.price-a.price
);

}

let container =
document.getElementById(
"productContainer"
);

container.innerHTML="";

filtered.forEach(product=>{

container.innerHTML +=

`
<div class="product">

<h3>${product.name}</h3>

<p>
Category:
${product.category}
</p>

<p>
₹${product.price}
</p>

</div>
`;

});

}