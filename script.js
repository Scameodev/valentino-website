const formpage = document.querySelector('.form');
const closebtn = document.querySelector('.close-btn');
const openbtn = document.querySelector('.open-btn');
const registerlink = document.querySelector('.register-link');
const loginlink = document.querySelector('.login-link');

const loginform = document.querySelector('.login-form')
const registerform = document.querySelector('.register-form')
const registerbtn = document.querySelector('.Register-btn')

const alertbox = document.querySelector('.alert-box')

const regisery = document.querySelector('.registey')
const registee = document.querySelector('.registee')
const registep = document.querySelector('.registep')

const allPasswordInputs = document.querySelectorAll('.register-form input[type="password"], .login-form input[type="password"]');
const allShowPasswordIcons = document.querySelectorAll('.input #showpassword');


const loginEmail = document.getElementById('login-email')




openbtn.addEventListener('click',()=> formpage.classList.add('show'));
closebtn.addEventListener('click',()=> {
    formpage.classList.remove('show')
    loginform.style.display ="block"
    registerform.style.display ='none'

});

registerlink.addEventListener('click',()=> formpage.classList.add('slide'));
loginlink.addEventListener('click',()=> formpage.classList.remove('slide'));


registerform.addEventListener('submit',(e)=>{
    e.preventDefault();

        e.preventDefault();

        localStorage.setItem('name', regisery.value)
        
    setTimeout(()=> alertbox.classList.add('show'),50)
    
    setTimeout(()=>{
        alertbox.classList.remove('show')
        // setTimeout(()=> alertbox.remove('show'),1000)
    },5000);
    registerform.style.display ='none'
    loginform.style.display = "block" 
    regisery.value = ""
    registee.value = ""
    registep.value = ""
    
})
registerlink.addEventListener('click',()=>{
    registerform.style.display = 'block'
    loginform.style.display ='none'
})
loginlink.addEventListener('click',()=>{
  registerform.style.display ='none'
    loginform.style.display = "block"   
})
allShowPasswordIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        // Find the closest parent .input and then the password input within it
        const passwordInput = icon.closest('.input').querySelector('input[type="password"], input[type="text"]');
        
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            icon.classList.remove('bxs-eye-slash');
            icon.classList.add('bxs-eye');
        } else {
            passwordInput.type = "password";
            icon.classList.remove('bxs-eye');
            icon.classList.add('bxs-eye-slash');
        }
    });
});





    
    
