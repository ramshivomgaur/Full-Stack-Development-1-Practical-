const joke = document.getElementById("joke");
const jokeBtn = document.getElementById("jokeBtn");
const status = document.getElementById("status");

// Function to fetch a random joke
async function getJoke() {

    jokeBtn.disabled = true;
    joke.textContent = "Loading a funny joke...";
    status.textContent = "Please wait...";

    try {
        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Any?safe-mode"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch joke");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error("Joke API returned an error");
        }

        // Check the type of joke
        if (data.type === "single") {
            joke.textContent = data.joke;
        } else {
            joke.textContent = data.setup + " " + data.delivery;
        }

        status.textContent = "Here's your random joke! 😂";

    } catch (error) {
        joke.textContent = "Oops! Something went wrong. Please try again.";
        status.textContent = "Unable to fetch joke.";
        console.error(error);

    } finally {
        jokeBtn.disabled = false;
    }
}

// Button click event
jokeBtn.addEventListener("click", getJoke);

// Load a joke when the website opens
getJoke();