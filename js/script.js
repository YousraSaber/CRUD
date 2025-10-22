//CRUD
//DOM = document object model
var productNameInput = document.getElementById("ProductName")
var productPriceInput = document.getElementById("ProductPrice")
var productCategoryInput = document.getElementById("ProductCategory")
var productDescInput = document.getElementById("ProductDesc")
var productImageInput = document.getElementById("ProductImage")
var productSearchInput = document.getElementById("ProductSearch")


var addBtn = document.getElementById("addBtn")
var updateBtn = document.getElementById("updateBtn")


var temp;
var products = []; //global scope

var regex = {
    ProductName: {
        value: /^[A-Za-z]{2,}$/,
        isValid: false
    },
    ProductPrice: {
        value: /^[1-9][0-9]|100$/,
        isValid: false
    },
    ProductCategory: {
        value: /^(mobile|tv|screen|laptop)$/i,
        isValid: false
    },
    ProductDesc: {
        value: /^[A-Za-z\s.,!?-]{10,200}$/,
        isValid: false
    },
    ProductImage: {
        value: null,
        isValid: false
    }
}

//localStorage , sessionStorage 

//localStorage => save data in browser , if you exit , data still in browser
//sesstionStorage => of you close the tap , data doesn't exist anymore

if (localStorage.getItem("products") !== null) {
    products = JSON.parse(localStorage.getItem("products"))
    displayProducts(products)
}

//CRUD -> create , read , update , delete
//Create
function addProduct() {

    var product = {
        id: products.length,
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        description: productDescInput.value,
        image: productImageInput.files[0]?.name,
    }

    products.push(product)
    localStorage.setItem("products", JSON.stringify(products))
    displayProducts(products)
    clearForm()
}

//Read (display)
function displayProducts(list) {
    var cartona = '';
    var index = 0;
    for (var i = 0; i < list.length; i++) {
        //delete
        if (list[i] == null) {
            continue;
        }
        //index count without null value
        index += 1;
        //when i clear the search input, i don't need the color of term
        if (productSearchInput.value == '') {
            list[i].newName = ""
        }
        cartona += ` 
    <tr>
                    <th scope="row">${index}</th>
                    <td><img src="images/${(list[i].image) ? list[i].image : "default.png"}" style="width:50px;" alt=""></td>
                    <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                    <td>${list[i].price}</td>
                    <td>${list[i].category}</td>
                    <td>${list[i].description}</td>
                    <td>
                        <button class="btn btn-danger" onClick ="deleteProduct(${list[i].id})">
                            <i class="fa-solid fa-trash"></i>
                            Delete</button>
                        <button class="btn btn-success"  onClick ="fillUpdateInputs(${list[i].id})">
                            <i class="fa-solid fa-pen-to-square"></i>
                            Update</button>

                    </td>

                </tr>`
    }
    document.getElementById("myRow").innerHTML = cartona;
}

//Delete 
function deleteProduct(id) {

    products[id] = null
    displayProducts(products)
    localStorage.setItem("products", JSON.stringify(products))
}

//Update
function fillUpdateInputs(id) {
    console.log(id)
    temp = id;
    productNameInput.value = products[id]?.name;
    productPriceInput.value = products[id]?.price;
    productCategoryInput.value = products[id]?.category;
    productDescInput.value = products[id]?.description;

    addBtn.classList.add("d-none")
    updateBtn.classList.replace("d-none", "d-block")
}

function updateProduct() {
    products[temp].name = productNameInput.value
    products[temp].price = productPriceInput.value
    products[temp].category = productCategoryInput.value
    products[temp].description = productDescInput.value
    products[temp].image = productImageInput.files[0]?.name


    displayProducts(products)
    localStorage.setItem("products", JSON.stringify(products))

    addBtn.classList.replace("d-none", "d-block")
    updateBtn.classList.replace("d-block", "d-none")

    clearForm()
}

//clear form
function clearForm() {
    productNameInput.value = ''
    productPriceInput.value = ''
    productCategoryInput.value = ''
    productDescInput.value = ''
    productImageInput.value = ''

    productNameInput.classList.remove("is-valid")
    productNameInput.classList.remove("is-invalid")

    productPriceInput.classList.remove("is-valid")
    productPriceInput.classList.remove("is-invalid")

    productCategoryInput.classList.remove("is-valid")
    productCategoryInput.classList.remove("is-invalid")

    productDescInput.classList.remove("is-valid")
    productDescInput.classList.remove("is-invalid")

    productImageInput.classList.remove("is-valid")
    productImageInput.classList.remove("is-invalid")

    addBtn.disabled = true;
}

//Validation
function validateProductInputs(element) {

    //image validation
    if (element.id === "ProductImage") {
        if (element.files[0] && element.files[0].type.startsWith("image/")) {
            element.classList.add("is-valid");
            element.classList.remove("is-invalid");
            regex[element.id].isValid = true;
            element.nextElementSibling.classList.replace("d-block", "d-none");
        } else {
            element.classList.add("is-invalid");
            element.classList.remove("is-valid");
            regex[element.id].isValid = false;
            element.nextElementSibling.classList.replace("d-none", "d-block");
        }
    }
    //other input validation
    else {
        if (regex[element.id].value.test(element.value)) {
            element.classList.add("is-valid")
            element.classList.remove("is-invalid")
            regex[element.id].isValid = true
            element.nextElementSibling.classList.replace("d-block", "d-none")
        } else {
            element.classList.add("is-invalid")
            element.classList.remove("is-valid")
            regex[element.id].isValid = false
            element.nextElementSibling.classList.replace("d-none", "d-block")
        }

        if (element.value == "") {
            element.classList.remove("is-valid")
            element.classList.remove("is-invalid")
        }
    }

    toggleBtn()
}

function toggleBtn() {
    if (regex.ProductName.isValid && regex.ProductPrice.isValid && regex.ProductCategory.isValid && regex.ProductDesc.isValid && regex.ProductImage.isValid) {
        addBtn.disabled = false;
    }
    else {
        addBtn.disabled = true;

    }
}

//ternary operator

// var x = 2;
// var message = (x > 4)? "hello" : "bye" ;

//search
function searchProducts(term) {

    if (term == "") {
        displayProducts(products)
        return
    }
    var searchNewList = []
    for (var i = 0; i < products.length; i++) {
        if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {
            products[i].newName = products[i].name.replace(term, `<span class="text-danger">${term}</span>`)
            searchNewList.push(products[i])
        }
    }
    displayProducts(searchNewList)
}
