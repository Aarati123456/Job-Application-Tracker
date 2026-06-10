const jobForm = document.getElementById("jobForm");
const applicationList = document.getElementById("applicationList");

const applications = JSON.parse(localStorage.getItem("applications")) || [];

displayApplications();

function loadCompaniesFromAPI() {
    const sampleCompanies = [
        {
            name: "Tech Solutions Nepal",
            position: "Frontend Developer",
            status: "Applied",
            note: "Submitted resume through company website."
        },
        {
            name: "Everest IT Services",
            position: "Backend Developer",
            status: "Interview",
            note: "Technical interview scheduled for Friday."
        },
        {
            name: "Himalayan Software Pvt. Ltd.",
            position: "Full Stack Developer",
            status: "Applied",
            note: "Waiting for HR response."
        },
        {
            name: "Digital Gurkha",
            position: "UI/UX Designer",
            status: "Rejected",
            note: "Position filled by another candidate."
        },
        {
            name: "CloudTech Nepal",
            position: "Junior Web Developer",
            status: "Offer Received",
            note: "Received offer letter and reviewing terms."
        }
    ];

    const applicationsList = document.getElementById("applications-list");

    sampleCompanies.forEach(company => {
        const card = document.createElement("div");
        card.classList.add("application-card");

        card.innerHTML = `
            <h3>${company.name}</h3>
            <p><strong>Position:</strong> ${company.position}</p>
            <p><strong>Status:</strong> ${company.status}</p>
            <p><strong>Note:</strong> ${company.note}</p>
            <button onclick="this.parentElement.remove()">Delete</button>
        `;

        applicationsList.appendChild(card);
    });
}

jobForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const company = document.getElementById("company").value;
    const position = document.getElementById("position").value;
    const status = document.getElementById("status").value;
    const notes = document.getElementById("notes").value;

    const application = {
        company,
        position,
        status,
        notes
    };

    applications.push(application);

    localStorage.setItem("applications", JSON.stringify(applications));

    displayApplications();

    jobForm.reset();
});

function displayApplications() {
    applicationList.innerHTML = "";

    applications.forEach((app, index) => {
        applicationList.innerHTML += `
            <div class="job-card">
                <h3>${app.company}</h3>
                <p><strong>Position:</strong> ${app.position}</p>
                <p><strong>Status:</strong> ${app.status}</p>
                <p><strong>Notes:</strong> ${app.notes}</p>

                <button class="delete-btn"
                    onclick="deleteApplication(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function deleteApplication(index) {
    applications.splice(index, 1);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    displayApplications();
}