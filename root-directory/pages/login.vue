<script setup lang="ts">
const { loggedIn, session, user, fetch, clear } = useUserSession();
const formValues = ref({
    email: "",
    password: ""
})

const handleSubmit = async (formValues: { email: string, password: string }) => {
    try {
        await $fetch('login', {
            method: "POST",
            body: formValues
        })
        // Fetch user session after login
        await fetch();
        // Redirect to home page after successful login
        await navigateTo('/dashboard')
    } catch(err) {
        console.log(err)
    }
}
</script>
<template>
    <section class="p-4">
        <h1 class="mb-4">A simple login page</h1>

        <form @submit.prevent="handleSubmit(formValues)" class="border p-4">
            <h2 class="mb-4">Login</h2>
            <input type="text" v-model="formValues.email" class="p-2 border border-[#dedede] mb-2 mr-4 rounded-sm" placeholder="Enter your Email">
            <input type="password" v-model="formValues.password" class="p-2 border border-[#dedede] mb-2 rounded-sm" placeholder="Password">
            <button @click="handleSubmit(formValues)" class="p-2 bg-[#202020] text-white block">Submit</button>
        </form>
    </section>
</template>