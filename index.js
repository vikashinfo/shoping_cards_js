const produtsid = document.getElementById("produstsId");

async function produsts_item() {
  try {
    const respose = await fetch("https://dummyjson.com/products");
    if (!respose.ok) {
      throw new Error("not fatch products");
    }

    const data = await respose.json();
    console.log(data);

    data.products.map((item) => {
      const cards = document.createElement("div");
      cards.className = "card";
      cards.innerHTML += `
      <img src="${item.thumbnail}"/>

      <p class="titile">Title: ${item.title}</p>
      <h4 class="brand"> Brand:${item.brand}</h4>
      <p class="price"> Price:   ${item.price}</p>
      <p>Reating:   ${item.rating}</p>

      
     
      
      `;
      cards.onclick = () => {
        window.location.href = `shops.html?id=${item.id}`;
      };

      produtsid.appendChild(cards);
    });
  } catch (error) {
    console.log(error);
  }
}
produsts_item();
