var arr = [
    {songname:"perfect", url:"./songs/perfect -.mp3",img:"./images/ed.webp" },
    {songname:"vazan", url:"./songs/vazan -.mp3",img:"./images/sambata.webp" },
    {songname:"courtside", url:"./songs/courtside - copy 2.mp3",img:"./images/karan-aujla.webp" },
    {songname:"Tareefan", url:"./songs/Tareefan - karan aujla.mp3",img:"./images/2786.webp" },
    {songname:"russian queens", url:"./songs/saltanat.mp3",img:"./images/rocksun.webp" }
]
var allsongs = document.querySelector("#all-songs")
var poster = document.querySelector("#left")

var play = document.querySelector("#play")
var backward = document.querySelector("#backward") 
var forward = document.querySelector("#forward")  

var audio = new Audio()
var selectedsong = 0
function mainfunction(){
    var clutter = ""
    arr.forEach(function(elem,index){
        clutter += `<div class="song-card" id=${index}>
    <div class="part1">
        <img src=${ elem.img } alt="">
        <h3>${ elem.songname }</h3>
    </div>
    <h2>4:41</h2>
</div>`
    })
    audio.src = arr[selectedsong].url
    allsongs.innerHTML = clutter
    poster.style.backgroundImage = `url(${arr[selectedsong].img})`
}
mainfunction()

allsongs.addEventListener("click",function(detes){
    selectedsong = detes.target.id
    play.innerHTML = `<i class="ri-pause-line"></i>`
    flag = 1
    mainfunction()
    audio.play()
})  

var flag = 0
play.addEventListener("click",function(){
    if(flag == 0){
        play.innerHTML = `<i class="ri-pause-line"></i>`
        mainfunction()
        audio.play()
        flag = 1
    }else{
        play.innerHTML = `<i class="ri-play-line"></i>`
        mainfunction()
        audio.pause()
        flag = 0
    }
})
forward.addEventListener("click",function(){
    if (selectedsong <arr.length - 1){
        selectedsong++ 
        mainfunction()
        audio.play()
    }else{
        forward.style.opacity = 0.4
    }
    
})
backward.addEventListener("click",function(){
    if (selectedsong <arr.length > 0){
        selectedsong--
        mainfunction()
        audio.play()
    }else{
        backward.style.opacity = 0.4
    }
    
})