const hamburger = document.getElementById('hamburger');
const menuContainer = document.getElementById('nav-links');
hamburger.addEventListener('click', ()=>{
    if(menuContainer.style.display === '' || menuContainer.style.display === 'none'){
        menuContainer.style.display = 'flex';
        hamburger.classList.remove('fa-bars');
        hamburger.classList.add('fa-times');
    }else{
        menuContainer.style.display = 'none';
        hamburger.classList.remove('fa-times');
        hamburger.classList.add('fa-bars')
    };
});

let index = 0;
let elements = document.getElementById('typing');
const textArrays = ["I'm a Website Developer.", "I'm a Backend Developer.", "I'm a Python Developer.", "I build Scalable Websites."]

function typeWriter(text, i, callbacks){
    if(i < text.length){
        elements.innerHTML = text.substring(0, i+1);
        setTimeout(() => typeWriter(text, i+1, callbacks), 100);
    }else{
        setTimeout(callbacks, 1500);
    }
}
function showAnimations(){
    typeWriter(textArrays[index], 0, function(){
        index = (index + 1) % textArrays.length;
        showAnimations(index);
    });
};
showAnimations();

const slides = document.querySelectorAll('.hidden');
function scrollVisibility(){
    const triggerButs = window.innerHeight * 0.85;
    slides.forEach(e =>{
    const boxTop = e.getBoundingClientRect().top;
    if(boxTop < triggerButs){
        e.classList.add('active');
    }else{
        e.classList.remove('active');
    }
})
};
window.addEventListener('scroll', scrollVisibility);
window.addEventListener('load', scrollVisibility);


const moveUp = document.querySelectorAll('.move-up');
function moveUpScroll(){
    const targetbtn = window.innerHeight * 0.85;
    moveUp.forEach(e =>{
        const boxTop = e.getBoundingClientRect().top;
        if(boxTop < targetbtn){
            e.classList.add('active');
        }else{
            e.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', moveUpScroll);
window.addEventListener('load', moveUpScroll);

const links = document.querySelectorAll('nav a');
links.forEach(link =>{
    link.addEventListener('click', function(e){
        e.preventDefault();
        const targets = document.querySelector(this.getAttribute('href'));
        targets.scrollIntoView({behavior : 'smooth'});
    })
});
const tabButtons = document.querySelectorAll('.skill-btn');
const tabContents = document.querySelectorAll('.skill-contents');
tabButtons.forEach(button =>{
    button.addEventListener('click', ()=>{
        tabButtons.forEach(button => button.classList.remove('active'));
        tabContents.forEach(contents => contents.classList.remove('active'));

        button.classList.add('active');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(`tab-${tabId}`).classList.add('active');
    })
})