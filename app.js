const products = [
    { id: 1, title: "React.js course" },
    { id: 2, title: "Node.js course" },
    { id: 3, title: "Vue.js course" },
    { id: 4, title: "Angular.js course" },
    { id: 5, title: "Next.js course" },
];

const filters = { title: "" };

const searchInput = document.querySelector("#search-value");
const courseList = document.querySelector("#course-list");

searchInput.addEventListener("input", (e) => {
    filters.title = e.target.value.trim();
    renderProducts(products, filters);
});

function renderProducts(productList, filters) {
    const filtered = productList.filter((product) =>
        product.title.toLowerCase().includes(filters.title.toLowerCase())
    );

    courseList.innerHTML = "";

    if (filtered.length === 0) {
        courseList.innerHTML = `<p class="text-danger">No courses found.</p>`;
        return;
    }

    filtered.forEach((item) => {
        const p = document.createElement("p");
        p.className = "course-title mb-2";
        p.textContent = item.title;
        courseList.appendChild(p);
    });
}

renderProducts(products, filters);
