// সিম্পল ডেটা
const data = [
    {id:1, name:"পণ্য ১", division:"dhaka", district:"dhaka", upazila:"dhaka north"},
    {id:2, name:"পণ্য ২", division:"dhaka", district:"dhaka", upazila:"dhaka south"},
    {id:3, name:"পণ্য ৩", division:"chattogram", district:"chattogram", upazila:"kotwali"},
];

// কার্ট
let cart = [];

// HTML এলিমেন্ট
const divisionSelect = document.getElementById("division");
const districtSelect = document.getElementById("district");
const upazilaSelect = document.getElementById("upazila");
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");

// জেলা এবং উপজেলা লোড
divisionSelect.addEventListener("change", () => {
    const division = divisionSelect.value;
    const districts = [...new Set(data.filter(d=>d.division===division).map(d=>d.district))];
    
    districtSelect.innerHTML = '<option value="">জেলা নির্বাচন করুন</option>';
    districts.forEach(d => {
        districtSelect.innerHTML += `<option value="${d}">${d}</option>`;
    });

    upazilaSelect.innerHTML = '<option value="">উপজেলা নির্বাচন করুন</option>';
    renderProducts();
});

districtSelect.addEventListener("change", () => {
    const district = districtSelect.value;
    const upazilas = [...new Set(data.filter(d=>d.district===district).map(d=>d.upazila))];

    upazilaSelect.innerHTML = '<option value="">উপজেলা নির্বাচন করুন</option>';
    upazilas.forEach(u => {
        upazilaSelect.innerHTML += `<option value="${u}">${u}</option>`;
    });

    renderProducts();
});

upazilaSelect.addEventListener("change", renderProducts);

// প্রোডাক্ট দেখানো
function renderProducts() {
    const division = divisionSelect.value;
    const district = districtSelect.value;
    const upazila = upazilaSelect.value;

    let filtered = data;

    if(division) filtered = filtered.filter(p=>p.division===division);
    if(district) filtered = filtered.filter(p=>p.district===district);
    if(upazila) filtered = filtered.filter(p=>p.upazila===upazila);

    productList.innerHTML = '';
    filtered.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `<h3>${p.name}</h3>
                          <button onclick="addToCart(${p.id})">Add to Cart</button>`;
        productList.appendChild(card);
    });
}

// কার্টে যোগ করা
function addToCart(id) {
    const product = data.find(p=>p.id===id);
    cart.push(product);
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = '';
    cart.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.name;
        cartItems.appendChild(li);
    });
}

// প্রথমবার প্রোডাক্ট দেখানো
renderProducts();
