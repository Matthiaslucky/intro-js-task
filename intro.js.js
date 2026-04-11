// dev-profile.js
const devProfile = {
    firstName: "Mathias",
    lastName: "Ugwoke",
    age: 34,
    favoriteLanguage: "JavaScript",
    status: "Software Engineering Student",

    show() {
        console.log("================================");
        console.log(Developer: ${this.firstName} ${this.lastName});
        console.log(Age:       ${this.age});
        console.log(Expertise: ${this.favoriteLanguage});
        console.log(Status:    ${this.status});
        console.log("================================");
    }
};

devProfile.show();