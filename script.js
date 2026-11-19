const destinations = [

    {
        name: "Cancún",
        region: "North America",
        image: "images/Cancun.jpg",
        page: "Cancún.html"
    },

    {
        name: "Paris",
        region: "Europe",
        image: "images/Paris.jpg",
        page: "Paris.html"
    },

    {
        name: "Rome",
        region: "Europe",
        image: "images/Rome.jpg",
        page: "Rome.html"
    },

    {
        name: "Tokyo",
        region: "Asia",
        image: "images/Tokyo.jpg",
        page: "Tokyo.html"
    },

    {
        name: "London",
        region: "Europe",
        image: "images/London.png",
        page: "London.html"
    },

    {
        name: "New York",
        region: "North America",
        image: "images/NewYork.png",
        page: "NewYork.html"
    }

];

const destinationContainer = document.getElementById(
    "Destinations-Container"
);

const filterButtons = document.querySelectorAll(
    ".Filter-Button"
);

function displayDestinations(destinationList) {

    destinationContainer.innerHTML = "";

    destinationList.forEach(destination => {

        const card = document.createElement("section");

        card.classList.add("Destinations-Card");

        card.innerHTML = `
            <a href="${destination.page}">
                <img src="${destination.image}" alt="${destination.name}">
                <h2>${destination.name}</h2>
            </a>
        `;

        destinationContainer.appendChild(card);

    });

}

displayDestinations(destinations);

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedFilter = this.dataset.filter;

        const filteredDestinations = destinations.filter(destination => {

            return selectedFilter === "all" ||
                   destination.region === selectedFilter;

        });

        displayDestinations(filteredDestinations);

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

    });

});