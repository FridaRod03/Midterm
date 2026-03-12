// NOTE: You may use the sample user in the data/user.json file to test your code before your hit the API. 
// Write your code below.
// Add a JS event handler so that when the "Next Profile" button is clicked, it fetches a new random user profile from the API and updates the profile section with the new user's information.
//

//The api returns a JSON object with a "results" array containing user profiles. Each profile has properties like "name", "email", "location", and "dob". You can access these properties to update the profile section of your webpage accordingly.
//use the data from the API to update the profile section of your webpage. For example, you can set the text content of the name, email, location, and age elements to display the new user's information.
//Create an element on the fly using JS that displays the label "Mobile" followed by the user's cell phone numer returned by the API


//use the user's gender to color the page bacckgrund
document.getElementById('next-btn').addEventListener('click', function() {
    fetch('https://randomuser.me/api/')
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            document.getElementById('name').textContent = `${user.name.first} ${user.name.last}`;
            document.getElementById('email').textContent = user.email;
            document.getElementById('location').textContent = `${user.location.city}, ${user.location.state}`;
            document.getElementById('age').textContent = user.dob.age;

            // Create a new element for the mobile number
            const mobileLabel = document.createElement('strong');
            mobileLabel.textContent = 'Mobile: ';
            const mobileNumber = document.createElement('span');
            mobileNumber.textContent = user.cell;
            document.getElementById('profile').appendChild(mobileLabel);
            document.getElementById('profile').appendChild(mobileNumber);

            // Use the user's gender to color the page background
            if (user.gender === 'male') {
                document.body.style.backgroundColor = 'steelblue';
            } else {
                document.body.style.backgroundColor = 'rebeccapurple';
            }
        });
});
