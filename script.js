let articleElement = document.getElementById('article');
let btnElement = document.getElementById('button');

btnElement.addEventListener('click', function(){
    articleElement.classList.toggle('active');
})