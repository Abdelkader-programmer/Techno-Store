
var request = new XMLHttpRequest();

request.open('get' , 'https://dummyjson.com/products/category/womens-watches');

request.send();

request.addEventListener('readystatechange' , function(){

    if(this.readyState == 4 && this.status == 200) {

        var requestData = JSON.parse(this.response);

        var allWomanWatches = requestData.products ;
        disPlayWomanWatches(allWomanWatches)
    }
})

function disPlayWomanWatches(WomanWatchArray){
    var container = '' ;

    for(var i = 0 ; i < WomanWatchArray.length ; i++){
        container += `
            <div class="w-full p-3 border-4 border-green-600 rounded-3xl text-center headPost">
                <div>
                    <img src="${WomanWatchArray[i].thumbnail}" alt="${WomanWatchArray[i].title}" class="w-[90%] m-auto rounded-3xl">
                </div>
                <div>
                    <h1 class="font text-2xl font-bold text-green-600  mt-5">${WomanWatchArray[i].title}</h1>
                </div>
                <div>
                    <p class="summaryFont text-green-600 mt-5 PartFont">${WomanWatchArray[i].description}</p>
                </div>
                <div>
                    <h1 class="font text-2xl font-bold text-green-600 PartFont mt-8">${WomanWatchArray[i].price}$</h1>
                </div>
                <div>
                    <button class="rounded-2xl p-3 text-2xl border-2 border-green-600 text-green-600 font mt-8 hover:bg-green-600 hover:text-black active:translate-y-2 duration-300">Add to Cart <i class="fa-solid fa-cart-arrow-down"></i></button>
                </div>
            </div>
        `
    }

    var watchContentWoman = document.querySelector('.watchContentWoman');
    watchContentWoman.innerHTML = container ;
}