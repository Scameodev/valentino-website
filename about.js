const missionbtn = document.querySelector('.miss')
const valuebtn = document.querySelector('.Val')
const ourTeambtn = document.querySelector('.team')
const anthembtn = document.querySelector('.ant')

const mission = document.querySelector('.mission')
const value = document.querySelector('.value')
const ourTeam = document.querySelector('.Ourteam')
const songs = document.querySelector('.songs')
const teacherProfile = document.querySelector('.profileT')
const teachers = document.querySelector('.teachers')



const firstbox = document.querySelector('.box1')
const secondtbox = document.querySelector('.box2')
const thirdbox = document.querySelector('.box3')
const fourthbox = document.querySelector('.box4')


valuebtn.addEventListener('click',()=>{
    valuebtn.classList.add('active')
    value.classList.add('show')
    ourTeambtn.classList.remove('active')
    missionbtn.classList.add('disable')
    mission.classList.add('disable')
    ourTeam.classList.remove('show')
    songs.classList.remove('show')
    anthembtn.classList.remove('active')
    teacherProfile.classList.remove('active')
    teachers.classList.remove('show')

    
})
ourTeambtn.addEventListener('click',()=>{
    ourTeambtn.classList.add('active');
    ourTeam.classList.add('show')
    valuebtn.classList.remove('active')
    missionbtn.classList.add('disable')
    ourTeam.classList.remove('disable')
    value.classList.remove('show')
    mission.classList.add('disable')
    songs.classList.remove('show')
    anthembtn.classList.remove('active')
    teacherProfile.classList.remove('active')
    teachers.classList.remove('show')
    
})

missionbtn.addEventListener('click',()=>{
    missionbtn.classList.remove('disable')
    valuebtn.classList.remove('active')
    ourTeambtn.classList.remove('active')
    mission.classList.remove('disable')
    ourTeam.classList.remove('show')
    ourTeam.classList.add('disable')
    value.classList.remove('show')
    songs.classList.remove('show')
    anthembtn.classList.remove('active')
    teacherProfile.classList.remove('active')
    teachers.classList.remove('show')
})

anthembtn.addEventListener('click',()=>{
    anthembtn.classList.remove('disable')
    anthembtn.classList.add('active')
    songs.classList.add('show')
    mission.classList.add('disable')
    ourTeam.classList.remove('show')
    value.classList.remove('show')
    ourTeambtn.classList.remove('active')
    valuebtn.classList.remove('active')
    missionbtn.classList.add('disable')
    teacherProfile.classList.remove('active')
    teachers.classList.remove('show')

})

teacherProfile.addEventListener('click',()=>{
    teacherProfile.classList.add('active');
    teacherProfile.classList.remove('disable');
    teachers.classList.add('show')
    missionbtn.classList.add('disable')
    valuebtn.classList.remove('active')
    ourTeambtn.classList.remove('active')
    anthembtn.classList.remove('active')
    mission.classList.add('disable')
    songs.classList.remove('show')
    ourTeam.classList.remove('show')
    value.classList.remove('show')
})


firstbox.addEventListener('click',()=>{
    firstbox.classList.remove('normal')
    firstbox.classList.add('rotate')
    secondtbox.classList.remove('color')
    thirdbox.classList.remove('color')
    fourthbox.classList.remove('color')
})

secondtbox.addEventListener('click',()=>{
    firstbox.classList.add('normal')
    firstbox.classList.remove('rotate')
    secondtbox.classList.add('color')
    thirdbox.classList.remove('color')
    fourthbox.classList.remove('color')
    
})
thirdbox.addEventListener('click',()=>{
    firstbox.classList.add('normal')
    firstbox.classList.remove('rotate')
    secondtbox.classList.remove('color')
    thirdbox.classList.add('color')
    fourthbox.classList.remove('color')
    
})
fourthbox.addEventListener('click',()=>{
    firstbox.classList.add('normal')
    firstbox.classList.remove('rotate')
    secondtbox.classList.remove('color')
    thirdbox.classList.remove('color')
    fourthbox.classList.add('color')
    
})

