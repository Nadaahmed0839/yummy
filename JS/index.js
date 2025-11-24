// sections handling part

searchSection = document.getElementById("searchSection");
categoriesSection = document.getElementById("categoriesSection");
areasSection = document.getElementById("areasSection");
ingrSection = document.getElementById("ingrSection");
contactUsSection = document.getElementById("contactUsSection");
homeSection = document.getElementById("homeSection")


function hideAllSections() {
    searchSection.classList.add("d-none");
    categoriesSection.classList.add("d-none");
    areasSection.classList.add("d-none");
    ingrSection.classList.add("d-none");
    contactUsSection.classList.add("d-none");
    homeSection.classList.add("d-none")
}

document.getElementById("navSearch").addEventListener("click", () => {
    hideAllSections();
    searchSection.classList.remove("d-none");
});

document.getElementById("navCategories").addEventListener("click", () => {
    hideAllSections();
    categoriesSection.classList.remove("d-none");
});

document.getElementById("navAreas").addEventListener("click", () => {
    hideAllSections();
    areasSection.classList.remove("d-none");
});

document.getElementById("navIngredients").addEventListener("click", () => {
    hideAllSections();
    ingrSection.classList.remove("d-none");
});

document.getElementById("navContact").addEventListener("click", () => {
    hideAllSections();
    contactUsSection.classList.remove("d-none");
});




window.addEventListener("load", function () {
    document.getElementById("loadingScreen").style.display = "none";
});

// SIDE NAVBAR PART
let offcanvas = document.getElementById("offcanvas")
let barsIcon = document.getElementById("barsIcon")
let closeIcon = document.getElementById("closeIcon")
let navbarSupportedContent = document.getElementById("navbarSupportedContent");

function openMenu() {
    offcanvas.style.cssText = `
                left : 250px;
                transition : left 1.1s ease;
    `
    navbarSupportedContent.style.cssText = `
                left: 0;
                transition: left 1.1s ease;
    `;
    closeIcon.classList.replace("d-none", "d-block");
    barsIcon.classList.replace("d-block", "d-none");
}

function closeMenu() {
    offcanvas.style.cssText = `
        left : 0;
        transition: 1.1s ease;
    `
    navbarSupportedContent.style.cssText = `
        left: -250px;
        transition: left 1.1s ease;
    `;

    closeIcon.classList.replace("d-block", "d-none");
    barsIcon.classList.replace("d-none", "d-block");
}


barsIcon.addEventListener("click", openMenu);
closeIcon.addEventListener("click", closeMenu);



// Default page

let numberOfMeals;
let mealId;
let data;
let homeMealsRow = document.getElementById("homeMealsRow");
let homeMealDetails = document.getElementById("homeMealDetails");




async function defaultPage() {

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");

    data = await res.json();

    numberOfMeals = data.meals.length;

    let cartona = ``;

    for (let i = 0; i < 20 && i < numberOfMeals; i++) {

        cartona += `

                   <div class="col-md-3 py-3 px-3">
                        <div class="meal-card" data-id="${data.meals[i].idMeal}">
                            <img class="rounded-2" src="${data.meals[i].strMealThumb}" alt="pizza">
                            <div class="overlay rounded-2 d-flex align-items-center px-3">
                                <h1>${data.meals[i].strMeal}</h1>
                            </div>

                        </div>
                    </div>

        `

    }

    homeMealsRow.innerHTML = cartona;

}

defaultPage();

