<template>
    <div class="w-full bg-slate-50 min-h-screen">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="relative z-20 bg-blue-500 shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo -->
                <div class="w-52">
                    <img class="w-full h-auto object-contain" src="../assets/logo.png" alt="RoomRental">
                </div>

                <!-- Center Navigation -->
                <div class="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">

                    <button @click="$router.push('/')"
                        class="text-white text-lg cursor-pointer hover:text-blue-200 hover:underline underline-offset-8 transition">
                        Home
                    </button>

                    <button @click="$router.push('/about')"
                        class="text-white text-lg cursor-pointer hover:text-blue-200 hover:underline underline-offset-8 transition">
                        About
                    </button>

                    <button @click="$router.push('/contact')"
                        class="text-white text-lg cursor-pointer hover:text-blue-200 hover:underline underline-offset-8 transition">
                        Contact
                    </button>

                </div>

            </div>
        </nav>

        <!-- ================= DASHBOARD LAYOUT ================= -->
        <section class="min-h-screen bg-slate-50 flex flex-col md:flex-row">

            <!-- Sidebar -->
            <aside class="w-full md:w-60 bg-white border-r border-slate-200 p-5 flex flex-col shrink-0">

                <div class="mb-8">
                    <h1 class="text-2xl font-bold text-blue-950">
                        Tenant's Dashboard
                    </h1>
                    <p class="text-xs text-slate-400 mt-1">
                        Manage your rental journey
                    </p>
                </div>

                <!-- Navigation -->
                <nav class="space-y-2">

                    <a href="/tenant"
                        class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <span>⌂</span>
                        Dashboard
                    </a>

                    <a href="/tenant-favourite"
                        class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <span>♡</span>
                        Favourites
                    </a>

                    <a href="/tenant-profile"
                        class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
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
            <main class="flex-1 min-w-0 p-5 md:p-8">

                <!-- Page Header -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div>
                        <h1 class="text-2xl md:text-3xl font-bold text-blue-950">
                            My Profile
                        </h1>

                        <p class="text-slate-500 mt-2">
                            View your personal and student information.
                        </p>
                    </div>

                    

                </div>

                <!-- ================= PROFILE CARD ================= -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <!-- Profile Header -->
                    <div class="bg-blue-50 p-6 flex flex-col sm:flex-row items-center gap-5">

                        <div
                            class="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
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
                                Tenant
                            </span>
                        </div>

                    </div>

                    <!-- Edit Profile Form -->
                    <form class="p-6 md:p-8">

                        <!-- Personal Information -->
                        <div class="mb-9">

                            <h3 class="text-lg font-bold text-blue-950 mb-6">
                                Personal Information
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <!-- Name -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Full Name
                                    </label>

                                    <input type="text" value="John Doe"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Email -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Email Address
                                    </label>

                                    <input type="email" value="johndoe@gmail.com"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Phone Number -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Phone Number
                                    </label>

                                    <input type="text" value="01712345678"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Gender -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Gender
                                    </label>

                                    <select
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                        <option value="">Select Gender</option>
                                        <option value="male" selected>Male</option>
                                        <option value="female">Female</option>
                                        <option value="others">Others</option>
                                    </select>
                                </div>

                                <!-- NID Number -->
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        NID Number
                                    </label>

                                    <input type="text" value="1234567890123" placeholder="Enter your NID number"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Profile Picture -->
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Profile Picture
                                    </label>

                                    <input type="file" accept="image/*"
                                        class="w-full text-sm text-slate-600 border border-slate-300 rounded-lg p-3 file:mr-3 file:px-4 file:py-2 file:border-0 file:rounded-md file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200">
                                </div>

                            </div>

                        </div>

                        <!-- Student Information -->
                        <div class="border-t border-slate-200 pt-8 mb-8">

                            <h3 class="text-lg font-bold text-blue-950 mb-6">
                                Student Information
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <!-- University Name -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        University Name
                                    </label>

                                    <input type="text" value="North South University"
                                        placeholder="Enter university name"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Student ID -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Student ID Number
                                    </label>

                                    <input type="text" value="NSU123456" placeholder="Enter student ID"
                                        class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                                </div>

                                <!-- Student ID Photo -->
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Student ID Card Photo
                                    </label>

                                    <input type="file" accept="image/*"
                                        class="w-full text-sm text-slate-600 border border-slate-300 rounded-lg p-3 file:mr-3 file:px-4 file:py-2 file:border-0 file:rounded-md file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200">

                                    <p class="text-xs text-slate-400 mt-2">
                                        Upload a clear image of your student ID card.
                                    </p>
                                </div>

                            </div>

                        </div>

                        <!-- Account Information -->
                        <div class="border-t border-slate-200 pt-8 mb-8">

                            <h3 class="text-lg font-bold text-blue-950 mb-6">
                                Account Information
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <!-- Role -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-700 mb-2">
                                        Account Role
                                    </label>

                                    <input type="text" value="Tenant" disabled
                                        class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none bg-slate-100 text-slate-500 cursor-not-allowed">
                                </div>

                            </div>

                        </div>

                        <!-- Action Buttons -->
                        <div class="border-t border-slate-200 pt-6 flex flex-col-reverse sm:flex-row justify-end gap-3">

                            <button type="cancel"
                            @click="$router.push('/tenant-profile')"
                                class="px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-100 transition">
                                Cancel
                            </button>

                            <button type="submit" @click="$router.push('/tenant-profile')"
                                class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                                Save Changes
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </section>

    </div>

    <FooterSlide />

</template>

<script>

import FooterSlide from './FooterSlide.vue';
export default {
    name: "EditTenant",
    components: {
        FooterSlide
    }
};
</script>
