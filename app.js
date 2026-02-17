let arr = [{
    dp: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqO0TCj6xn1RZYQuTKe7CRIBNmDpulfqASkw&s",
    story: "images/image1.png"
},
{
    dp: "https://beam-images.warnermediacdn.com/2025-07/daenarys-1920.jpg?host=wbd-dotcom-drupal-prd-us-east-1.s3.amazonaws.com&w=320",
    story: "images/image2.png"
},
{
    dp: "https://pyxis.nymag.com/v1/imgs/dfc/159/79eb9a7477f9786ec3aeaaa216ce831df8-13-Jaime-Lannister-b.rvertical.w600.jpg",
    story: "images/image3.png"
},



{
    dp: "https://mxp-media.ilnmedia.com/media/content/2019/Apr/women-from-game-of-thrones-every-man-wants-to-date-in-real-life-1200x900-1555045431.jpg",
    story: "images/image4.png"
},
{
    dp: "https://hips.hearstapps.com/hmg-prod/images/theory-1552510536.jpg?crop=0.501xw:1.00xh;0.0173xw,0&resize=640:*",
    story: "images/image5.png"
},
{
    dp: "https://i.redd.it/p4hayiihgg331.jpg",
    story: "images/image6.png"
},
];
var storiyan=document.querySelector(".storiyan");
var clutter = "";
arr.forEach(function (elem, idx) {
    clutter += `<div class="story"> <img  id ="${idx}"  src="${elem.dp}" alt=""></div>`
})
document.querySelector(".storiyan").innerHTML = clutter;

storiyan.addEventListener("click",function(dets){
    document.querySelector(".fullscreen").style.display="block"
    document.querySelector(".fullscreen").style.backgroundImage=`url(${(arr[dets.target.id].story)})`
    setTimeout(function(){
      document.querySelector(".fullscreen").style.display="none"  
    },3000
  )
})
var con = document.querySelector(".poster");
var love = document.querySelector("i");
con.addEventListener("dblclick", function () {
    love.style.transform = "translate(-50%,-50%)scale(1)";
    love.style.opacity = 0.8;
    setTimeout(function(){
love.style.opacity=0;
    },1000)
     setTimeout(function(){
love.style.transform = "translate(-50%,-50%)scale(0)";
    },1000)


});