let imgBox = document.getElementById('imgBox')
let qrImg = document.getElementById('qrImg')
let qrTxt = document.getElementById('qrTxt')
let button = document.getElementById('button')
let reset = document.getElementById('reset')


function generateQr(){
 if (qrTxt.value.length >0){
   qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + qrTxt.value
   imgBox.classList.add('show-img')
   // qrTxt.value=''
   reset.style.display='block'
   button.style.display='none'

 }else{
  qrTxt.classList.add('error')
  setTimeout(()=>{
   qrTxt.classList.remove('error')
  },1000)
 }
}
button.addEventListener('click',()=>{
 generateQr()
})


reset.addEventListener('click',()=>{
qrTxt.value =''
qrImg.src =''
imgBox.classList.remove('show-img')
reset.style.display='none'
button.style.display='inline-block'

})
// function reset(){
//  qrTxt.value=''
//  reset.style.display='none'
//  button.style.display='inline-block'


// }