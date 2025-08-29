const upcome = document.querySelector('.upcome');
const past = document.querySelector('.Past');
const upcomebox = document.querySelector('.upcomebox');
const pastbox = document.querySelector('.pastbox')

const hamburger = document.querySelector('.hamburger');
const bar = document.querySelector('.bar');

const queue = document.querySelector('.queue');

const fees = document.querySelector('.fees');
const avatarCircle = document.querySelector('.avatar-circle');
const tuition = document.querySelector('.sub-nav');
const account = document.querySelector('.sub-acc');

const teacherbtn = document.querySelector('.teacher')
const teacherInput = document.querySelector('.code')
const removebtn = document.querySelector('.remove-btn')

const logout = document.querySelector('.remove')


fees.addEventListener('click',(e)=> {
    e.stopPropagation();
    tuition.classList.toggle('show')
    account.classList.remove('show')
});
document.addEventListener('click',()=>{
    tuition.classList.remove('show')
})
avatarCircle.addEventListener('click',(e)=>{
    e.stopPropagation();
    account.classList.toggle('show')
    tuition.classList.remove('show')
});
document.addEventListener('click',()=>{
    account.classList.remove('show')
})



past.addEventListener('click',()=>{
    past.style.backgroundColor = "#2468fa"
    past.style.color = '#fff'
    upcome.style.backgroundColor = "transparent"
    upcome.style.color = '#fff'
    pastbox.classList.add('appear')
    pastbox.style.display = 'flex'
    pastbox.style.gap = '20px'
    upcomebox.classList.add('disappear')
});
upcome.addEventListener('click', ()=>{
    upcome.style.backgroundColor = "#2468fa"
    upcome.style.color = '#fff'
    past.style.backgroundColor = "transparent"
    past.style.color = '#fff'
    pastbox.classList.remove('appear')
    pastbox.style.display = 'none'
    upcomebox.classList.remove('disappear')
})


hamburger.addEventListener('click',()=> {
    queue.classList.toggle('slide')
    bar.classList.toggle('cross')
});

 

const alpa = document.querySelector('.Name')
const value = localStorage.getItem('name')
document.querySelector('.Name').textContent = `${value}`
avatarCircle.textContent = value.charAt(0).toLowerCase()
 
teacherbtn.addEventListener('click',()=>{
    teacherInput.classList.add('active')
})
removebtn.addEventListener('click',()=>{
    teacherInput.classList.remove('active')
})
teacherbtn.addEventListener('submit',(e)=>{
    if(teacherInput.value === "teacher"){
        e.preventDefault();
        alert('wrong input')
         window.location.href = "Fees.html"
    }else{
        window.location.href = "Fees.html"
    }
})

logout.addEventListener('click',()=>{
    localStorage.clear()
})