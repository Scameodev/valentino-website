const hamburger = document.querySelector('.hamburger');
const bar = document.querySelector('.bar');
const queue = document.querySelector('.queue');

const fees = document.querySelector('.fees');
const avatarCircle = document.querySelector('.avatar-circle');
const tuition = document.querySelector('.sub-nav');
const account = document.querySelector('.sub-acc');

const container = document.querySelector('.container')
const disappear = container.classList.toggle('disappear')

const continous = document.querySelector('.continous')
const prospective = document.querySelector('.prospective')
const on = document.querySelector('.on')
const off = document.querySelector('.off')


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
hamburger.addEventListener('click',()=> {
    queue.classList.toggle('slide')
    bar.classList.toggle('cross')
    container.classList.toggle('disappear')
});

off.addEventListener('click',()=>{
   continous.classList.add('invisible')
   prospective.classList.add('visible')
   off.style.backgroundColor = '#2468fa'
   off.style.color = ' #f0f4f8'
   on.style.backgroundColor = '#f0f4f8'
   on.style.color = '#222'
})
on.addEventListener('click',()=>{
   prospective.classList.remove('visible')
   continous.classList.remove('invisible')
   on.style.backgroundColor = '#2468fa'
   on.style.color = ' #f0f4f8'
   off.style.backgroundColor = '#f0f4f8'
   off.style.color = '#222'
  
})
