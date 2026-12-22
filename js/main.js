
/* =========================================
   SAVOR — FEATURED FOOD SLIDER
========================================= */

(function () {

    const grid = document.querySelector("#featured-dishes");

    if (grid) {

        const items = Savor.data()
            .menu
            .filter(item => item.available)
            .slice(0, 8);

        grid.innerHTML = items.map((dish, index) => `
            <article
                class="dish-card"
                style="--card-index:${index}"
            >

                <div class="dish-image">

                    <img
                        src="${dish.image}"
                        alt="${dish.name}"
                        loading="lazy"
                    >

                    <span class="dish-category">
                        ${dish.category.toUpperCase()}
                    </span>

                    <button
                        class="favorite"
                        aria-label="Favorite ${dish.name}"
                    >
                        ♡
                    </button>

                </div>

                <div class="dish-info">

                    <h3>${dish.name}</h3>

                    <p>${dish.description}</p>

                    <div class="dish-bottom">

                        <span class="dish-price">
                            ${Savor.money(dish.price)}
                        </span>

                        <button
                            class="add-btn"
                            data-id="${dish.id}"
                        >
                            ADD TO BAG +
                        </button>

                    </div>

                </div>

            </article>
        `).join("");

        /* Add to bag */

        grid.querySelectorAll(".add-btn").forEach(button => {

            button.addEventListener("click", () => {

                const dish = Savor.data()
                    .menu
                    .find(item => item.id === button.dataset.id);

                if (dish) {
                    Savor.addCart(dish);
                }

            });

        });

        /* Favorite buttons */

        grid.querySelectorAll(".favorite").forEach(button => {

            button.addEventListener("click", () => {

                button.classList.toggle("active");

                button.textContent =
                    button.classList.contains("active")
                        ? "♥"
                        : "♡";

            });

        });

        /* Slider controls */

        const sliderWindow = document.querySelector(
            ".dish-slider-window"
        );

        const previous = document.querySelector("#dish-prev");
        const next = document.querySelector("#dish-next");
        const dots = document.querySelector("#dish-dots");

        let currentPage = 0;

        function getVisibleCards() {

            if (window.innerWidth <= 700) return 1;

            if (window.innerWidth <= 1000) return 2;

            return 4;

        }

        function getMaxPage() {

            return Math.max(
                0,
                Math.ceil(items.length / getVisibleCards()) - 1
            );

        }

        function updateSlider() {

            currentPage = Math.min(
                currentPage,
                getMaxPage()
            );

            grid.style.transform =
                `translateX(-${currentPage * 100}%)`;

            dots.innerHTML = "";

            for (let i = 0; i <= getMaxPage(); i++) {

                const dot = document.createElement("button");

                dot.type = "button";

                dot.setAttribute(
                    "aria-label",
                    `Show dish group ${i + 1}`
                );

                dot.classList.toggle(
                    "active",
                    i === currentPage
                );

                dot.addEventListener("click", () => {

                    currentPage = i;

                    updateSlider();

                });

                dots.appendChild(dot);

            }

            previous.disabled = currentPage === 0;

            next.disabled = currentPage === getMaxPage();

        }

        previous.addEventListener("click", () => {

            currentPage = Math.max(0, currentPage - 1);

            updateSlider();

        });

        next.addEventListener("click", () => {

            currentPage = Math.min(
                getMaxPage(),
                currentPage + 1
            );

            updateSlider();

        });

        /* Touch swipe */

        let touchStartX = 0;

        sliderWindow.addEventListener(
            "touchstart",
            event => {
                touchStartX = event.touches[0].clientX;
            },
            { passive: true }
        );

        sliderWindow.addEventListener(
            "touchend",
            event => {

                const difference =
                    event.changedTouches[0].clientX - touchStartX;

                if (Math.abs(difference) > 45) {

                    currentPage = Math.max(
                        0,
                        Math.min(
                            getMaxPage(),
                            currentPage + (difference < 0 ? 1 : -1)
                        )
                    );

                    updateSlider();

                }

            },
            { passive: true }
        );

        window.addEventListener("resize", updateSlider);

        updateSlider();

        if (window.lucide) {
            lucide.createIcons();
        }

    }

})();


/* =========================================
   HERO BACKGROUND IMAGE ROTATION
========================================= */

(function () {

    const hero = document.querySelector(".hero-photo");

    if (!hero) return;

    const photos = [

        "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2200&q=90",

        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=2200&q=90",

        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2200&q=90",

        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=2200&q=90",

        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=2200&q=90"

    ];

    let current = 0;

    photos.slice(1).forEach(source => {

        const image = new Image();

        image.src = source;

    });

    if (
        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        setInterval(() => {

            current = (current + 1) % photos.length;

            hero.classList.remove("is-changing");

            void hero.offsetWidth;

            hero.style.backgroundImage =
                `url("${photos[current]}")`;

            hero.classList.add("is-changing");

        }, 5200);

    }

})();
