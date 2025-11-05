const body = document.querySelector("body"),
      modeToggle = body.querySelector(".mode-toggle");
      sidebar = body.querySelector("nav");
      sidebarToggle = body.querySelector(".sidebar-toggle");

let getMode = localStorage.getItem("mode");
if(getMode && getMode ==="dark"){
    body.classList.toggle("dark");
}

let getStatus = localStorage.getItem("status");
if(getStatus && getStatus ==="close"){
    sidebar.classList.toggle("close");
}

modeToggle.addEventListener("click", () =>{
    body.classList.toggle("dark");
    if(body.classList.contains("dark")){
        localStorage.setItem("mode", "dark");
    }else{
        localStorage.setItem("mode", "light");
    }
});

sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("close");
    if(sidebar.classList.contains("close")){
        localStorage.setItem("status", "close");
    }else{
        localStorage.setItem("status", "open");
    }
})


    // Function to fetch profile data from the backend
    async function fetchProfileData(userId) {
        try {
            const response = await fetch(`http://localhost:5000/get-profile/${userId}`);
            const data = await response.json();
            
            // Check if the data exists
            if (data) {
                // Populate the data into HTML elements
                document.getElementById('names').innerHTML = data.fullName;
                document.getElementById('emails').innerHTML = data.email;
                document.getElementById('joined').innerHTML = new Date(data.createdAt).toLocaleDateString();
                document.getElementById('dob').innerHTML = new Date(data.birthDate).toLocaleDateString();
                document.getElementById('country').innerHTML = data.address ? data.address.country : 'Not Available';
            }
        } catch (error) {
            console.error('Error fetching profile data:', error);
        }
    }

    // Assume that we have the userId available here (e.g., from the session or URL)
    const userId = 'user_id_example';  // Replace this with the actual userId
    fetchProfileData(userId);  // Call the function to fetch and display data