async function showHomeMealDetails(mealId) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    data = await res.json();

    const meal = data.meals[0];

    let cartona = `
              <div class="col-md-4 py-5">
                    <div class="meal-img text-white mx-4">
                        <img class="rounded-2 w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h1 class="fs-3">${meal.strMeal}</h1>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="meal-details text-white mx-4">
                        <h1 class="pb-3 fs-3">Instructions</h1>
                        <p class="pb-3">${meal.strInstructions}</p>

                        <h3 class="fs-3 pb-2 fw-bolder">Area : <span class="fw-medium">${meal.strArea}</span></h3>
                        <h3 class="fs-3 pb-2 fw-bolder">Category : <span class="fw-medium">${meal.strCategory}</span>
                        </h3>

                        <h3 class="fs-3 pb-2 fw-bolder mb-3">Recipes : <br><br>
                            ${[...Array(20).keys()].map(i => meal[`strIngredient${i + 1}`] ? `<span
                                class="alert alert-info fs-5 fw-medium me-2 mb-1 d-inline-block">${meal[`strIngredient${i + 1}`]}</span>` : '').join('')}
                        </h3>
                       <h3 class="fs-3 pb-2 fw-bolder">Tags : <br> <br>
                           ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success px-5 py-2">Source</a>` : ''}
                           ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger px-5 py-2">YouTube</a>` : ''}
                       </h3>

                    </div>
                </div>
        `;

    homeMealDetails.innerHTML = cartona;
    homeMealDetails.classList.remove("d-none");

    homeMealsRow.classList.add("d-none");

}

document.addEventListener("click", function (e) {
    let card = e.target.closest(".meal-card, .meals-in-each-cat-card, .meal-area-card");
    if (card) {
        mealId = card.dataset.id;
        showHomeMealDetails(mealId);
    }
});

//=================================================

// //SEARCH

let data2;

let searchByNameInput = document.getElementById("searchByNameInput");
let searchByFirstLetterInput = document.getElementById("searchByFirstLetterInput");
let searchMealsRow = document.getElementById("searchMealsRow");
let searchMealDetails = document.getElementById("searchMealDetails");
let inputsSearch = document.getElementById("inputsSearch")

async function searchByName() {

    let EnteredValue = searchByNameInput.value;

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${EnteredValue}`);

    data = await res.json();
    numberOfMeals = data.meals.length;

}

