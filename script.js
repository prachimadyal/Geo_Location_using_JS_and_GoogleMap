var loginForm = document.querySelector('#loginForm')
var msg = document.querySelector('#msg')
var mapEle = document.querySelector('#map')
let map;


function initMap() {
    const defaultPin = {
        lat: 18.161898952388423, 
        lng: 76.05559909740805
    } 
    map = new google.maps.Map(mapEle, {
        center:defaultPin,
        zoom:10,
        mapTypeControl:true,
        fullscreenControl:false,
    })

    const marker = new google.maps.Marker({
        position:defaultPin,
        map,
        title:'LeadSoft IT Solutions'
    })
}

msg.style.display='none'

loginForm.addEventListener('submit',(event)=>{
    event.preventDefault()
    const formData = new FormData(loginForm)
    let username = formData.get('username')
    let mobnumber = formData.get('number')
    let email = formData.get('email')
    if(username==='' && mobnumber==='' && email === ''){
        alert('Please Enter Details!!')
    }
    else{
        msg.style.display='block'
        msg.innerHTML='We will contact you soon. Thank You !!'
        msg.setAttribute('class','')
        msg.classList.add('success')
    }
})