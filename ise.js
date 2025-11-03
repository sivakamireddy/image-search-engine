let imgDynamicEl = document.getElementById("imgDynamic");
let inputEl = document.getElementById("input");

function displayImage(urls) {
    let {
        full
    } = urls;
    let imgEl = document.createElement("img");
    imgEl.src = full;
    imgEl.classList.add("img-dy-sty");
    imgDynamicEl.appendChild(imgEl);
}

function imageResults(results) {
    for (let i of results) {
        let {
            urls
        } = i
        displayImage(urls);
    }
    inputEl.value="";
}

function searchImage(event) {
    if (event.key === "Enter") {
        imgDynamicEl.textContent = "";
        let option = {
            method: "GET"
        };
        let input = inputEl.value;
        let url = "https://api.unsplash.com/search/photos?page=1&query=" + input + "&client_id=XL1oKkfSBOFOCq_cxL-UWUCNbMZL4hlPY9wDvl5zJyU";
        fetch(url, option)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                let {
                    results
                } = data;
                imageResults(results);
            });
    }
}


inputEl.addEventListener("keydown", searchImage);