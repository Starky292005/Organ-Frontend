import React from "react";

function DonorRegistration() {
    return (
        <div>
            <h2>Donor Registration</h2>
            <form>
                <label>Name: <input type="text" /></label><br />
                <label>Age: <input type="number" /></label><br />
                <label>Blood Type: <input type="text" /></label><br />
                <button type="submit">Register Donor</button>
            </form>
        </div>
    );
}

export default DonorRegistration;