async function searchByFLetter() {



    let EnteredLetter = searchByFirstLetterInput.value.trim();

    let res2 = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${EnteredLetter}`)
    data2 = await res2.json();
    numberOfMeals = data2.meals.length;

}

searchByNameInput.addEventListener("input", async function () {
    await searchByName();

    let cartona = ``

    for (let i = 0; i < 20 && i < numberOfMeals; i++) {

        cartona += `
                   <div class="col-md-3 py-3 px-3">
                        <div class="meal-card" data-id="${data.meals[i].idMeal}">
                             <img class="rounded-2" src="${data.meals[i].strMealThumb}" alt="pizza">
                             <div class="overlay rounded-2 d-flex align-items-center px-3">
                                 <h1>${data.meals[i].strMeal}</h1>
                             </div>
                        </div>
                    </div>
        `

    }

    searchMealsRow.innerHTML = cartona;

}
)

searchByFirstLetterInput.addEventListener("input", async function () {

    await searchByFLetter();


    let cartona = ``

    for (let i = 0; i < 20 && i < numberOfMeals; i++) {

        cartona += `
                   <div class="col-md-3 py-3 px-3">
                        <div class="meal-card" data-id="${data2.meals[i].idMeal}">
                             <img class="rounded-2" src="${data2.meals[i].strMealThumb}" alt="pizza">
                             <div class="overlay rounded-2 d-flex align-items-center px-3">
                                 <h1>${data2.meals[i].strMeal}</h1>
                             </div>
                        </div>
                    </div>
        `

    }

    searchMealsRow.innerHTML = cartona;

}
)

async function showSearchMealDetails(mealId) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    data = await res.json();

    const meal = data.meals[0];

    let cartona = `
              <div class="col-md-4 py-5">
                    <div class="meal-img text-white mx-4">
                        <img class="rounded-2 w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h1 class="fs-3">${meal.strMeal}</h1>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="meal-details text-white mx-4">
                        <h1 class="pb-3 fs-3">Instructions</h1>
                        <p class="pb-3">${meal.strInstructions}</p>

                        <h3 class="fs-3 pb-2 fw-bolder">Area : <span class="fw-medium">${meal.strArea}</span></h3>
                        <h3 class="fs-3 pb-2 fw-bolder">Category : <span class="fw-medium">${meal.strCategory}</span>
                        </h3>

                        <h3 class="fs-3 pb-2 fw-bolder mb-3">Recipes : <br><br>
                            ${[...Array(20).keys()].map(i => meal[`strIngredient${i + 1}`] ? `<span
                                class="alert alert-info fs-5 fw-medium me-2 mb-1 d-inline-block">${meal[`strIngredient${i + 1}`]}</span>` : '').join('')}
                        </h3>
                       <h3 class="fs-3 pb-2 fw-bolder">Tags : <br> <br>
                           ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success px-5 py-2">Source</a>` : ''}
                           ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger px-5 py-2">YouTube</a>` : ''}
                       </h3>

                    </div>
                </div>
        `;

    searchMealDetails.innerHTML = cartona;
    searchMealDetails.classList.remove("d-none");

    searchMealsRow.classList.add("d-none");
    inputsSearch.classList.add("d-none")

}

document.addEventListener("click", function (e) {
    let card = e.target.closest(".meal-card, .meals-in-each-cat-card, .meal-area-card");
    if (card) {
        mealId = card.dataset.id;
        showSearchMealDetails(mealId);
    }
});






//=======================================

// CATEGORIES PAGE HANDLING


let numberOfCat;
let categoryName;
let categoryRow = document.getElementById("categoryRow");
let mealsInEachCatRow = document.getElementById("mealsInEachCatRow")
let categoryMealDetails = document.getElementById("categoryMealDetails");

async function catApi() {

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php")

    data = await res.json();
    numberOfCat = data.categories.length;

    let cartona = ``;

    for (let i = 0; i < 20 && i < numberOfCat; i++) {

        cartona += `
             <div class="col-md-3 py-5 px-2">

                        <div class="meal-card category-card " data-category="${data.categories[i].strCategory}">
                            <img class="rounded-2" src="${data.categories[i].strCategoryThumb}" alt="pizza">
                            <div class="overlay rounded-2 d-flex flex-column align-items-center px-3 text-center">
                                <h1>${data.categories[i].strCategory}</h1>
                                <p>${data.categories[i].strCategoryDescription.slice(0, 105)}</p>
                            </div>
                        </div>

                </div>
             `

    }

    categoryRow.innerHTML = cartona;

}

async function showMealsByCategory(categoryName) {


    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`)

    data = await res.json();

    let numberOfMeals = data.meals.length;

    let cartona = ``;

    for (let i = 0; i < 20 && i < numberOfMeals; i++) {

        cartona +=
            `
            <div class="col-md-3 px-3 py-3">

                    <div class="meals-in-each-cat-card" data-id="${data.meals[i].idMeal}">
                        <img class="rounded-2" src="${data.meals[i].strMealThumb}" alt="pizza">
                        <div class="overlay rounded-2 d-flex align-items-center px-3">
                            <h1>${data.meals[i].strMeal}</h1>
                        </div>
                    </div>

            </div>
        `

    }

    mealsInEachCatRow.innerHTML = cartona;
    mealsInEachCatRow.classList.remove("d-none");

    categoryRow.classList.add("d-none");
}

catApi()

document.addEventListener("click", function (e) {
    let categoryCard = e.target.closest(".category-card");
    if (categoryCard) {
        categoryName = categoryCard.dataset.category;
        showMealsByCategory(categoryName);
    }
});

