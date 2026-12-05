const form = document.getElementById("formOne");
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
let participants;
let recipients;
let used = [];

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const listText = document.getElementById('list').value;
    participants = listText.split(' ');
    recipients = listText.split(' ');
    
    scrambleList(participants, recipients);

    participants.forEach((participant, i) => {
        const button = document.createElement("button");
        const recipient = document.createElement("p");

        button.type = "button";
        button.textContent = `${participant}`;

        recipient.textContent = `You are buying a gift for ${recipients[i]}`;
        recipient.classList.add("hidden");

        div1.appendChild(button);
        div2.appendChild(recipient);

        button.addEventListener("click", () => {
            if(button.textContent.includes("hide"))
            {
                recipient.classList.add("hidden");
                button.textContent = `${participant}`;
            }
            else
            {
                button.textContent = "hide";
                recipient.classList.remove("hidden");
            }
        });
        
    });
});
    


function scrambleList(f, t){
    used = [];
    for(let i = 0; i < f.length; i++)
    {
        while(t[i] == f[i] || used.includes(t[i]))
        {
            t[i] = f[Math.trunc(Math.random() * f.length)];    
        }

        used.push(t[i]);
    }
};
