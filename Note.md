# Minimal Note

There are four pages in this directory::

- [1] Index - (Unprotected)
- [2] Login - (Unprotected)
- [1] Register - (Unprotected)
- [1] Dashboard - (Protected)

##

- In the server folder we have an api & routes dir, the logic of our auth is in the routes directory. 
- [https://nitro.build/guide/routing] - learn how to do file based routing with nitro.

- We define event handlers for our server routes or api and we can also append http method like "test.get.ts" to define specific request method.

# Register
- In our register routes which is register.ts, we used some server utils provideed by nuxt auth utils [https://nuxt.com/modules/auth-utils#quick-setup]
- We cleared the session if it exist
- We use built in kv storage for nitro [https://nitro.build/guide/storage]
- We then read thebody of the event, plus you can destructure what you are recieving as event. the readBody is a util provided by H3
- Check if user exist, we throw an error if true, else we create a user object and add properties as needed, you can also add more properties like "Role: Admin | User". dpending on the type of app you are building.
- Store the user object and hashed password in kv storage
- Finally set the user session

# Login

- Defined event handler in login.post.ts
- Initialize ths storage instance using useStorage('data'), which allows access to the KV storage under the data namespace. This is where user data like email and hashed passwords are stored.
- Read the body of the event, destructre the incoming event object { email, password }
- Check if it exits in storage(email).
- If it doesent exist throw an error, or you can direct the user to register
- Verify the password against a hashed password, nuxt auth utils provides the verifyPassword() function
- Throw an error if password is invalid
- Lastly create the user session if password is valid