async function showCatMealDetails(mealId) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    data = await res.json();

    const meal = data.meals[0];

    let cartona = `
              <div class="col-md-4 py-5">
                    <div class="meal-img text-white mx-4">
                        <img class="rounded-2 w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h1 class="fs-3">${meal.strMeal}</h1>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="meal-details text-white mx-4">
                        <h1 class="pb-3 fs-3">Instructions</h1>
                        <p class="pb-3">${meal.strInstructions}</p>

                        <h3 class="fs-3 pb-2 fw-bolder">Area : <span class="fw-medium">${meal.strArea}</span></h3>
                        <h3 class="fs-3 pb-2 fw-bolder">Category : <span class="fw-medium">${meal.strCategory}</span>
                        </h3>

                        <h3 class="fs-3 pb-2 fw-bolder mb-3">Recipes : <br><br>
                            ${[...Array(20).keys()].map(i => meal[`strIngredient${i + 1}`] ? `<span
                                class="alert alert-info fs-5 fw-medium me-2 mb-1 d-inline-block">${meal[`strIngredient${i + 1}`]}</span>` : '').join('')}
                        </h3>
                       <h3 class="fs-3 pb-2 fw-bolder">Tags : <br> <br>
                           ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success px-5 py-2">Source</a>` : ''}
                           ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger px-5 py-2">YouTube</a>` : ''}
                       </h3>

                    </div>
                </div>
        `;

    categoryMealDetails.innerHTML = cartona;
    categoryMealDetails.classList.remove("d-none");

    mealsInEachCatRow.classList.add("d-none");
    categoryRow.classList.add("d-none");

}

document.addEventListener("click", function (e) {
    let mealCard = e.target.closest(".meals-in-each-cat-card");
    if (mealCard) {
        let mealId = mealCard.dataset.id;
        showCatMealDetails(mealId);
    }
});



// // ===========================

//AREAS



let numofAreas;
let areaName;
let areasRow = document.getElementById("areasRow");
let mealsInEachAreaRow = document.getElementById("mealsInEachAreaRow")
let areaMealDetails = document.getElementById("areaMealDetails");



async function areasApi() {

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")

    data = await res.json();
    numofAreas = data.meals.length;

    let cartona = ``;

    for (let i = 0; i < numofAreas; i++) {

        cartona += `
               <div class="col-md-3 py-4">
                    <div class="area-card text-white d-flex flex-column align-items-center" data-area="${data.meals[i].strArea}">
                        <i class="fa-solid fa-house-laptop fs-1"></i>
                        <h1>${data.meals[i].strArea}</h1>
                    </div>
                </div>
            `

    }

    areasRow.innerHTML = cartona;

}

async function mealsInEachArea(areaName) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`)

    data = await res.json();
    console.log(data);

    let cartona = ``;

    for (let i = 0; i < data.meals.length; i++) {

        cartona += `
               <div class="col-md-3 px-3 pb-3">
                    <div class="meal-area-card" data-id="${data.meals[i].idMeal}">
                        <img class="rounded-2" src="${data.meals[i].strMealThumb}" alt="pizza">
                        <div class="overlay rounded-2 d-flex flex-column justify-content-center px-3">
                            <h1>${data.meals[i].strMeal}</h1>
                        </div>
                    </div>
                </div>
             `

    }

    mealsInEachAreaRow.innerHTML = cartona;
    mealsInEachAreaRow.classList.remove("d-none");
    areasRow.classList.add("d-none");


}

areasApi()

document.addEventListener("click", function (e) {
    let areaCard = e.target.closest(".area-card");
    if (areaCard) {
        areaName = areaCard.dataset.area;
        console.log(areaName);
        mealsInEachArea(areaName);
    }
});


