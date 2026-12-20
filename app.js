
/* =========================================
   KIFARU GLOBAL LOGISTICS
   INTERACTIVE WEBSITE SYSTEM
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("mobile-open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("mobile-open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 760) {

                navigation.classList.remove("mobile-open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

    }


    // AUTOMATIC COPYRIGHT YEAR

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // SERVICE INFORMATION

    const serviceDetails = {
        "Transportation": {
            title: "Transportation Services",
            description:
                "Coordinated movement of commercial goods between collection points, distribution centres and delivery destinations.",
            features: [
                "Commercial cargo movement",
                "Delivery coordination",
                "Transport planning",
                "Shipment documentation"
            ]
        },

        "Freight Forwarding": {
            title: "Freight Forwarding",
            description:
                "Freight coordination services designed to support domestic and international cargo movement through authorised partners.",
            features: [
                "Freight coordination",
                "Import and export support",
                "Cargo documentation coordination",
                "Transport partner management"
            ]
        },

        "Warehousing": {
            title: "Warehousing Solutions",
            description:
                "Planned storage and inventory-handling solutions to support business distribution and supply-chain operations.",
            features: [
                "Goods receiving",
                "Inventory recording",
                "Storage coordination",
                "Dispatch preparation"
            ]
        },

        "Courier Services": {
            title: "Courier Services",
            description:
                "Parcel collection and delivery coordination for businesses that need reliable movement of smaller shipments.",
            features: [
                "Parcel collection",
                "Delivery coordination",
                "Recipient confirmation",
                "Delivery records"
            ]
        },

        "Distribution": {
            title: "Distribution Services",
            description:
                "Coordinated distribution of products from suppliers and distribution points to business destinations.",
            features: [
                "Business-to-business distribution",
                "Delivery scheduling",
                "Route coordination",
                "Delivery reporting"
            ]
        },

        "Supply Chain Management": {
            title: "Supply Chain Management",
            description:
                "Integrated coordination of logistics activities, shipment information and distribution processes.",
            features: [
                "Shipment coordination",
                "Supply-chain visibility",
                "Logistics planning",
                "Operational reporting"
            ]
        }
    };


    // CREATE SERVICE DETAILS MODAL

    const serviceModal = document.createElement("div");

    serviceModal.className = "service-modal";

    serviceModal.setAttribute("aria-hidden", "true");

    serviceModal.innerHTML = `
        <div class="service-modal-backdrop"></div>

        <div
            class="service-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title">

            <button
                type="button"
                class="service-modal-close"
                aria-label="Close service information">
                &times;
            </button>

            <span class="section-label">
                KIFARU GLOBAL LOGISTICS
            </span>

            <h2 id="service-modal-title"></h2>

            <p class="service-modal-description"></p>

            <h3>Service capabilities</h3>

            <ul class="service-modal-features"></ul>

            <a href="#contact" class="primary-button service-contact-link">
                Contact Our Team
            </a>

        </div>
    `;

    document.body.appendChild(serviceModal);


    // OPEN AND CLOSE SERVICE MODAL

    const modalTitle = serviceModal.querySelector(
        "#service-modal-title"
    );

    const modalDescription = serviceModal.querySelector(
        ".service-modal-description"
    );

    const modalFeatures = serviceModal.querySelector(
        ".service-modal-features"
    );

    const closeButton = serviceModal.querySelector(
        ".service-modal-close"
    );

    const backdrop = serviceModal.querySelector(
        ".service-modal-backdrop"
    );

    function closeServiceModal() {

        serviceModal.classList.remove("active");

        serviceModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }

    function openServiceModal(serviceName) {

        const details = serviceDetails[serviceName];

        if (!details) return;

        modalTitle.textContent = details.title;

        modalDescription.textContent = details.description;

        modalFeatures.replaceChildren();

        details.features.forEach(function (feature) {

            const item = document.createElement("li");

            item.textContent = feature;

            modalFeatures.appendChild(item);

        });

        serviceModal.classList.add("active");

        serviceModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        closeButton.focus();

    }


    // MAKE SERVICE CARDS CLICKABLE

    document.querySelectorAll(".service-card").forEach(function (card) {

        const heading = card.querySelector("h3");

        if (!heading) return;

        const serviceName = heading.textContent.trim();

        if (!serviceDetails[serviceName]) return;

        card.setAttribute("tabindex", "0");

        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            "View details about " + serviceName
        );

        card.addEventListener("click", function () {

            openServiceModal(serviceName);

        });

        card.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openServiceModal(serviceName);

            }

        });

    });


    closeButton.addEventListener("click", closeServiceModal);

    backdrop.addEventListener("click", closeServiceModal);


    // CLOSE MODAL WITH ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            serviceModal.classList.contains("active")
        ) {

            closeServiceModal();

        }

    });


    // CLOSE MODAL BEFORE NAVIGATING TO CONTACT

    serviceModal.querySelector(".service-contact-link")
        .addEventListener("click", closeServiceModal);
   
    // EAST AFRICA NETWORK INTERACTION

    const countryDetails = {
        "KENYA": {
            title: "Kenya",
            description:
                "Kenya is the planned home market and starting point for Kifaru Global Logistics.",
            status: "Planned home market"
        },

        "UGANDA": {
            title: "Uganda",
            description:
                "Uganda is part of the company's intended regional expansion network.",
            status: "Planned regional expansion"
        },

        "TANZANIA": {
            title: "Tanzania",
            description:
                "Tanzania is an intended regional market for future logistics and distribution partnerships.",
            status: "Planned regional expansion"
        },

        "RWANDA": {
            title: "Rwanda",
            description:
                "Rwanda is included in the company's long-term East African network ambition.",
            status: "Planned regional expansion"
        }
    };

    const countryModal = document.createElement("div");

    countryModal.className = "country-modal";

    countryModal.setAttribute("aria-hidden", "true");

    countryModal.innerHTML = `
        <div class="country-modal-backdrop"></div>

        <div class="country-modal-content"
             role="dialog"
             aria-modal="true"
             aria-labelledby="country-modal-title">

            <button type="button"
                    class="country-modal-close"
                    aria-label="Close country information">
                &times;
            </button>

            <span class="section-label">
                REGIONAL NETWORK
            </span>

            <h2 id="country-modal-title"></h2>

            <p class="country-modal-description"></p>

            <div class="country-status"></div>

        </div>
    `;

    document.body.appendChild(countryModal);

    const countryTitle = countryModal.querySelector(
        "#country-modal-title"
    );

    const countryDescription = countryModal.querySelector(
        ".country-modal-description"
    );

    const countryStatus = countryModal.querySelector(
        ".country-status"
    );

    function closeCountryModal() {

        countryModal.classList.remove("active");

        countryModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }

    function openCountryModal(countryName) {

        const details = countryDetails[countryName];

        if (!details) return;

        countryTitle.textContent = details.title;

        countryDescription.textContent = details.description;

        countryStatus.textContent = details.status;

        countryModal.classList.add("active");

        countryModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        countryModal.querySelector(".country-modal-close").focus();

    }

    document.querySelectorAll(".network-countries span").forEach(
        function (country) {

            const countryName = country.textContent.trim();

            if (!countryDetails[countryName]) return;

            country.setAttribute("tabindex", "0");

            country.setAttribute("role", "button");

            country.setAttribute(
                "aria-label",
                "View network information for " + countryName
            );

            country.addEventListener("click", function () {

                openCountryModal(countryName);

            });

            country.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    openCountryModal(countryName);

                }

            });

        }
    );

    countryModal.querySelector(".country-modal-close")
        .addEventListener("click", closeCountryModal);

    countryModal.querySelector(".country-modal-backdrop")
        .addEventListener("click", closeCountryModal);

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            countryModal.classList.contains("active")
        ) {

            closeCountryModal();

        }

    });


});
