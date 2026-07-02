// A weather station in LAUTECH is experiencing issues with its temperature recording system. The system needs to categorise temperatures as 'Cold' (below 19°C), 'Warm' (20°C to 28°C), or 'Hot' (above 28°C). Write an algorithm that categorizes the temperature based on these criteria.

function checkTemp() {
    let temp = Number(temperature.value);
    // alert(temp)
    if (temperature.value == "") {
        result.innerHTML = "Input cannot be empty";
    } else {
        if (temp < 19) {
            result.innerHTML = "Weather is Cold";
        } else if (temp >= 19 && temp <= 28) {
            result.innerHTML = "Weather is Warm";
        } else {
            result.innerHTML = "Weather is Hot";
        }
    }
}

// A delivery company in Aroje is facing complaints about incorrect package sorting due to the use of mixed uppercase and lowercase addresses. You have been employed to develop an algorithm that ensures all address labels are transformed to lowercase before processing. Write a function to solve this issue.

function checkName() {
    // alert('aefrs')

    let userName = String(Name.value).toLowerCase();
    if (Name.value != '') {
        nameResult.innerHTML = userName;
    } else {
        nameResult.innerHTML = 'Fill the input';
    }
}

// A grocery store in Taki wants to reward customers who shop for an even number of items. You have been hired to write an algorithm that checks if the number of items in a customer’s cart is even and returns a discount if true.

function discountCheck() {
    let items = Number(numOfItems.value);

    if (numOfItems.value != "") {
        if (items % 2 == 0) {
            discountResult.innerHTML = "You have been discounted";
        } else {
            discountResult.innerHTML = "You have no discount";
        }
    } else {
        discountResult.innerHTML = "Fill the input";
    }
}

// A university in Katangua requires a minimum JAMB score for different courses. Write a function that takes a student's JAMB score and course choice, then returns if they are eligible:
// Medicine: 280 and above
// Engineering: 250 and above
// Sciences: 220 and above
// Arts: 200 and above

function eliCheck() {
    // alert('ecbi')
    let userCourse = String(course.value).toLowerCase();
    let score = Number(jambScore.value);

    if (course.value != "" && jambScore.value != "") {
        if (score >= 0 && score <= 400) {
            if (userCourse == "medicine") {
                if (score >= 280) {
                    eligibility.innerHTML = "You are eligible";
                } else {
                    eligibility.innerHTML = "You are not eligible";
                }
            } else if (userCourse == "engineering") {
                if (score >= 250) {
                    eligibility.innerHTML = "You are eligible";
                } else {
                    eligibility.innerHTML = "You are not eligible";
                }
            } else if (userCourse == "sciences") {
                if (score >= 220) {
                    eligibility.innerHTML = "You are eligible";
                } else {
                    eligibility.innerHTML = "You are not eligible";
                }
            } else if (userCourse == "arts") {
                if (score >= 200) {
                    eligibility.innerHTML = "You are eligible";
                } else {
                    eligibility.innerHTML = "You are not eligible";
                }
            } else {
                eligibility.innerHTML = "Invalid Course";
            }
        } else {
            eligibility.innerHTML = "Invalid Score";
        }
    } else {
        eligibility.innerHTML = "Input cannot be empty";
    }
}

// A supermarket in Port Harcourt offers discounts based on purchase amount. Write a function that calculates the final price after a discount:
// Below ₦5,000: No discount
// ₦5,000 - ₦10,000: 5% discount
// ₦10,001 - ₦20,000: 10% discount
// Above ₦20,000: 15% discount

function checkDiscount() {
    // alert('working')

    let amount = Number(purchaseAmount.value);
    if (purchaseAmount.value !== "") {
        if (amount > 0 && amount < 5000) {
            showInfo.innerHTML = `<p style='color:blue;'>You have no discount. Your final price is $${amount}</p>`;
        } else if (amount >= 5000 && amount <= 10000) {
            showInfo.innerHTML = `<p style='color:blue;'>You have a 5% discount. Your final price is $${
                amount - 0.05 * amount
            }</p>`;
        } else if (amount >= 1001 && amount < 20000) {
            showInfo.innerHTML = `<p style='color:blue;'>You have a 10% discount. Your final price is $${
                amount - 0.1 * amount
            }</p>`;
        } else if (amount > 20000) {
            showInfo.innerHTML = `<p style='color:blue;'>You have a 15% discount. Your final price is $${
                amount - 0.15 * amount
            }</p>`;
        } else {
            showInfo.innerHTML = `Invalid Price`;
        }
    } else {
        showInfo.innerHTML = `<p style='color:red;'>Fill the input</p>`;
    }
}

// An airline in Kano needs an algorithm to determine if a passenger’s luggage is overweight. The algorithm should take the luggage weight as input and return 'Underweight', 'Allowed', or 'Overweight' based on the weight limits (under 20kg is 'Underweight', 20-30kg is 'Allowed', above 30kg is 'Overweight').

function checkWeight() {
    let weight = Number(luggageWeight.value);
    if (luggageWeight.value != "") {
        if (weight > 0 && weight < 20) {
            weightInfo.innerHTML = `<p style='color:purple;'>Your luggage is underweight</p>`;
        } else if (weight >= 20 && weight <= 30) {
            weightInfo.innerHTML = `<p style='color:green;'>Your luggage weight is allowed</p>`;
        } else if (weight > 30) {
            weightInfo.innerHTML = `<p style='color:gray;'>Your luggage is overweight</p>`;
        } else {
            weightInfo.innerHTML = `<p style='color:red;'>Invalid weight!!!</p>`;
        }
    } else {
        weightInfo.innerHTML = `<p style='color:red;'>Fill in the input</p>`;
    }
}

// A school in Ado-Ekiti found that students submit essays with multiple spaces between words, making it hard for teachers to grade them. You have been hired to write an algorithm that removes extra spaces from essays while keeping only one space between words.

function checkEssay() {
    let essay = String(studentEssay.value);

    console.log(essay);
}

// Obafemi Awolowo University is building a student portal where only emails ending with "@oauife.edu.ng" are allowed for registration. Write a function that checks if an email address ends with the correct domain and returns true or false.

function checkEmail() {
    let email = String(studentMail.value).endsWith("@oauife.edu.ng");
    if (studentMail.value != "") {
        if (email === true) {
            emailInfo.innerHTML = "True email";
        } else {
            emailInfo.innerHTML = "False email";
            console.log("no");
        }
    } else {
                emailInfo.innerHTML = `<p>Fill in the  input</p>`
    }
}

// A gaming company in Abuja has noticed players creating usernames with spaces and special characters, which causes issues in their database. You have been tasked to write a function that validates usernames by ensuring they contain only letters, numbers, and underscores.

function checkUsername() {
    let playerName = String(username.value).toLowerCase(). 
    console.log(playerName);

    // if (playerName === true) {
    //     console.log('object');
    // } else {
    //     console.log('no');
    // }
}