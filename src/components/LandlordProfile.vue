<template>
    <div class="w-full bg-slate-50">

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




    </div>




    <section class="min-h-screen bg-slate-50 flex flex-col md:flex-row">

        <!-- Sidebar -->
        <aside class="w-full md:w-60 bg-white border-r border-slate-200 p-5 flex flex-col">

            <!-- Logo -->
            <div class="mb-8">
                <h1 class="text-2xl font-bold text-blue-950">
                    Landlord's Dashboard
                </h1>
            </div>

            <!-- Navigation -->
            <nav class="space-y-2">

                <a href="/landlord"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                    <span>⌂</span>
                    Dashboard
                </a>

                <a href="/listing"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                    <span>▣</span>
                    My Listings
                </a>


                <a href="/landlord-profile"
                    class=" flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white font-medium">
                    <span>♟</span>
                    Profile
                </a>

                <a href="/"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                    <span>⇥</span>
                    Logout
                </a>

            </nav>
        </aside>


        <!-- Main Content -->
        <main class="flex-1 p-5 md:p-8 min-w-0">

            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div>
                    <h2 class="text-2xl font-bold text-blue-950">
                        Welcome, Landlord!
                    </h2>
                    <p class="text-sm text-slate-500 mt-1">
                        View your account information and personal details.
                    </p>
                </div>

                <button
                        @click="$router.push('/edit-landlord')"
                        class="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition duration-300"
                    >
                        <i class="fas fa-edit"></i>
                        Edit Profile
                    </button>

            </div>

            <!-- Profile Card -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">

                <!-- Profile Header -->
                <div class="bg-blue-50 p-6 flex flex-col sm:flex-row items-center gap-5">

                    <div
                        class="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold">
                        J
                    </div>

                    <div class="text-center sm:text-left">
                        <h3 class="text-xl font-bold text-blue-950">
                            John Doe
                        </h3>

                        <p class="text-slate-500 text-sm mt-1">
                            johndoe@gmail.com
                        </p>

                        <span
                            class="inline-block mt-3 px-4 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                            Landlord
                        </span>
                    </div>

                </div>

                <!-- Personal Information -->
                <div class="p-6 md:p-8">

                    <h3 class="text-lg font-bold text-blue-950 mb-6">
                        Personal Information
                    </h3>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <!-- Name -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-600 mb-2">
                                Full Name
                            </label>

                            <div class="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                John Doe
                            </div>
                        </div>

                        <!-- Email -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-600 mb-2">
                                Email Address
                            </label>

                            <div class="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                johndoe@gmail.com
                            </div>
                        </div>

                        <!-- Phone Number -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-600 mb-2">
                                Phone Number
                            </label>

                            <div class="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                01712345678
                            </div>
                        </div>

                        <!-- Role -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-600 mb-2">
                                Account Role
                            </label>

                            <div class="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                Landlord
                            </div>
                        </div>

                        

                    </div>

                </div>

                <!-- Account Status -->
                <div
                    class="border-t border-slate-200 px-6 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                    <div>
                        <p class="text-sm font-semibold text-slate-700">
                            Account Status
                        </p>
                        <p class="text-xs text-slate-500 mt-1">
                            Your landlord account is currently active.
                        </p>
                    </div>

                    <span class="px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full w-fit">
                        Active
                    </span>

                </div>

            </div>

        </main>

    </section>

    <FooterSlide />


</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "LandlordProfile",
    components: {
        FooterSlide
    }
};  
</script>