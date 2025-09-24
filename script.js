window.addEventListener( 'Keydown',(event) => {
if (event.code === "Enter" ) {
AddProduct()
}
});


let allProducts = JSON.parse(localStorage.getItem('FlexyAdmin')) || [];
// let ProductArray = localStorage.getItem('result') ? JSON.parse(localStorage['result']) : [] ;
RunLoop()
let editIndex;



function AddProduct() {
    if (PName.value === '' || Qty.value === '' || Price.value === '') {
        alert('fill in  all inputs')
    }
    else {
        let ProductName = document.getElementById('PName').value.trim()
        let Quantity = document.getElementById('Qty').value.trim()
        let Price = document.getElementById('Price').value.trim()
        const productObj = {
            ProductName, Quantity, Price,
        }
        allProducts.push(productObj);
        localStorage.setItem('FlexyAdmin', JSON.stringify(allProducts));
        console.log(allProducts);
        document.getElementById('PName').value = ''
        document.getElementById('Qty').value = ''
        document.getElementById('Price').value = ''
        RunLoop()
    }
}
function editProduct(index) {
    console.log(index);
    editIndex = index ;
    document.getElementById('EditPName').value = allProducts[index].ProductName;
    document.getElementById('EditQty').value = allProducts[index].Quantity;
    document.getElementById('EditPrice').value = allProducts[index].Price;
}
function ActualEdit(){
    let EPName = document.getElementById('EditPName').value.trim();
    let EQty = document.getElementById('EditQty').value.trim();
    let EPrice = document.getElementById('EditPrice').value.trim();
    const EditedObj = {
        ProductName: EPName,
        Quantity: EQty,
        Price: EPrice,
    };
    allProducts.splice(editIndex ,1,EditedObj);
    localStorage.setItem('FlexyAdmin', JSON.stringify(allProducts));
    RunLoop();
}
function deleteProduct(index){
    const sure = confirm('Are you sure you want to delete this product?') 
    if(sure) {
            allProducts.splice(index,1)
            localStorage.setItem('FlexyAdmin', JSON.stringify(allProducts));
    RunLoop();
    }
    else{
        RunLoop()
    }
}
function RunLoop() {
            document.getElementById('ShowProduct').innerHTML = ''
            for (let index = 0; index < allProducts.length; index++) {
            document.getElementById('ShowProduct').innerHTML += `
                <div class = " text-center m-2 row " style="width: 18rem;">
                <div class="card_body  text-white rounded ">
                    <div class="card_title fw-bold fs-4">${allProducts[index].ProductName}
                    </div>
                    <div class="card_text fw-semibold fs-5">
                    ${allProducts[index].Quantity}
                    </div>
                    <div class = "card_text fs-6 ">
                    ${allProducts[index].Price}</div>
                    
                        <button type="button" class="btn btn-light m-2 col-4 " data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="editProduct(${index})">Edit</button>
                        <div><button class = "btn btn-danger my-2 col-4" onclick="deleteProduct(${index})">Delete</button></div>
                </div>
            </div>`
    }
}
