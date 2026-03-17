        async function getRecipes(){
            const ingredient = document.getElementById("ingredient").value;
            
            if(!ingredient){
                alert("Please enter an ingredient.");
                return;
            }

            const response = await fetch(`/api/recipes?ingredient=${ingredient}`);

            const data = await response.json();

            const result = document.getElementById("result");

            result.innerHTML = "";
                data.forEach(recipe => {
                    result.innerHTML += `<div>
                    <h3>${recipe.title}</h3>
                    <img src="${recipe.image}" alt="${recipe.title}">
                    <p>Likes: ${recipe.likes}</p>
                    </div>
                `;
                });
                }