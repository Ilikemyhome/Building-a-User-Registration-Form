# Building a User Registration Form

This project is a high‑performance user registration form built using React Hook Form. It demonstrates modern form handling techniques such as uncontrolled inputs, real‑time validation, draft caching, and async submission workflows.

The form includes:

Full Name

Email

Password

Confirm Password

Role selection

Terms & Conditions checkbox

It also features auto‑focus, localStorage draft saving, and a simulated API delay on submission.

## Getting Started
Install dependencies:
npm install

Run the development server:

npm run dev
Open the URL shown in your terminal (usually http://localhost:5173).

## Features Overview
React Hook Form Integration  
All fields use register() for optimal performance and minimal re-renders.

Validation Rules

Full Name: required, minimum 3 characters

Email: required, must match email regex

Password: required, minimum 8 characters, must include uppercase, lowercase, and number

Confirm Password: must match password

Role: must select a valid option

Terms: must be checked

Auto-Focus  
The Full Name field automatically focuses when the component mounts.

LocalStorage Draft Saving  
All user input is saved automatically using watch().
Refreshing the page restores the saved draft.

Async Submission  
A 2‑second simulated API delay shows a loading state.
After submission, the form resets and the draft is cleared.

### Normal Test Cases
Normal Case 1 — Successful Submission  
A user fills out every field correctly and clicks Register.
The button changes to “Submitting…”, a 2‑second delay occurs, and the form resets to empty values. The saved draft is cleared.

Normal Case 2 — Draft Restores on Reload  
A user types into the form, refreshes the page, and all previously entered values reappear automatically from localStorage.

Normal Case 3 — Reset After Submit  
After a valid submission, all fields return to their default empty state and the localStorage draft is removed.

### Edge Test Cases
Edge Case 1 — Password Mismatch  
The user enters two different passwords.
The form displays “Passwords do not match” and the Register button remains disabled.

Edge Case 2 — Terms Not Accepted  
The user fills out everything correctly but does not check the Terms & Conditions box.
The form displays an error and does not allow submission.

Edge Case 3 — Invalid Email Formats  
The user enters values like abc, abc@, or abc@xyz.
The form shows an “Invalid email address” error and prevents submission.

