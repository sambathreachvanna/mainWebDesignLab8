const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {

  // 1 - Random color for card
  let card = document.createElement("div");
  card.classList.add("card");
  card.style.backgroundColor = randomColor();
   
  // 2 - Set card text
  let text = document.createElement("p");
  text.textContent = "Description";
  card.appendChild(text);

  // 3 - Set card footer
  let card_footer = document.createElement("div");
  card_footer.classList.add("card-footer");
  card.appendChild(card_footer);

  //  4 - Manage footer button
  let button = document.createElement("button");
  button.type = "button";
  button.textContent = "Remove Card";
  card_footer.appendChild(button);

  button.addEventListener("click", () => card.remove());
   

  // 5 - Add card to containers
  let container = document.querySelector(".container");
  container.appendChild(card);
 
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);