var request = new XMLHttpRequest();
request.open("GET", "https://dummyjson.com/products/category/smartphones");

request.send();


request.addEventListener('readystatechange', function() {
    if (this.readyState == 4) {
        var responseData = JSON.parse(request.response);
        // smart Phon
        var allPhons = responseData.products; 
        
        disPlayPhones(allPhons); 
    }
});

function disPlayPhones(phonesArray) { 
    var container = "";  

    for (var i = 0; i < phonesArray.length; i++) {
        container += `
            <div class="w-full p-3 border-4 border-green-600 rounded-3xl text-center headPost">
                <div>
                    <img src="${phonesArray[i].thumbnail}" alt="${phonesArray[i].title}" class="w-[90%] m-auto rounded-3xl h-64 object-cover">
                </div>
                <div>
                    <h1 class="font text-2xl font-bold text-green-600 mt-5">${phonesArray[i].title}</h1>
                </div>
                <div>
                    <p class="summaryFont text-green-600 mt-5 PartFont">${phonesArray[i].description}</p>
                </div>
                <div>
                    <h1 class="font text-2xl font-bold text-green-600 PartFont mt-8">${phonesArray[i].price}$</h1>
                </div>
                <div>
                    <button class="rounded-2xl p-3 text-2xl border-2 border-green-600 text-green-600 font mt-8 hover:bg-green-600 hover:text-black active:translate-y-2 duration-300">Add to Cart <i class="fa-solid fa-cart-arrow-down"></i></button>
                </div>
            </div>
        `;
    }

    var contentElement = document.querySelector('.content'); 
        contentElement.innerHTML = container;
    
}

