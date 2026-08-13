const users = [
    {
        name: "amisha rathore",
        pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
        bio: "silent chaos in a loud world 🌑🖤 | not for everyone"
    },

    {
        name: "kiara mehta",
        pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
        bio: "main character energy 🎬 | coffee > everything ☕✨"
    },

    {
        name: "isha oberoi",
        pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
        bio: "walking through dreams in doc martens 🤍🖤 | late night thinker"
    },

    {
        name: "ojin oklawa",
        pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
        bio: "too glam to give a damn 💅 | filter free soul"
    }
];
function showUsers(arr){
    arr.array.forEach(function(user) {
        // Create main card
const card = document.createElement("div");
card.className = "card";
card.setAttribute("data-name", "john");

// Create image
const img = document.createElement("img");
img.src = user.pic;
img.alt = "John";

// Create blur layer
const blurLayer = document.createElement("div");
blurLayer.style.backgroundColor=user.pic; 
blurLayer.className = "blur-layer";

// Create content div
const content = document.createElement("div");
content.className = "content";

// Create heading
const heading = document.createElement("h3");
heading.textContent = user.name;

// Create paragraph
const paragraph = document.createElement("p");
paragraph.textContent = user.bio;

// Add h3 and p inside content
content.appendChild(heading);
content.appendChild(paragraph);

// Add everything inside card
card.appendChild(img);
card.appendChild(blurLayer);
card.appendChild(content);

// Add card to container
document.querySelector(".container").appendChild(card); 
        
    });

}