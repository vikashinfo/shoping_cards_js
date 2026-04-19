const prams = new URLSearchParams(window.location.search);
const id = prams.get("id");
console.log("id:", id);

async function next_Prods() {
  try {
    const resspose = await fetch(`https://dummyjson.com/products/${id}`);
    if (!resspose.ok) {
      alert("not filled to products");
    }
    const data = await resspose.json();
    console.log("data:", data);

    const id_dat = document.getElementById("shwo_products");
    id_dat.innerHTML = `

    <div>
    <img src="${data.thumbnail}"/>


    <img class=" card_image" src="${data.images}"/>
    <img class=" card_image" src="${data.images}"/>
    <img class=" card_image" src="${data.images}"/>



    <h2 class="title"> Title:    ${data.title}</h2>

    <p> AvaiStatus: ${data.availabilityStatus}</p>
    <p class=catetgoty>Category:  ${data.category}</p>
    <p> Description: ${data.description}</p>
    <p>
warrantyInformation
: ${data.warrantyInformation}</p>
<p>weight
:${data.weight}</p>
    <p> Stock: ${data.stock}</p>
    <p class="descount"> DiscountPrize: ${data.discountPercentage}</p>
    <h3 class="prize"> Prize:   ${data.price}</h3>
    <p> 
rating
: ${data.rating}</p>
    <p>  
returnPolicy: 
 ${data.returnPolicy}</p>
<img class=" card_image" src="${data.meta.qrCode}"/>

<h4> stock: ${data.stock}</h4>
<p>
barcode: ${data.meta.barcode}</p>


updatedAt: ${data.meta.updatedAt}</p>
<p> 
minimumOrderQuantity: ${data.minimumOrderQuantity}</p>


<p>
shippingInformation
: ${data.shippingInformation}</p>

 <button onclick="history.back()">Back</button>

    </div>

    

    
    
    `;
  } catch (errro) {
    console.log(errro);
  }
}
next_Prods();
