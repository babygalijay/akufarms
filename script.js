<script.js>
            const products = [
               "Eggs", "Broilers", "Pigs", "Curry Spice", "Jollof Spice", 
               "Aphrodisiac Tea", "ImmuniTea", "Fish", "Goat Meat", "All Purpose Spice"
           ];
           
           function searchFunction() {
               let query = document.getElementById("searchBar").value.toLowerCase();
               let resultsList = document.getElementById("searchResults");
               resultsList.innerHTML = ""; // Clear previous results
           
               if (query.length > 0) {
                   let filtered = products.filter(item => item.toLowerCase().includes(query));
           
                   if (filtered.length > 0) {
                       filtered.forEach(item => {
                           let li = document.createElement("li");
                           li.textContent = item;
                           resultsList.appendChild(li);
                       });
                   } else {
                       let li = document.createElement("li");
                       li.textContent = "No results found.";
                       resultsList.appendChild(li);
                   }
               }
           }
             </script.js>