async function showAreaMealDetails(mealId) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    data = await res.json();

    const meal = data.meals[0];

    console.log(meal);


    DisplayAllDetails();

    function DisplayAllDetails() {

        let cartona = `
              <div class="col-md-4 py-5">
                    <div class="meal-img text-white mx-4">
                        <img class="rounded-2 w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h1 class="fs-3">${meal.strMeal}</h1>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="meal-details text-white mx-4">
                        <h1 class="pb-3 fs-3">Instructions</h1>
                        <p class="pb-3">${meal.strInstructions}</p>

                        <h3 class="fs-3 pb-2 fw-bolder">Area : <span class="fw-medium">${meal.strArea}</span></h3>
                        <h3 class="fs-3 pb-2 fw-bolder">Category : <span class="fw-medium">${meal.strCategory}</span>
                        </h3>

                        <h3 class="fs-3 pb-2 fw-bolder mb-3">Recipes : <br><br>
                            ${[...Array(20).keys()].map(i => meal[`strIngredient${i + 1}`] ? `<span
                                class="alert alert-info fs-5 fw-medium me-2 mb-1 d-inline-block">${meal[`strIngredient${i + 1}`]}</span>` : '').join('')}
                        </h3>
                       <h3 class="fs-3 pb-2 fw-bolder">Tags : <br> <br>
                           ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success px-5 py-2">Source</a>` : ''}
                           ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger px-5 py-2">YouTube</a>` : ''}
                       </h3>

                    </div>
                </div>
        `;

        areaMealDetails.innerHTML = cartona;
        areaMealDetails.classList.remove("d-none");

        mealsInEachAreaRow.classList.add("d-none");
        areasRow.classList.add("d-none");

    }


}


document.addEventListener("click", function (e) {
    let mealCard = e.target.closest(".meal-area-card");
    if (mealCard) {
        let mealId = mealCard.dataset.id;
        showAreaMealDetails(mealId);
    }
});


// //========================================

//INGREDIENTS


let numofIng;
let mainIng;
let numOfMeals;
let ingrRow = document.getElementById("ingrRow");
let mealInEachIngrRow = document.getElementById("mealInEachIngrRow")
let ingredientMealDetails = document.getElementById("ingredientMealDetails");



async function ingrApi() {

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")

    data = await res.json();
    numofIng = data.meals.length;

    let cartona = ``;

    for (let i = 0; i < 20 && i < numofIng; i++) {

        cartona += `
               <div class="col-md-3 py-3 px-3">
                    <div class="content-ingr text-white d-flex flex-column align-items-center text-center" data-category="${data.meals[i].strIngredient}">
                        <i class="fa-solid fa-drumstick-bite fs-1"></i>
                        <h1>${data.meals[i].strIngredient}</h1>
                        <p>${data.meals[i].strDescription?.slice(0, 50) || ""}</p>
                    </div>
                </div>
            `

    }

    ingrRow.innerHTML = cartona;

}

async function mealsInEachIngr(mainIng) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${mainIng}`)

    data = await res.json();

    numOfMeals = data.meals.length;

    let cartona = ``;

    for (let i = 0; i < 20 && i < numOfMeals; i++) {

        cartona += `
               <div class="col-md-3 py-3 px-3 pb-3">
                    <div class="meal-area-card" data-id="${data.meals[i].idMeal}">
                        <img class="rounded-2" src="${data.meals[i].strMealThumb}" alt="pizza">
                        <div class="overlay rounded-2 d-flex flex-column justify-content-center px-3">
                            <h1>${data.meals[i].strMeal}</h1>
                        </div>
                    </div>
                </div>
             `

    }

    mealInEachIngrRow.innerHTML = cartona;
    mealInEachIngrRow.classList.remove("d-none");
    ingrRow.classList.add("d-none");


}

ingrApi()

document.addEventListener("click", function (e) {
    let ingrCard = e.target.closest(".content-ingr");
    if (ingrCard) {
        mainIng = ingrCard.dataset.category;
        mealsInEachIngr(mainIng);
    }
});


