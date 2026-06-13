
const produtos=[
{nome:'Coca-Cola 2L',preco:12.99,img:'https://images.unsplash.com/photo-1622483767028-3f66f32aef97'},
{nome:'Coca-Cola Zero 2L',preco:13.99,img:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e'},
{nome:'Guaraná Antarctica',preco:9.99,img:'https://images.unsplash.com/photo-1581636625402-29b2a704ef13'},
{nome:'Fanta Laranja',preco:10.99,img:'https://images.unsplash.com/photo-1624517452488-04869289c4ca'},
{nome:'Café Premium',preco:25.90,img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'},
{nome:'Café Gourmet',preco:34.90,img:'https://images.unsplash.com/photo-1447933601403-0c6688de566e'},
{nome:'Cappuccino',preco:18.90,img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93'},
{nome:'Suco de Laranja',preco:8.99,img:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b'},
{nome:'Suco de Uva',preco:12.99,img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba'},
];

let cart=[];

function render(list){
const grid=document.getElementById('productGrid');
grid.innerHTML='';
list.forEach(p=>{
grid.innerHTML+=`
<div class="col-md-4 mb-4">
<div class="card h-100">
<img src="${p.img}" class="card-img-top product-img">
<div class="card-body">
<h5>${p.nome}</h5>
<p>R$ ${p.preco.toFixed(2)}</p>
<button class="btn btn-primary w-100" onclick="addCart('${p.nome}',${p.preco})">Adicionar</button>
</div></div></div>`;
});
}

function addCart(nome,preco){
cart.push({nome,preco});
document.getElementById('cartCount').textContent=cart.length;
updateCart();
}

function updateCart(){
const ul=document.getElementById('cartItems');
ul.innerHTML='';
let total=0;
cart.forEach(i=>{
total+=i.preco;
ul.innerHTML+=`<li class="list-group-item d-flex justify-content-between">${i.nome}<span>R$ ${i.preco.toFixed(2)}</span></li>`;
});
document.getElementById('total').textContent=total.toFixed(2);
}

document.getElementById('search').addEventListener('input',e=>{
const termo=e.target.value.toLowerCase();
render(produtos.filter(p=>p.nome.toLowerCase().includes(termo)));
});

render(produtos);
