document.addEventListener("DOMContentLoaded", () => {

    const facultyCards = document.querySelectorAll(".faculty-card");
    const facultySearch = document.getElementById("facultySearch");
    const departmentFilter = document.getElementById("departmentFilter");
    const facultyCount = document.getElementById("facultyCount");
    const noResults = document.getElementById("noResults");

    function filterFaculty() {

        const searchValue = facultySearch.value.toLowerCase().trim();
        const selectedDepartment = departmentFilter.value;

        let visibleCount = 0;

        facultyCards.forEach(card => {

            const cardText = card.textContent.toLowerCase();
            const cardDepartment = card.dataset.department;

            const matchesSearch = cardText.includes(searchValue);

            const matchesDepartment =
                selectedDepartment === "all" ||
                cardDepartment === selectedDepartment;

            if (matchesSearch && matchesDepartment) {
                card.style.display = "";
                visibleCount++;
            } else {
                card.style.display = "none";
            }

        });

        facultyCount.textContent =
            `${visibleCount} Faculty ${visibleCount === 1 ? "Member" : "Members"}`;

        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }

    facultySearch.addEventListener("input", filterFaculty);
    departmentFilter.addEventListener("change", filterFaculty);

    filterFaculty();

});