const title = document.getElementById("title");
const btn = document.querySelector("#btn");
const list = document.querySelector("#list");
const input = document.getElementById("input");
const output = document.getElementById("output");

const li = document.createElement("li");
li.textContent = "This is a new list item.";
list.appendChild(li);

btn.addEventListener("click", () => {
  title.textContent = "Button Clicked!";
  title.style.color = "red";
});

document.getElementById("greet-btn").addEventListener("click", () => {
  const name = input.value;
  output.textContent = `Hello, ${name}!`;
});
