/* =========================================
   INITIALIZE ICONS
========================================= */

lucide.createIcons();



/* =========================================
   NAVBAR
========================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});



/* =========================================
   UNDER CONSTRUCTION MODAL
========================================= */

const modal =
    document.getElementById(
        "constructionModal"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalClose =
    document.getElementById(
        "modalClose"
    );


const clickableItems =
    document.querySelectorAll(
        ".clickable"
    );



/* OPEN MODAL */

clickableItems.forEach(item => {

    item.addEventListener(
        "click",
        () => {

            const title =
                item.getAttribute(
                    "data-title"
                );


            modalTitle.textContent =
                title;


            modal.classList.add(
                "active"
            );


            document.body.style.overflow =
                "hidden";

        }
    );

});



/* CLOSE FUNCTION */

function closeModal() {

    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}



/* CLOSE BUTTON */

modalClose.addEventListener(
    "click",
    closeModal
);



/* CLICK OUTSIDE */

modal.addEventListener(
    "click",
    event => {

        if (
            event.target === modal
        ) {

            closeModal();

        }

    }
);



/* ESCAPE KEY */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains(
                "active"
            )
        ) {

            closeModal();

        }

    }
);



/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".section-heading, " +
        ".about-text, " +
        ".glass-info-card, " +
        ".expertise-item, " +
        ".project-card, " +
        ".statement, " +
        ".contact-inner"
    );



const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "reveal",
                            "visible"
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );



revealElements.forEach(
    element => {

        element.classList.add(
            "reveal"
        );


        revealObserver.observe(
            element
        );

    }
);