import React from "react";

function RecipientRegistration() {
    return (
        <div>
            <h2>Recipient Registration</h2>
            <form>
                <label>Name: <input type="text" /></label><br />
                <label>Required Organ: <input type="text" /></label><br />
                <label>Urgency Level: <input type="number" /></label><br />
                <button type="submit">Register Recipient</button>
            </form>
        </div>
    );
}

export default RecipientRegistration;
