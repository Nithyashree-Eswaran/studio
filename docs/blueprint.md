# **App Name**: MiniBookMyShow

## Core Features:

- User Authentication: Allows users to sign up and log in to the application to book tickets.
- City Selection: Users can select a city to view available movies and theatres.
- Movie and Theatre Browsing: Display movies available in the selected city, with theatres and show timings.
- Seat Selection and Locking: Display a seat layout and allow users to select available seats. Use Redis to lock seats temporarily and prevent double booking through atomic checks.
- Mock Payment: Simulate a payment process with success/failure outcomes. Booking confirmation proceeds only upon payment success.
- Booking Confirmation: Display booking details, including booking ID, movie, theatre, show time, and seats booked.
- Concurrency Handling: Use Redis locking to prevent race conditions when multiple users try to book the same seat. This uses Redis as a tool to provide an atomic check and lock during the booking process.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) to create a sense of trust and sophistication in the ticketing process.
- Background color: Very light gray (#F5F5F5), nearly white, to ensure a clean and modern interface. Its low saturation provides a neutral backdrop that does not compete with other UI elements.
- Accent color: A complementary shade of deep purple (#7E57C2), a sophisticated hue to guide focus to interactive elements and key actions without overpowering the indigo (#3F51B5).
- Font: 'Inter', a sans-serif font, for both headlines and body text to provide a modern and readable user experience.
- Simple, clear icons for seat selection, movie categories, and other interactive elements to enhance usability.
- Use a grid-based layout for clear content organization, making it easy for users to browse movies, theatres, and showtimes.
- Subtle transitions and animations on button hover states and during navigation to provide feedback and enhance the interactive experience.