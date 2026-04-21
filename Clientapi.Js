// JavaScript source code
//function ContactLoad() {

//    alert("This is Onload event of Form");

//}

//function ContactSave() {

//    alert("This is save event of form");
//}

//function EmailOnChange() {
//    alert("This is OnChange event of email attribute");
//}

function DisplayHelloWorld(executionContext) {

    var formContext = executionContext.getFromContext();
    var firstName = formContext.getAttribute("firstname").getValue();
    alert("Hello World " + firstName);

}

/// Converting function to namespace notation

var sdk = window.sdk || {};
(
    function () {
        this.formOnLoad = function (executionContext) {

            var formContext = executionContext.getFromContext();
            var firstName = formContext.getAttribute("firstname").getValue();
            alert("Hello World " + firstName);
        }
    }

).call(sdk);
