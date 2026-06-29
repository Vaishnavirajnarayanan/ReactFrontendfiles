import React, { useState } from 'react';

function SignUp(){
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [dob, setDob] = useState('');

    const handleLogin = () => {

        // Check if any field is empty
        if (!name || !phone || !email || !password || !confirmPassword || !dob) {
            alert("All fields are required.");
            return;
        }

        // Phone number validation
        if (phone.length !== 10 || !/^\d+$/.test(phone)) {
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        // Password validation
        const passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,15}$/;

        if (!passwordPattern.test(password)) {
            alert("Password must be 8-15 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
            return;
        }

        // Confirm password validation
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        alert("Registration Successful!");
    };

    return (
        <div style={{background:"violet",height: "100vh",textAlign:"center",marginTop:"100px"}}>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />

            <input
                type="text"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />
            <br />

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />

            <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <br />

            <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
            />
            <br />

            <button onClick={handleLogin}>
                Register
            </button>
        </div>
    );
};
export default SignUp;