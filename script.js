// Working on Calling and coins less alert and all 

const history = [];

const coins = document.getElementById("coins");
let allCoinsAvailable = parseInt(coins.textContent);
// console.log(typeof(allCoins));
document.querySelectorAll(".call-button").forEach(button => {
   button.addEventListener("click",function(){
// console.log('Button Clicked')

    if(allCoinsAvailable >= 20){
        alert("Calling The Service. It will Cost 20 Coins")
        allCoinsAvailable = allCoinsAvailable - 20;
        coins.textContent = allCoinsAvailable;

        const dataPresent = {
        Name : "Service Call",
        Number : "999",
        Date : new Date().toLocaleTimeString()
    }
        history.push(dataPresent);
        renderHistory();
    }
    else{
        alert("You Do Not Have Enough Coins To Call")
    }
}) 
    
});

// Now work on click on heart icon and make incleach heart count on top
const hearts = document.getElementById("heart-count")
let heartCount = parseInt(hearts.textContent);
// console.log(typeof(heartCount));
document.querySelectorAll(".heart-change").forEach(heart =>{
    heart.addEventListener("click", function(){
        heartCount = heartCount + 1;
        hearts.textContent = heartCount;

        const dataPresent = {
        Name : "Loved The Service",
        Number : "999",
        Date : new Date().toLocaleTimeString()
    }
        history.push(dataPresent);
        renderHistory();
    })
})

// Working on the copy section Now Lets See what happes
const copies = document.getElementById("copied-items");
let totalCopied = parseInt(copies.textContent);
// console.log(typeof(totalCopied));
document.querySelectorAll(".copy-item").forEach(copying =>{
    copying.addEventListener("click", function(){
        totalCopied++;
        copies.textContent = totalCopied;

        const copyToClipboard = this.closest(".card").querySelector(".number");
        const copyNow = copyToClipboard.textContent;
        navigator.clipboard.writeText(copyNow)
        .then(() =>
        console.log(`Copied: ${copyToClipboard}`)
        );

        const dataPresent = {
        Name : "Copied Service Number",
        Number : "999",
        Date : new Date().toLocaleTimeString()
        }
        history.push(dataPresent);
        renderHistory();
    })
    
})


// Now trying Out the Transition/ History work

const allHistory = document.getElementById("show-history");
function renderHistory(){
    allHistory.innerHTML ="";
    for(const data of history){
    const div = document.createElement("div")
    div.innerHTML = `
    <div class ="flex justify-between items-center p-4">
        <div>
            <h2 class="text-xl font-bold mt-2">${data.Name}</h2>
            <p class="text-sm font-light">${data.Number}</p>
        </div>
        <div>
            <p>${data.Date}</p>
        </div>
    </div>           
    `
    allHistory.appendChild(div);
}
}

// Let's try out the clear work on the 
const clearHistory = document.getElementById("clear-history");
clearHistory.addEventListener("click", function(){
    history.length = 0;

    allHistory.innerHTML = "";
})
