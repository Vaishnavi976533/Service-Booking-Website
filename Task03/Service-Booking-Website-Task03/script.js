
const API_URL = "http://localhost:3000";

async function loadServices() {
    const serviceList = document.getElementById("service-list");
    const serviceSelect = document.getElementById("service");
    const slotSelect = document.getElementById("booking-slot");
    const form = document.getElementById("booking-form");
    const message = document.getElementById("form-message");
    const dateInput = document.getElementById("booking-date");

    let validServices = [];

    // Loading state
    serviceList.textContent = "Loading services...";
    serviceSelect.disabled = true;

    try {
        // GET Services API
        const response = await fetch(`${API_URL}/services`);

        if (!response.ok) {
            throw new Error("Unable to fetch services");
        }

        const services = await response.json();

        validServices = services.filter(service =>
            service.service_id &&
            service.name &&
            Number(service.duration_min) > 0 &&
            Number(service.price) >= 0 &&
            service.available_slot
        );

        serviceList.innerHTML = "";
        serviceSelect.innerHTML =
            '<option value="">Select a service</option>';

        validServices.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";

            const title = document.createElement("h3");
            title.textContent = service.name;

            const id = document.createElement("p");
            id.textContent = "Service ID: " + service.service_id;

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + service.duration_min + " minutes";

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + service.price;

            const slot = document.createElement("p");
            slot.textContent =
                "Available Slot: " + service.available_slot;

            const button = document.createElement("button");
            button.textContent = "Book Now";

            button.addEventListener("click", function() {
                serviceSelect.value = service.service_id;
                serviceSelect.dispatchEvent(new Event("change"));
                form.scrollIntoView();
            });

            card.append(title, id, duration, price, slot, button);
            serviceList.appendChild(card);

            const option = document.createElement("option");
            option.value = service.service_id;
            option.textContent =
                service.name + " - " + service.service_id;

            serviceSelect.appendChild(option);
        });

        serviceSelect.disabled = false;

        if (validServices.length === 0) {
            serviceList.textContent = "No services available.";
        }

        // Update available slot
        serviceSelect.addEventListener("change", function() {
            slotSelect.innerHTML =
                '<option value="">Select a slot</option>';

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

        // Set minimum booking date
        const today = new Date();
        const localDate = today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        dateInput.min = localDate;

    } catch (error) {
        serviceList.textContent =
            "Unable to load services. Please try again.";

        console.error("Service API Error:", error);
        return;
    }

    // Booking form submission
    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name =
            document.getElementById("customer-name").value.trim();

        const phone =
            document.getElementById("customer-phone").value.trim();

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
            message.textContent =
                "Please enter a valid 10-digit phone number.";
            return;
        }

        if (!service) {
            message.textContent = "Please select a valid service.";
            return;
        }

        if (!date || date < dateInput.min) {
            message.textContent =
                "Please select today or a future date.";
            return;
        }

        if (!selectedSlot) {
            message.textContent =
                "Please select an available time slot.";
            return;
        }

        const bookingData = {
            customer_name: name,
            phone: phone,
            service_id: service.service_id,
            service_name: service.name,
            booking_date: date,
            booking_slot: selectedSlot
        };

        try {
            // Booking loading state
            message.style.color = "blue";
            message.textContent = "Submitting booking...";

            const response = await fetch(`${API_URL}/bookings`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                throw new Error("Booking submission failed");
            }

            const result = await response.json();

            message.style.color = "green";
            message.textContent =
                "Booking successful! Booking ID: " + result.id;

            form.reset();
            slotSelect.innerHTML =
                '<option value="">Select a slot</option>';

        } catch (error) {
            message.style.color = "red";
            message.textContent =
                "Booking failed. Please try again.";

            console.error("Booking API Error:", error);
        }
    });
}

loadServices();
