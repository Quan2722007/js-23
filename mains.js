function getJoke() {
    const jokeOutput = document.getElementById("containerJoke");
    fetch("https://icanhazdadjoke.com/", {
        method: "GET",
        headers: {
            Accept: "application/json",
        },
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Lỗi khi gọi API : " + response.status);
            }
            return response.json();
        })

        .then((data) => {
            jokeOutput.innerText = data.joke;
        })
        .catch((error) => {
            jokeOutput.innerHTML = `Đã xảy ra lỗi ${error}`;
        });
}
getJoke();
