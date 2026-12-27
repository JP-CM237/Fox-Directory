const directories = [
    {
        title: "The Human Mind",
        category: "Science",
        description: "Explore fascinating ideas about how humans think, learn and remember.",
        icon: "🧠",
        link: "directories/human-mind.html"
    },
    {
        title: "A Topic Yet To Come",
        category: "Coming Soon",
        description: "Another interesting subject waiting to be explored.",
        icon: "🌱",
        link: "#"
    }
];


const directoryGrid = document.getElementById("directoryGrid");


directories.forEach(directory => {
    const card = document.createElement("article");

    card.classList.add("directory-card");

    card.innerHTML = `
        <div class="card-icon">${directory.icon}</div>
        <p class="card-category">${directory.category}</p>
        <h3>${directory.title}</h3>
        <p>${directory.description}</p>
        <a href="${directory.link}">Explore directory →</a>
    `;

    directoryGrid.appendChild(card);
});
