async function fetchProductData() {
    // Fetch the resource and get a Response (status, headers, body stream)
    const response = await fetch("data/products.json");
    // Parse the response object to JSON
    const data = await response.json();
    // Verify the code is working by logging the data to the console
    console.log(data);

    
    console.log(`Type: ${response.type}`); // e.g. "basic", "cors", "opaque", "opaqueredirect"
    console.log(`Status: ${response.status}`); // e.g. 200
    console.log(`OK: ${response.ok}`); // true or false
    console.log(`URL: ${response.url}`); // the final URL (may differ if redirected)
    console.log(`Content-Type: ${response.headers.get('Content-Type')}`);

    
}

// Call the function to run the fetch request
fetchProductData();

