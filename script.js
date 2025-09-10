const boosterPack=document.getElementById("boosterPack")
const openPackBtn=document.getElementById("openPackBtn")
const cardStack=document.getElementById("cardStack")
const cardsContainer=document.getElementById("cardsContainer")
const resetBtn=document.getElementById("resetBtn")
let cards=document.querySelectorAll(".booster-pack")

//типы карт
const cardTypes=[
    {
        type:"common",
        class:"common-card",
        probability:0.40,
        arts:[
            "pikachu","crawdaunt","magikarp","bulbasaur","squirtle","zubat","doduo","dewgong"
        ]
    },
    {
        type:"uncommon",
        class:"uncommon-card",
        probability:0.30,
        arts:[
            "fuecoco","kingambit","machoke","psyduck","chandelure","nidoking","golem","dodrio"
        ]
    },
    {
        type:"epic",
        class:"epic-card",
        probability:0.15,
        arts:[
            "snorlax","chimecho","scizor","gengar","hypno","umbreon","espeon"
        ]
    },
    {
        type:"legendary",
        class:"legendary-card",
        probability:0.07,
        arts:[
            "pawmot","garchomp","dragapult","blastoise","alakazam"
        
        ]
    },
    {
        type:"mythik",
        class:"mythik-card",
        probability:0.03,
        arts:[
            "charizard","ceruledge","falinks","victreebel","gyarados"
                  
        ]

    }
    
        
    
]
let currentPack=[]
let revealedCards=0
function generatePack(){
    const pack=[]
    for(let i = 0 ; i < 7 ; i++){
        const random = Math.random();
        let cumulativeProbability = 0;
                
            for (const cardType of cardTypes) {
                cumulativeProbability += cardType.probability;
                if (random <= cumulativeProbability) {
                    const randomArt = cardType.arts[Math.floor(Math.random() * cardType.arts.length)];
                    pack.push({
                        ...cardType,
                        art: randomArt
                    });
                    break;
                }
            }
    }
    return pack
}
console.log(generatePack())
function createCardStack(pack){
    cardStack.innerHTML=""
    pack.forEach((card,index) => {
        const cardElement=document.createElement("div")
        cardElement.className=`stacked-card ${card.class}`
        cardElement.dataset.index=index
        cardElement.innerHTML=`
             <div class="card-art" style="background-image:url('https://img.pokemondb.net/artwork/${card.art}.jpg')"></div>
             <div>${card.art.toUpperCase()}</div>
             <div class="card-type">${card.art.toUpperCase()}</div>
             <div class="card-rarity">${card.type === "mythik" ? "★★★★★" : card.type === "legendary" ? "★★★★" : card.type === "epic" ? "★★★" : card.type === "uncommon" ? "★★" : card.type === "common" ? "★" : "★" }</div>

        `
    cardStack.appendChild(cardElement)
    cardElement.addEventListener("click",()=> flipCard(cardElement,card))
    });

}
function openPack(){
    console.log(1)
    openPackBtn.disabled=true
    openPackBtn.textContent="раналда"
    currentPack=generatePack()
    revealedCards=0
    setTimeout(() => {
        cardStack.style.display="block"
        createCardStack(currentPack)
    }, 500);
}
console.log(openPackBtn)
openPackBtn.addEventListener("click",openPack)
    
function flipCard(cardElement,cardInfo){
    if(cardElement.classList.contains("flipped")) return
    cardElement.classList.add("flipped")
    setTimeout(() => {
        cardElement.style.display="block"
    }, 1000);
    revealedCards++
    setTimeout(() => {
        const new_card=cardElement.cloneNode(true)
        new_card.className=`card ${cardInfo.class}`
        new_card.style.display="flex"
        new_card.style.transform="none"
        new_card.style.position="relative"
        new_card.style.margin="0"
        new_card.style.opacity="1"
        cardsContainer.appendChild(new_card)
        if(revealedCards===currentPack.length){
            resetBtn.style.display="block"
        }
    }, 1000);
}
function resetPack(){
    resetBtn.style.display="none"
    cardStack.style.display="none"
    setTimeout(() => {
        openPackBtn.disabled=false
        openPackBtn.textContent="again?"
    }, 1100);
}
resetBtn.addEventListener("click",resetPack)