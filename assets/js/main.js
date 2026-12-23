
let themeBtn = document.getElementById("themeBtn");
let themeIcon = document.getElementById("themeIcon");
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeIcon.className = "fas fa-sun";
}
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeIcon.className = "fas fa-sun";
    } else {
        localStorage.setItem("theme", "light");
        themeIcon.className = "fas fa-moon";
    }
});
const navButtons = {
    ".total-sum": "algorithms/arrays/total-sum/",
    ".find-max": "algorithms/arrays/find-maximum/",
    ".find-min": "algorithms/arrays/find-minimum/",
    ".linear-search": "algorithms/searching/linear-search/",
    ".binary-search": "algorithms/searching/binary-search/",
    ".even-sum": "algorithms/arrays/even-sum/",
    ".odd-sum": "algorithms/arrays/odd-sum/",
    ".reverse-array": "algorithms/arrays/reverse-array/",
    ".palindrome": "algorithms/string/palindrome/",
    ".factorial": "algorithms/math/factorial/",
    ".fibonacci": "algorithms/math/fibonacci/",
    ".vowel-conssonent": "algorithms/strings/vowel_conssonenet/"
};
Object.entries(navButtons).forEach(([selector, url]) => {
    const btn = document.querySelector(selector);
    if (btn) {
        btn.addEventListener("click", function () {
            window.location.href = url;
        });
    }
});
const searchBox = document.querySelector(".search");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const algorithms = [
    {
        name: "Sum of Array Elements",
        keywords: "sum array total addition",
        url: "algorithms/arrays/total-sum/"
    },
    {
        name: "Find Maximum Element",
        keywords: "max maximum largest biggest",
        url: "algorithms/arrays/find-maximum/"
    },
    {
        name: "Find Minimum Element",
        keywords: "min minimum smallest lowest",
        url: "algorithms/arrays/find-minimum/"
    },
    {
        name: "Sum of Even Numbers",
        keywords: "even sum",
        url: "algorithms/arrays/even-sum/"
    },
    {
        name: "Sum of Odd Numbers",
        keywords: "odd sum",
        url: "algorithms/arrays/odd-sum/"
    },
    {
        name: "Reverse Array",
        keywords: "reverse",
        url: "algorithms/arrays/reverse-array/"
    },
    {
        name: "Add Element",
        keywords: "insert add",
        url: "algorithms/arrays/add-element/"
    },
    {
        name: "Delete Element",
        keywords: "delete remove",
        url: "algorithms/arrays/delect-element/"
    },
    {
        name: "Linear Search",
        keywords: "linear search find",
        url: "algorithms/searching/linear-search/"
    },
    {
        name: "Binary Search",
        keywords: "binary search find",
        url: "algorithms/searching/binary-search/"
    },
    {
        name: "Fibonacci",
        keywords: "fib fibonacci series sequence",
        url: "algorithms/mathematics/fibonachi/"
    },
    {
        name: "Palindrome",
        keywords: "palindrome string",
        url: "algorithms/strings/Palindrome/"
    },
    {
        name: "Vowel Conssonent",
        keywords: "vowel conssonent",
        url: "algorithms/strings/vowel_conssonenet/"
    },
    {
        name: "Create Linked List",
        keywords: "create linked list",
        url: "algorithms/linked-lists/createlist/"
    },
    {
        name: "Delete Linked List",
        keywords: "delete linked list",
        url: "algorithms/linked-lists/delete/"
    },
    {
        name: "Insert Linked List",
        keywords: "insert linked list",
        url: "algorithms/linked-lists/insert/"
    },
    {
        name: "Reverse Linked List",
        keywords: "reverse linked list",
        url: "algorithms/linked-lists/reverse/"
    },
    {
        name: "Search Linked List",
        keywords: "search linked list",
        url: "algorithms/linked-lists/searching/"
    },
    {
        name: "Push Stack",
        keywords: "push stack",
        url: "algorithms/stack/push/"
    },
    {
        name: "Pop Stack",
        keywords: "pop stack",
        url: "algorithms/stack/pop/"
    },
    {
        name: "Empty Full Stack",
        keywords: "empty full stack",
        url: "algorithms/stack/empty-full/"
    },
    {
        name: "Top Stack",
        keywords: "top stack",
        url: "algorithms/stack/top/"
    },
    {
        name: "Stack from Array",
        keywords: "stack from array",
        url: "algorithms/stack/stack-from-array/" 
    },
    {
        name: "Stack from Linklist",
        keywords: "stack from linklist",
        url: "algorithms/stack/stack-from-linklist/"
    },
    {
        name: "Bubble Sort",
        keywords: "bubble sort",
        url: "algorithms/sorting/bubble-sort/"
    }
];
const resultsBox = document.createElement("div");
resultsBox.className = "search-results";
searchBox.appendChild(resultsBox);
function getRootPath() {
    return location.pathname.includes("/algorithms/")
        ? "../../../"
        : "./";
}
function searchAlgorithms() {
    const query = searchInput.value.trim().toLowerCase();
    resultsBox.innerHTML = "";
    if (query === "") return;
    const matches = algorithms.filter(algorithm => {
        const text = algorithm.name + " " + algorithm.keywords;
        return text.toLowerCase().includes(query);
    });
    if (matches.length === 0) {
        resultsBox.innerHTML =
            "<p class='no-results'>No algorithms found.</p>";
        return;
    }
    matches.forEach(algorithm => {
        const result = document.createElement("div");
        result.className = "search-item";
        result.textContent = algorithm.name;
        result.addEventListener("click", () => {
            window.location.href = getRootPath() + algorithm.url;
        });
        resultsBox.appendChild(result);
    });
}
searchInput.addEventListener("input", searchAlgorithms);
searchButton.addEventListener("click", () => {
    const firstResult = resultsBox.querySelector(".search-item");
    if (firstResult) firstResult.click();
});
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const firstResult = resultsBox.querySelector(".search-item");
        if (firstResult) firstResult.click();
    }
});
document.addEventListener("click", (event) => {
    if (!searchBox.contains(event.target)) {
        resultsBox.innerHTML = "";
    }
});
const menu = document.querySelector(".menu");
if (menu) {
    menu.addEventListener("click", function (e) {
        e.stopPropagation();
        menu.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target)) {
            menu.classList.remove("open");
        }
    });
    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => menu.classList.remove("open"));
    });
}