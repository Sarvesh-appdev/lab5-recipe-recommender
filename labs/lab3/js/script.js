// Lab 3 - Inventory Management System
// Uses an array of objects to store inventory items.
// Supports: list, search, add, remove, and calculate total value
    let inventory = [
        { name:"Acoustic Guitar", type:"instrument", price:300.00,quantity:2,description:"Great for beginners."},
        { name:"Grand Piano", type:"instrument", price:4500.00,quantity:1,description:"Professionally played grand piano with excellent sound quality."},
        { name:"Capo", type:"accessory", price:15.99,quantity:18,description:"Guitar capo that can be adjusted for fast key changes."},
        { name:"Electric Guitar", type:"instrument", price:599.99,quantity:4,description:"A perfect guitar for rock and blues."},
        { name:"Violin", type:"instrument", price:250.00,quantity:2,description:"Professional and student-friendly violin"},
        { name:"Cello", type:"instrument", price:300.00,quantity:2,description:"Cello with a rich sound."},
        { name:"Keyboard Stand", type:"equipment", price:49.99,quantity:6,description:"Most keyboards can be used with this adjustable stand."},
        { name:"Guitar Strings Pack", type:"accessory", price:14.50,quantity:20,description:"Replacement pair for Acoustic guitar strings."},
    ];

    const inventoryList = document.getElementById("inventoryList");
    const message = document.getElementById("message");
    const totalValue = document.getElementById("totalValue");

    const searchQuery = document.getElementById("searchQuery");
    const removeName = document.getElementById("removeName");

    const name = document.getElementById("name");
    const type = document.getElementById("type");
    const price = document.getElementById("price");
    const quantity = document.getElementById("quantity");
    const description = document.getElementById("description");

    const removeButton = document.querySelector("#removeBtn");
    const showButton = document.querySelector("#showBtn");
    const searchButton = document.querySelector("#searchBtn");
    const addButton = document.querySelector("#addBtn");
    const totalButton = document.querySelector("#totalBtn");

    if(searchButton){
        searchButton.addEventListener("click", () => {
            searchItems(searchQuery.value);
        });
    }
    if(showButton){
        showButton.addEventListener("click", () => {
            listItems();
        });
    }
    if(removeButton){
        removeButton.addEventListener("click", () => {
            removeItem(removeName.value);
        });
    }
    if(addButton){
    addButton.addEventListener("click", () => {
        addItem({
            name: name.value.trim(),
            type: type.value.trim(),
            price: Number(price.value),
            quantity: Number(quantity.value),
            description: description.value.trim()
        });
    });
    }
    if(totalButton){
    totalButton.addEventListener("click", () => {
        calculateTotalValue();
    });
    }

    function getItem(name){
        name = name.toLowerCase();

        for(let i = 0;i<inventory.length;i++){
            if(inventory[i].name.toLowerCase() === name){
                return inventory[i];
            }
        }
        return null;
    }

    function listItems(){
        inventoryList.innerHTML = "";

        for(let i=0;i < inventory.length;i++){
            inventoryList.innerHTML +=
            "<div class='item'>" + 
            "<h2>"+inventory[i].name+"</h2>"+
            "<p>Type: "+inventory[i].type+"</p>"+
            "<p>Price: $"+inventory[i].price.toFixed(2)+"</p>"+
            "<p>Quantity: "+inventory[i].quantity+"</p>"+
            "<p>Description: "+inventory[i].description+"</p>"+
            "</div>";
        }   
    }
    // Total = sum of (price * quantity) for all items
    function calculateTotalValue(){
        let total = 0;

        for(let i= 0; i < inventory.length;i++){
            total += (inventory[i].price * inventory[i].quantity);
        }
        totalValue.textContent = total.toFixed(2);
    }
    function removeItem(name){
        for(let i=0;i<inventory.length;i++){
            if(inventory[i].name.toLowerCase() === name.toLowerCase()){
                inventory.splice(i, 1);
                break;
            }
        }
        removeName.value = "";
        listItems();
    }
    function addItem(item){
        const value = getItem(item.name);
        if(value){
            value.quantity +=item.quantity;
        }else{
            inventory.push(item);
        }
        listItems();
    }
    function searchItems(query){
        if(!query){
            return listItems();
        }
        const a = query.toLowerCase();
        inventoryList.innerHTML = "";

        inventory.forEach( i => {
            if(i.name.toLowerCase().includes(a) || i.type.toLowerCase().includes(a)){
                inventoryList.innerHTML +=
                "<div class='item'>" +
                "<h2>"+i.name+"</h2>"+
                "<p>Type: "+i.type+"</p>"+
                "<p>Price: "+i.price.toFixed(2)+"</p>"+
                "<p>Quantity: "+i.quantity+"</p>"+
                "<p>Description: "+i.description+"</p>"+
                "</div>";
            }
        });
    }

    listItems();
    calculateTotalValue();