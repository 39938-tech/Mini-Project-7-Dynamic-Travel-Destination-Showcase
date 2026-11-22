const destinations = [

    {
        name: "Amsterdam",
        region: "Europe",
        image: "images/Amsterdam.png",
        page: "Amsterdam.html"
    },

    {
        name: "Bali",
        region: "Asia",
        image: "images/Bali.png",
        page: "Bali.html"
    },

    {
        name: "Barcelona",
        region: "Europe",
        image: "images/Barcelona.png",
        page: "Barcelona.html"
    },

    {
        name: "Cairo",
        region: "Africa",
        image: "images/Cairo.png",
        page: "Cairo.html"
    },

    {
        name: "Cancún",
        region: "North America",
        image: "images/Cancun.jpg",
        page: "Cancún.html"
    },

    {
        name: "Cape Town",
        region: "Africa",
        image: "images/CapeTown.png",
        page: "CapeTown.html"
    },

    {
        name: "Dubai",
        region: "Asia",
        image: "images/Dubai.png",
        page: "Dubai.html"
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
    },

    {
        name: "Paris",
        region: "Europe",
        image: "images/Paris.jpg",
        page: "Paris.html"
    },

    {
        name: "Rio de Janeiro",
        region: "South America",
        image: "images/RiodeJaneiro.png",
        page: "RiodeJaneiro.html"
    },

    {
        name: "Rome",
        region: "Europe",
        image: "images/Rome.jpg",
        page: "Rome.html"
    },

    {
        name: "Santorini",
        region: "Europe",
        image: "images/Santorini.png",
        page: "Santorini.html"
    },

    {
        name: "The Swiss Alps",
        region: "Europe",
        image: "images/SwissAlps.png",
        page: "SwissAlps.html"
    },

    {
        name: "Sydney",
        region: "Oceania",
        image: "images/Sydney.png",
        page: "Sydney.html"
    },

    {
        name: "Tokyo",
        region: "Asia",
        image: "images/Tokyo.jpg",
        page: "Tokyo.html"
    }

];


const destinationContainer = document.getElementById(
    "Destinations-Container"
);

const filterButtons = document.querySelectorAll(
    ".Filter-Button"
);

const searchInput = document.getElementById(
    "Destination-Search"
);

let selectedFilter = "all";

function displayDestinations(destinationList) {

    destinationContainer.innerHTML = "";

    if (destinationList.length === 0) {

        destinationContainer.innerHTML = `
            <p class="No-Results">
                No destinations found. Try another search!
            </p>
        `;

        return;
    }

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

function updateDestinations() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredDestinations = destinations.filter(destination => {

        const matchesRegion =
            selectedFilter === "all" ||
            destination.region === selectedFilter;

        const matchesSearch =
            destination.name.toLowerCase().includes(searchTerm);

        return matchesRegion && matchesSearch;

    });

    displayDestinations(filteredDestinations);

}

updateDestinations();

searchInput.addEventListener("input", function() {

    updateDestinations();

});

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        updateDestinations();

    });

});