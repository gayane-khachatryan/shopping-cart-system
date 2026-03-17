import {addToCart, createOrder, orders, productsAdvanced,products} from "./action.js"

const $ = s => document.querySelector(s)

let cart = []


export function renderProducts(products) {
    $("#grid").innerHTML = products.map(prod => `
    <div class="card selected" data-pid="${prod.id}">
          <div class="card-image">
            <img src="${prod.thumbnail}" alt="${prod.title}" loading="lazy">
            <div class="badge-row">
            <span class="badge selected">Selected</span>
            <span class="badge">★${prod.rating}</span>
          </div>
          </div>

          <div class="card-body">
            <div class="title">${prod.title}</div>
            <div class="desc"></div>

            <div class="meta">
              <div class="price">$${prod.price}</div>
              <div class="category">${prod.category}</div>
            </div>
          </div>

          <div class="card-actions">
            <button class="btn ghost" data-act="view">View</button>
            <button class="btn primary" data-act="add">Selected</button>
          </div>
        </div>
    `).join("")
    updateProductStats(products)
}
export function renderCategories(data){

    const select = $("#cat")

    select.innerHTML = `
        <option value="">All</option>
        ${data.map(c => `
            <option value="${c.category}">${c.category}</option>
        `).join("")}
    `

}
$("#cat").addEventListener("change", () => {

    const cat = $("#cat").value

    if(!cat){
        products()
    } else {
        productsAdvanced(`?category=${cat}`)
    }

})
function updateProductStats(products){

    $("#totalText").textContent = products.length
    $("#showingText").textContent = products.length

}

document.addEventListener("click", async e => {

    const btn = e.target.closest("[data-act='add']")
    if(!btn) {
        return
    }

    const card = btn.closest(".card")
    const id = card.getAttribute("data-pid")

    const existing = cart.find(i => i.id == id)

    if(existing){

        existing.qty++

        const el = document.querySelector(`.cart-item[data-id="${id}"]`)
        const qtyEl = el.querySelector(".qty")
        const totalEl = el.querySelector(".total")
        const priceEl = el.querySelector(".price")

        const price = +priceEl.getAttribute("data-price")

        qtyEl.textContent = existing.qty
        totalEl.textContent = "$" + (price * existing.qty).toFixed(2)

        updateCartUI()

        return
    }

    const item = await addToCart(id)

    item.qty = 1

    cart.push(item)

    renderCartItem(item)

    updateCartUI()

})
$("#q").addEventListener("input", () => {

    const q = $("#q").value

    productsAdvanced(`?q=${q}`)

})
$("#cat").addEventListener("change", () => {

    const cat = $("#cat").value

    if(!cat){
        products()
        return
    }

    productsAdvanced(`?category=${cat}`)

})

$("#sortBy").addEventListener("change", () => {

    const sortBy = $("#sortBy").value
    const order = $("#order").value

    if(!sortBy){
        products()
        return
    }

    productsAdvanced(`?sortBy=${sortBy}&order=${order}`)

})

$("#order").addEventListener("change", () => {

    const sortBy = $("#sortBy").value
    const order = $("#order").value

    if(!sortBy){
        products()
        return
    }

    productsAdvanced(`?sortBy=${sortBy}&order=${order}`)

})
let page = 1
const limit = 8
$("#next").addEventListener("click", () => {

    page++

    productsAdvanced(`?page=${page}&limit=${limit}`)

})
$("#prev").addEventListener("click", () => {

    if(page > 1){
        page--

        productsAdvanced(`?page=${page}&limit=${limit}`)
    }

})
$("#reset").addEventListener("click", () => {

    $("#q").value = ""
    $("#cat").value = ""
    $("#sortBy").value = ""
    $("#order").value = "asc"

    page = 1

    products()

})
$("#reload").addEventListener("click", () => {
    products()
})
export function renderCartItem(item){

    const cartList = $("#cartList")

    cartList.innerHTML += `

        <div class="cart-item" data-id="${item.id}">

          <div class="cart-thumb">
            <img src="${item.thumbnail}" alt="${item.title}">
          </div>

          <div>
            <div class="cart-title">${item.title}</div>

            <div class="cart-topline">

              <span class="price" data-price="${item.price}">
                <b>$${item.price}</b> × <span class="qty">1</span>
              </span>

              <span class="total">$${item.price}</span>

            </div>

          </div>

        </div>

    `
}

function updateCartUI(){

    let total = 0
    let qty = 0

    cart.forEach(item => {total += item.price * item.qty
        qty += item.qty
    })

    $("#cartTotal").textContent = "$" + total.toFixed(2)
    $("#cartItemsChip").textContent = "Items: " + cart.length
    $("#cartQtyChip").textContent = "Qty: " + qty

}



$("#buyBtn").addEventListener("click", () => {

    let total = 0

    cart.forEach(item => {total += item.price * item.qty})

    $("#checkoutTotal").textContent = "$" + total.toFixed(2)

    $("#checkoutOverlay").classList.add("show")
    $("#checkoutModal").classList.add("show")

    document.body.style.overflow = "hidden"

})


$("#closeCheckout").addEventListener("click", () => {

    $("#checkoutOverlay").classList.remove("show")
    $("#checkoutModal").classList.remove("show")

    document.body.style.overflow = "auto"

})

$("#confirmCheckout").addEventListener("click", async () => {

    const name = $("#customerName").value
    const phone = $("#customerPhone").value
    const address = $("#customerAddress").value

    await createOrder(name, phone, address, cart)

    cart = []

    $("#cartList").innerHTML = `<div class="cart-empty">Cart is empty</div>`

    updateCartUI()

    loadOrders()

    $("#checkoutOverlay").classList.remove("show")
    $("#checkoutModal").classList.remove("show")

    document.body.style.overflow = "auto"

})




async function loadOrders(){

    const data = await orders()

    renderOrders(data)

}



export function renderOrders(data){

    $("#historyBody").innerHTML = data.map(order => `
        <tr>
          <td><b>#${order.id}</b></td>
          <td>${new Date(order.created_at).toLocaleString()}</td>
          <td>${order.name}</td>
          <td>${order.phone}</td>
          <td>${order.address}</td>
          <td>${order.product_qty} </td>
          <td>
            <div class="items-list">
              ${order.product_name || ""}
            </div>
          </td>
          <td><b>$${order.total || 0}</b></td>
        </tr>
    `).join("")
}



loadOrders()