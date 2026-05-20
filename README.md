# Lab 2: Server to Server Communication

This project creates an Express server that communicates with an external API. The server has an endpoint that fetches a random fun fact from the Useless Facts API and returns it in a JSON format.

## Technologies Used

- Node.js
- Express
- Axios


## Author 

Kwadwo Danso


## Reflection

- Reflection Questions
1. Why was it important to re-format the data?

It was important to re-format the data because the external API returns extra information that the client does not need. Sending only the fact keeps the response clean, simple, and easier for the client to use.

2. Why send a generic error message?

A generic error message is safer because it prevents internal error details from being exposed to the client. The server can log the real error for debugging while sending the client a simple message.

3. How could this support another language?

If the external API supported language query parameters, the server could add a language value to the request URL, accept a query from the client like /api/fun-fact?language=de.
