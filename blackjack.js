let firstCard=10
let secondCard=11
let sum = firstCard+secondCard
let hasBlackJack=false
let isAlive=true
let message =""
let s=document.getElementById("m")
function h(){
    if(sum<=20){
        message="next card ?"

    }
    else if(sum ===21) {
        message="You've got Blackjack!"
        hasBlackJack=true

    }
    else{
        message="You're out of game "
        isAlive=false
    }
    s.textContent=message
    

}