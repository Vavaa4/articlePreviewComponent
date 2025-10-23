let shrBtn = document.getElementById('sharebtn');
let popupDiv = document.getElementById('popup');

shrBtn.addEventListener('click', function(){
    popupDiv.classList.toggle('active');
})