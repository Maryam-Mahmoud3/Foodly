let recipesContainer = document.querySelector(".recipes-container");   
let search = document.getElementById("search");
let allRecipes = [];
let request = new XMLHttpRequest();

request.open("GET", "https://dummyjson.com/recipes");
request.onload = function () {
    allRecipes = JSON.parse(request.responseText).recipes;
    displayRecipes(allRecipes);

};

request.send();


function displayRecipes(recipes) {
    recipesContainer.innerHTML = "";
    recipes.forEach(function (recipe) {
        recipesContainer.innerHTML += `
            <div class="recipe-card">
                <img src="${recipe.image}" alt="${recipe.name}">

                <div class="recipe-info">
                    <h3>${recipe.name}</h3>

                    <p>
                        <strong>Ingredients:</strong>
                        ${recipe.ingredients.slice(0,5).join(", ")}
                    </p>

                </div>

            </div>
        `;

    });

}

search.addEventListener("keyup", function () {
    let filteredRecipes = allRecipes.filter(function (recipe) {
        return recipe.name.toLowerCase().includes(search.value.toLowerCase());
    });

    displayRecipes(filteredRecipes);
});
