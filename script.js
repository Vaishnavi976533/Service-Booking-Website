

async function loadServices() {
    const serviceList = document.getElementById("service-list");
    const serviceSelect = document.getElementById("service");
    const slotSelect = document.getElementById("booking-slot");
    const form = document.getElementById("booking-form");
    const message = document.getElementById("form-message");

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

        const validServices = services.filter(service =>
            service.service_id &&
            service.name &&
            Number(service.duration_min) > 0 &&
            Number(service.price) >= 0 &&
            service.available_slot
        );

        serviceList.innerHTML = "";
        serviceSelect.innerHTML = '<option value="">Select a service</option>';

        validServices.forEach(service => {
            // Display service card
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
                serviceSelect.value = service.service_id;
                serviceSelect.dispatchEvent(new Event("change"));
                document.getElementById("booking-form").scrollIntoView();
            });

            card.append(title, id, duration, price, slot, button);
            serviceList.appendChild(card);

            // Add service to dropdown
            const option = document.createElement("option");
            option.value = service.service_id;
            option.textContent = service.name + " - " + service.service_id;
            serviceSelect.appendChild(option);
        });

        // Update available slot when service changes
        serviceSelect.addEventListener("change", function() {
            slotSelect.innerHTML = '<option value="">Select a slot</option>';

            const selectedService = validServices.find(
                service => service.service_id === serviceSelect.value
            );

            if (selectedService) {
                const option = document.createElement("option");
                option.value = selectedService.available_slot;
                option.textContent = selectedService.available_slot;
                slotSelect.appendChild(option);
            }
        });

        // Set minimum booking date to today
        const dateInput = document.getElementById("booking-date");
        const today = new Date();
        const localDate = today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        dateInput.min = localDate;

        // Booking form validation
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("customer-name").value.trim();
            const phone = document.getElementById("customer-phone").value.trim();
            const date = dateInput.value;
            const service = validServices.find(
                item => item.service_id === serviceSelect.value
            );
            const selectedSlot = slotSelect.value;

            message.style.color = "red";

            if (!name) {
                message.textContent = "Please enter your name.";
                return;
            }

            if (!/^[0-9]{10}$/.test(phone)) {
                message.textContent = "Please enter a valid 10-digit phone number.";
                return;
            }

            if (!service) {
                message.textContent = "Please select a valid service.";
                return;
            }

            if (!date || date < localDate) {
                message.textContent = "Please select today or a future date.";
                return;
            }

            if (!selectedSlot) {
                message.textContent = "Please select an available time slot.";
                return;
            }

            message.style.color = "green";
            message.textContent =
                "Booking successful! Service: " + service.name;

            form.reset();
            slotSelect.innerHTML = '<option value="">Select a slot</option>';
        });

    } catch (error) {
        serviceList.textContent =
            "Unable to load services. Please check the CSV file.";
        console.error(error);
    }
}

loadServices();
