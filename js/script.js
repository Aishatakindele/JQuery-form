$(document).ready(function() {
    $("#user-form").submit(function(e) {
        e.preventDefault();

        let firstname = $("#first-name").val();
        let lastname = $("#last-name").val();
        let email = $("#email").val();
        let address =$("#address").val();
        let gender =$("#gender").val();

        //Concatenation

        let fullname = firstname + " " + lastname;

        $("#output").text(fullname);
        $("#email-output").text(email);
        $("#address-output").text(address);
        $("#gender-output").text(gender);
    })
})