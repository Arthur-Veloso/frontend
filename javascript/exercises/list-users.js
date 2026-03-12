async function fetchUserData() {
    // Fetch the resource and get a Response (status, headers, body stream)
    const response = await fetch("data/products.json");
    // Parse the response object to JSON
    const data = await response.json();
    // Verify the code is working by logging the data to the console
    console.log(data);
}

// Call the function to run the fetch request
fetchUserData();