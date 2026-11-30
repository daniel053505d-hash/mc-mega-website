// MC MEGA WHATSAPP ORDERING

document.addEventListener("DOMContentLoaded", function () {

    // ENTER YOUR WHATSAPP NUMBER HERE
    const whatsappNumber = "+233535055773";

    const productButtons = document.querySelectorAll(
        ".product-card button"
    );

    productButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productName = button.parentElement
                .querySelector("h3").textContent;

            const message = "Hello MC MEGA! I am interested in " 
                + productName + ". Please provide more details.";

            const whatsappLink =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(message);

            window.open(whatsappLink, "_blank");

        });

    });

    // AUTOMATIC COPYRIGHT YEAR

    const copyright = document.querySelector("footer p:last-child");

    if (copyright) {
        copyright.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " MC MEGA. All Rights Reserved.";
    }

});
