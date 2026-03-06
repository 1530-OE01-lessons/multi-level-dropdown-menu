//Here, we're looking for something in our HTML document. The thing we're looking for is any element with a class of .toggle-btn, andwhen we find it, we're putting it ina little storage container to access later, called 'toggleButtons'.

// The reason we're doing this here, right at the very top, is that our script only has to search for the document once. This speeds up performance. 

const toggleButtons = document.querySelectorAll(".toggle-btn");

//we're now assigning a behaviour to each .toggle-btn that we found.
toggleButtons.forEach((toggleButtons) => {
    //On this line, we're going to add an event listener. This tells the toggle buttons to wait for or to anticipate something. In this case we're telling to wait for a user-driven event called a click-event. 
    toggleButtons.addEventListener("click", function (event) {
        //this line restricts the behaviour to only this one single toggle button that being pressed (to prevent bubbling up).
        event.stopImmediatePropagation();
        //this line is where the magic happens. We're adding and removing a class called .expanded to the .toggle-btn's next sibling element.
        this.nextElementSibling.classList.toggle("expanded");
    });
});