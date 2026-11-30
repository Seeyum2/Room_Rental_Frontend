<template>
    <div class="w-full bg-slate-50 min-h-screen">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="relative z-20 bg-blue-500 shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo: Left -->
                <div class="w-52">
                    <img class="w-full h-auto object-contain" src="../assets/logo.png" alt="RoomRental">
                </div>

                <!-- Center Navigation -->
                <div class="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                    <button @click="$router.push('/')"
                        class="text-white text-lg cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        Home
                    </button>

                    <button @click="$router.push('/about')"
                        class="text-white text-lg cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        About
                    </button>

                    <button @click="$router.push('/contact')"
                        class="text-white text-lg cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        Contact
                    </button>
                </div>



            </div>
        </nav>


        <!-- ================= REGISTRATION FORM ================= -->
        <section class="relative w-full min-h-[calc(100vh-80px)]">

            <div class="w-full min-h-[calc(100vh-80px)] flex items-center justify-center gap-8 px-10">

                <!-- Left Side: Image -->
                <div class="w-1/2 flex items-center justify-center">
                    <img class="w-full object-contain" src="../assets/register.png" alt="">
                </div>

                <!-- Right Side: Login Form -->
                <div class="w-1/2 mt-10 min-h-[calc(100vh-80px)] flex items-center justify-center">

                    <div class="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-xl border border-blue-100">

                        <!-- Heading -->
                        <div class="text-center mb-8">
                            <h1 class="text-3xl font-bold text-blue-950">
                                Sign Up
                            </h1>
                            <p class="text-slate-500 mt-2">
                                Join us to find your perfect home.
                            </p>
                        </div>

                        <form @submit.prevent="register" class="space-y-5">

                            <!-- Name -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Full Name
                                </label>

                                <input type="name" v-model="name" placeholder="Enter your full name"
                                    class="w-full px-4 py-3 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                    required>
                            </div>

                            <!-- Email -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Email Address
                                </label>

                                <input type="email" v-model="email" placeholder="Enter your email"
                                    class="w-full px-4 py-3 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                    required>
                            </div>

                            <!-- Phone Number -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Phone Number
                                </label>

                                <input type="phone" v-model="phone" placeholder="Enter your phone number"
                                    class="w-full px-4 py-3 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                    required>
                            </div>

                            <!-- Role -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Role
                                </label>

                                <select v-model="role" placeholder="Enter your role"
                                    class="w-full px-4 py-3 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition bg-white"
                                    required>
                                    <option value="" disabled>Select your role</option>
                                    <option value="tenant">Tenant</option>
                                    <option value="landlord">Landlord</option>
                                </select>
                            </div>

                            <!-- Password -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Password
                                </label>

                                <div class="relative">
                                    <input :type="showPassword ? 'text' : 'password'" v-model="password"
                                        placeholder="Enter your password"
                                        class="w-full px-4 py-3 pr-12 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                        required>

                                    <button type="button" @click="showPassword = !showPassword"
                                        class="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700">
                                        <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Confirm Password -->
                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Confirm Password
                                </label>

                                <div class="relative">
                                    <input :type="showConfirmPassword ? 'text' : 'password'" v-model="confirmPassword"
                                        placeholder="Confirm your password"
                                        class="w-full px-4 py-3 pr-12 border border-blue-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                        required>

                                    <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                                        class="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700">
                                        <i
                                            :class="showConfirmPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                                    </button>
                                </div>
                            </div>



                            <!-- Login Button -->
                            <button type="submit"
                                class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 hover:shadow-lg transition duration-300 cursor-pointer">
                                Sign Up
                            </button>

                        </form>

                        <div class="text-center mt-7">
                            <p class="text-slate-600">
                                Already have an account?
                                <a href="/log-in"
                                    class="text-blue-600 font-semibold hover:text-blue-800 hover:underline">
                                    Log In
                                </a>
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </section>


    </div>
</template>

<script>
export default {
    name: 'LoginPage',

    data() {
        return {
            email: '',
            password: '',
            role: '',
            name: '',
            confirmPassword: '',
            showPassword: false,
            showConfirmPassword: false
        };
    },

    methods: {
        register() {

            // Check if passwords match
            if (this.password !== this.confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            this.$router.push('/');

            // Continue registration
            // Your Laravel API request goes here

            console.log('Registration successful');
        }
    }

};
</script>