async function showIngrMealDetails(mealId) {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    data = await res.json();

    const meal = data.meals[0];

    let cartona = `
              <div class="col-md-4 py-5">
                    <div class="meal-img text-white mx-4">
                        <img class="rounded-2 w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h1 class="fs-3">${meal.strMeal}</h1>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="meal-details text-white mx-4">
                        <h1 class="pb-3 fs-3">Instructions</h1>
                        <p class="pb-3">${meal.strInstructions}</p>

                        <h3 class="fs-3 pb-2 fw-bolder">Area : <span class="fw-medium">${meal.strArea}</span></h3>
                        <h3 class="fs-3 pb-2 fw-bolder">Category : <span class="fw-medium">${meal.strCategory}</span>
                        </h3>

                        <h3 class="fs-3 pb-2 fw-bolder mb-3">Recipes : <br><br>
                            ${[...Array(20).keys()].map(i => meal[`strIngredient${i + 1}`] ? `<span
                                class="alert alert-info fs-5 fw-medium me-2 mb-1 d-inline-block">${meal[`strIngredient${i + 1}`]}</span>` : '').join('')}
                        </h3>
                       <h3 class="fs-3 pb-2 fw-bolder">Tags : <br> <br>
                           ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success px-5 py-2">Source</a>` : ''}
                           ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger px-5 py-2">YouTube</a>` : ''}
                       </h3>

                    </div>
                </div>
        `;

    ingredientMealDetails.innerHTML = cartona;
    ingredientMealDetails.classList.remove("d-none");

    mealInEachIngrRow.classList.add("d-none");

    ingrRow.classList.add("d-none");
}

document.addEventListener("click", function (e) {
    let mealCard = e.target.closest(".meal-area-card");
    if (mealCard) {
        let mealId = mealCard.dataset.id;
        showIngrMealDetails(mealId);
    }
});




// //====================================================

let uName = document.getElementById("uName");
let email = document.getElementById("email");
let phoneNum = document.getElementById("phoneNum");
let age = document.getElementById("age");
let Password = document.getElementById("Password");
let rePass = document.getElementById("rePass");
let myForm = document.getElementById("myForm");

let nameInstruction = document.getElementById("nameInstruction");
let emailInstruction = document.getElementById("emailInstruction");
let phoneInstruction = document.getElementById("phoneInstruction");
let ageInstruction = document.getElementById("ageInstruction");
let passInstruction = document.getElementById("passInstruction");
let rePassInstruction = document.getElementById("rePassInstruction");

let regexName = /^[A-Za-z ]{2,}$/;
let regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let regexPhoneNum = /^\+?\d{10,15}$/;
let regexAge = /^(?:[1-9]|[1-9][0-9]|1[01][0-9]|120)$/;
let regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

function clearInputs() {
    uName.value = '';
    email.value = '';
    phoneNum.value = '';
    age.value = '';
    Password.value = '';
    rePass.value = '';
}

function checkEmail(value) {
    if (regexEmail.test(value)) {
        email.classList.add("is-valid");
        email.classList.remove("is-invalid");
        emailInstruction.classList.add("d-none");
    } else {
        email.classList.add("is-invalid");
        email.classList.remove("is-valid");
        emailInstruction.classList.remove("d-none");
    }
    formValidation();
}

function checkName(value) {
    if (regexName.test(value)) {
        uName.classList.add("is-valid");
        uName.classList.remove("is-invalid");
        nameInstruction.classList.add("d-none");
    } else {
        uName.classList.add("is-invalid");
        uName.classList.remove("is-valid");
        nameInstruction.classList.remove("d-none");
    }
    formValidation();
}

function checkPhone(value) {
    if (regexPhoneNum.test(value)) {
        phoneNum.classList.add("is-valid");
        phoneNum.classList.remove("is-invalid");
        phoneInstruction.classList.add("d-none");
    } else {
        phoneNum.classList.add("is-invalid");
        phoneNum.classList.remove("is-valid");
        phoneInstruction.classList.remove("d-none");
    }
    formValidation();
}

function checkAge(value) {
    if (regexAge.test(value)) {
        age.classList.add("is-valid");
        age.classList.remove("is-invalid");
        ageInstruction.classList.add("d-none");
    } else {
        age.classList.add("is-invalid");
        age.classList.remove("is-valid");
        ageInstruction.classList.remove("d-none");
    }
    formValidation();
}

function checkPassword(value) {
    if (regexPass.test(value)) {
        Password.classList.add("is-valid");
        Password.classList.remove("is-invalid");
        passInstruction.classList.add("d-none");
    } else {
        Password.classList.add("is-invalid");
        Password.classList.remove("is-valid");
        passInstruction.classList.remove("d-none");
    }
    checkRePass();
    formValidation();
}

function checkRePass() {
    if (!regexPass.test(Password.value) || Password.value === "") {
        rePass.classList.remove("is-valid");
        rePass.classList.add("is-invalid");
        rePassInstruction.classList.remove("d-none");
    } else if (rePass.value === Password.value) {
        rePass.classList.add("is-valid");
        rePass.classList.remove("is-invalid");
        rePassInstruction.classList.add("d-none");
    } else {
        rePass.classList.add("is-invalid");
        rePass.classList.remove("is-valid");
        rePassInstruction.classList.remove("d-none");
    }
    formValidation();
}

function formValidation() {
    let submitBtn = document.getElementById("submitBtn");
    if (
        uName.classList.contains("is-valid") &&
        email.classList.contains("is-valid") &&
        phoneNum.classList.contains("is-valid") &&
        age.classList.contains("is-valid") &&
        Password.classList.contains("is-valid") &&
        rePass.classList.contains("is-valid")
    ) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

myForm.addEventListener("submit", function (e) {
    e.preventDefault(); 

    alert("Form submitted!"); 

    clearInputs();
    document.getElementById("submitBtn").disabled = true;
});




