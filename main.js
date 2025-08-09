var preloader = document.getElementsByClassName("preloader")[0]
var header = document.getElementsByClassName("header")[0]
var offers = document.getElementsByClassName("offers__item");
var services = document.getElementsByClassName("services-item")

var hero__heading = document.getElementsByClassName("hero__heading")[0]
var hero__text = document.getElementsByClassName("hero__text")[0]
var hero__link = document.getElementsByClassName("hero__link")[0]
var hero__img = document.getElementsByClassName("hero__img")[0]


window.onload = function(){
    setTimeout(function(){
        preloader.style.transition = "opacity 300ms"
        preloader.style.opacity = 0 
        hero__heading.style.animation = "fadeRightLeft 1s  forwards"     
        hero__text.style.animation = "fadeRightLeft 1s .1s forwards"     
        hero__link.style.animation = "fadeRightLeft 1s .2s forwards"     
        hero__img.style.animation = "fadeLeftRight 1s .05s forwards"     
        setTimeout(function(){
            preloader.style.display= "none"
        },400)
    },1000)
}
window.onscroll = function(){
    if(scrollY >= 450){
        header.classList.add("fixed-bar")
        offers[0].style.animation = "fadeInUp 1.5s forwards"
        offers[1].style.animation = "fadeInUp 1.5s .4s forwards"
        offers[2].style.animation = "fadeInUp 1.5s .8s forwards"  

    }
    else{
        header.classList.remove("fixed-bar")
    }

    if(scrollY >= 2215){
        services[0].style.animation = "fadeInUp 1.5s forwards"
        services[1].style.animation = "fadeInUp 1.5s .4s forwards"
        services[2].style.animation = "fadeInUp 1.5s .8s forwards"
        services[3].style.animation = "fadeInUp 1.5s 1.2s forwards"
    }
}