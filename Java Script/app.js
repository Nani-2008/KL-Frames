const btn = document.querySelector('.talk');
var Boolean ,photo = false;

function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener('click', () => {
    recognition.start();
});

function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello , How May I Help You?");
    } else if (message.includes("instagram") || message.includes("contact")) {
        window.open("https://instagram.com/klu_frames","_blank");
        speak("This the official page of kl frames...")
    } else if (message.includes("home")) {
        window.open("index.html","_self");
       speak("Opening Home...");
    } else if (message.includes("gallery")) {
        window.open("gallery.html","_self");
       speak("Opening Gallery...");
       if (photo==false) {
        speak("you can view the photos by clicking on them...");
        photo=true;
       }
    } else if (message.includes("day 1") || message.includes("day one") || message.includes("surabhi") || message.includes("surabi")) {
        window.open("Surabhi-1.html","_self");
       speak("These are day-1 surabhi photos... You can go to day-2 by clicking the button down")
       if (photo==false) {
        speak("you can view the photos by clicking on them...");
        photo=true;
       }
    } else if (message.includes("samyak")) {
        window.open("Samyak.html","_self");
       speak("Sorry but we are going to upload them soon...");
    } else if (message.includes("normal")) {
        window.open("Normal.html","_self");
       speak("These are normal photos...");
       if (photo==false) {
        speak("you can view the photos more clearly by clicking on them...");
        photo=true;
       }
    } else if (message.includes("about")) {
        window.open("about.html","_self");
        speak("This is about KL Frames...");
    } else if (message.includes('time')) {
        const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        const finalText = "The current time is " + time;
        speak(finalText);
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
        const finalText = "Today's date is " + date;
        speak(finalText);
    } else if (message.includes('calculator')) {
        window.open('Calculator:///');
        const finalText = "Opening Calculator";
        speak(finalText);
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what I found on the internet regarding " + message;
        speak(finalText);
    } else {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on Google";
        speak(finalText);
    }
}