// Genaret a Random Color

const randomColor = function(){
    const hex = '0123456789ABCDEF'
    let color = '#'
    for(let i = 0 ; i < 6 ; i++){
        color += hex[Math.floor(Math.random()* 16)]
    }
    return color
}

let str = document.getElementById('str')
let stp = document.getElementById('stp')

let stopButton; 

str.addEventListener('click' , function(){

    //  document.body.style.backgroundColor = randomColor() ; //! sudhu ata dile click a color paltabe

    if(!stopButton){
            stopButton  = setInterval(()=> {
     document.body.style.backgroundColor = randomColor() ;  //! upore niche sob hobe kinti ata (best Pactich)
   }, 1000)

    }


//     stopButton  = setInterval(()=> {
//      document.body.style.backgroundColor = randomColor() ;  //! ata dile automatic choltey thakbe
//    }, 1000)

})

stp.addEventListener('click' , function(){
   clearInterval(stopButton)     //! ata dile stop er kaj korbe
    stopButton = null  //! best pactich a ataw lagbe
})


