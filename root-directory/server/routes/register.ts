export default defineEventHandler(async (event) => {
    // Clear the current user session
        await clearUserSession(event);

        // Store the request body in a storage
        const storage = useStorage('data');

        // Read the body of the request
        const { name, email, password } = await readBody(event);
    
        const existingUser = await storage.getItem(email);
        // If the user already exists, return an error
        if (existingUser) {
            throw createError({
                statusCode: 400,
                message: 'User already exists'
            });
        }
    
        const user = {
            name,
            email,
            createdAt: new Date(),
        }
        
        // Store the user object and hashed password in kv storage
        // key is email
        // value is user object & hashed password 
        await storage.setItem(email, {
            ...user,
            password: await hashPassword(password)
        })

        // Set the user session
        return await setUserSession(event, {
            user,
            loggedInAt: new Date()
        });
})