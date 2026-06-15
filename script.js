let images=document.querySelectorAll(".gallery img");

images.forEach(function(img){
    img.addEventListener("click",function(){
        alert("Image Clicked");
    });
});