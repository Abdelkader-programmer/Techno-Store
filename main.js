function showSlide(){

    let slider = document.getElementById('slider');

    if(slider.style.display == "block"){
        slider.style.display = "none";
    }else{
        slider.style.display = "block";
    }

    changeIcon()
}

function changeIcon(){
    
    let icon = document.getElementById('icon')

    if(icon.classList.contains('fa-x')){
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-x');
        icon.classList.add("change");
    }else{
        icon.classList.add('fa-x');
        icon.classList.remove('fa-bars');
        icon.classList.add("change");
    }
}

function showComputer(){
    let Computer = document.getElementById('Computer');
    let Laptop = document.getElementById('Laptop');
    let System = document.getElementById('System');
    let Accessories = document.getElementById('Accessories');

    Computer.style.display = 'flex'
    Laptop.style.display = 'none'
    System.style.display = 'none'
    Accessories.style.display = 'none'
}

function showLaptop(){
    let Computer = document.getElementById('Computer');
    let Laptop = document.getElementById('Laptop');
    let System = document.getElementById('System');
    let Accessories = document.getElementById('Accessories');

    Computer.style.display = 'none'
    Laptop.style.display = 'flex'
    System.style.display = 'none'
    Accessories.style.display = 'none'
}

function showSystem(){
    let Computer = document.getElementById('Computer');
    let Laptop = document.getElementById('Laptop');
    let System = document.getElementById('System');
    let Accessories = document.getElementById('Accessories');

    Computer.style.display = 'none'
    Laptop.style.display = 'none'
    System.style.display = 'flex'
    Accessories.style.display = 'none'
}

function showAccessories(){
    let Computer = document.getElementById('Computer');
    let Laptop = document.getElementById('Laptop');
    let System = document.getElementById('System');
    let Accessories = document.getElementById('Accessories');

    Computer.style.display = 'none'
    Laptop.style.display = 'none'
    System.style.display = 'none'
    Accessories.style.display = 'flex'
}

function hideItems(){
    let Computer = document.getElementById('Computer');
    let Laptop = document.getElementById('Laptop');
    let System = document.getElementById('System');
    let Accessories = document.getElementById('Accessories');

    Computer.style.display = 'none'
    Laptop.style.display = 'none'
    System.style.display = 'none'
    Accessories.style.display = 'none'
}

function send(){
    let inpText = document.getElementById('inpText').value;
    let areaText = document.getElementById('areaText').value;
    let errorPage = document.getElementById('errorPage');
    let truePage = document.getElementById('truePage');

    if (inpText == "" || areaText == ""){
        errorPage.classList.add('hidePage');
        setTimeout(() => {
            errorPage.classList.remove('hidePage');
        }, 2500);
    }else{
        truePage.classList.add('showSend');
        setTimeout(() => {
            truePage.classList.remove('showSend');
        }, 3000);
        changeIconButton()
    }
}

// <i class="fa-regular fa-paper-plane"></i>
function changeIconButton(){
    let Icon = document.getElementById('Icon');

    if(Icon.classList.contains('fa-paper-plane')){
        Icon.classList.add('fa-envelope');
        Icon.classList.remove('fa-paper-plane');
        Icon.classList.add("change");
    }else{
        Icon.classList.remove('fa-envelope');
        Icon.classList.add('fa-paper-plane');
        Icon.classList.add("change");
    }
}


