export default defineEventHandler(async (event) => {

    // Initialize the storage API
    const storage = useStorage('data');

    // Read the body of the request
    const { email, password } = await readBody(event);

    // check if the email is in kv storage
    const user = await storage.getItem(email)

    // if false, throw an error
    if (!user) {
        return createError({
            statusCode: 400,
            statusMessage: "Please check your email & password"
        })
    }
    // verify password
    const isPasswordValid = await verifyPassword(user?.password || "", password)
    if(!isPasswordValid) {
        return createError({
            statusCode: 400,
            statusMessage: "Password is invalid"
        })
    }

    delete user.password;
    await setUserSession(event, {
        user,
        loggedInAt: new Date()
    });

    return await getUserSession(event);
})