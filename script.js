// MC MEGA WEBSITE FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    // PRODUCT ENQUIRY BUTTONS

    const productButtons = document.querySelectorAll(".product-card button");

    productButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productName = button.parentElement.querySelector("h3").textContent;

            alert(
                "Thank you for your interest in " + productName +
                "!\n\nMC MEGA ordering and WhatsApp contact details will be available soon."
            );

        });

    });


    // AUTOMATIC COPYRIGHT YEAR

    const footer = document.querySelector("footer");

    if (footer) {

        const copyright = footer.querySelector("p:last-child");

        if (copyright) {
            copyright.innerHTML =
                "&copy; " + new Date().getFullYear() +
                " MC MEGA. All Rights Reserved.";
        }

    }

});
