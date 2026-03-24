# ITE-5425 Angular Assignment

## What This Is
This is my Angular web app built for the ITE-5425 course. 
The app has three pages — a home page, a page that pulls 
data from a public API, and a feedback form. I built it 
using Angular 21 with standalone components and the new 
control flow syntax (@if, @for).

## Pages

**Home** — Simple landing page that introduces the app and 
has two buttons to navigate to the other pages.

**API Data** — Pulls post data from JSONPlaceholder 
(a free public REST API) and displays them in a card grid. 
Uses Angular's HttpClient inside a service to make the 
GET request.

**Feedback** — A reactive form where users can fill out 
their name, email, subject, and a message. Every field 
has validation — for example the email field checks for 
proper format and the message needs to be at least 
10 characters. Errors show up right under the field 
as you interact with it.

## Tech Stack
- Angular 21
- TypeScript
- RxJS (for handling HTTP observables)
- Angular Router (client-side navigation)
- Angular Reactive Forms
- JSONPlaceholder API (https://jsonplaceholder.typicode.com)

## How to Run It

You'll need Node.js and Angular CLI installed first.

```bash
git clone https://github.com/RajkamalSingh2002/angular-assignment
cd angular-assignment
npm install
ng serve
