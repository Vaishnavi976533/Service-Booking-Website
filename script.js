
async function loadServices() {
    const serviceList = document.getElementById("service-list");

    try {
        const response = await fetch("data/practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file not found");
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);
        const headers = rows[0].split(",");

        const services = rows.slice(1).map(row => {
            const values = row.split(",");
            const service = {};

            headers.forEach((header, index) => {
                service[header.trim()] = values[index]?.trim() || "";
            });

            return service;
        });

        serviceList.innerHTML = "";
        const validServices = services.filter(service => {
        return service.name &&
           Number(service.duration_min) > 0 &&
           Number(service.price) >= 0 &&
           service.available_slot;
});

        validServices.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";

            const title = document.createElement("h3");
            title.textContent = service.name;

            const id = document.createElement("p");
            id.textContent = "Service ID: " + service.service_id;

            const duration = document.createElement("p");
            duration.textContent = "Duration: " + service.duration_min + " minutes";

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + service.price;

            const slot = document.createElement("p");
            slot.textContent = "Available Slot: " + service.available_slot;

            const button = document.createElement("button");
            button.textContent = "Book Now";

            button.addEventListener("click", function() {
            alert("Booking request submitted for " + service.name);
});

            card.append(title, id, duration, price, slot, button);
            serviceList.appendChild(card);
        });

    } catch (error) {
        serviceList.textContent = "Unable to load services. Please check the CSV file.";
        console.error(error);
    }
}

loadServices();
