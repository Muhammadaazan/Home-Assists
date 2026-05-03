console.log("JS CONNECTED!");

function send() {
    let input = document.getElementById("msg");
    let text = document.getElementById("text");

    if (input.value.trim() === "") return;

    let newMsg = document.createElement("div");
    newMsg.classList.add("sent-msg");
    newMsg.innerText = input.value;

    text.appendChild(newMsg);

    input.value = "";

    text.scrollTop = text.scrollHeight;
}