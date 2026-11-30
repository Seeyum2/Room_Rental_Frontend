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
                        class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white font-medium">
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

                    <!-- Edit Button -->
                    <button @click="$router.push('/edit-tenant')"
                        class="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition duration-300">
                        <i class="fas fa-edit"></i>
                        Edit Profile
                    </button>

                </div>

                <!-- Profile Card -->
                <div
                    class="max-w-8xl shadow-xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                    <!-- Profile Header -->
                    <div class="bg-blue-50 p-6 md:p-8 flex flex-col sm:flex-row items-center gap-5">

                        <div
                            class="w-28 h-28 rounded-full border-4 border-white shadow-md overflow-hidden bg-slate-200">
                            <img src="../assets/profile.jpg" alt="Profile Picture" class="w-full h-full object-cover">
                        </div>

                        <div class="text-center sm:text-left">
                            <h2 class="text-2xl font-bold text-blue-950">
                                John Doe
                            </h2>

                            <p class="text-slate-500 mt-1">
                                johndoe@gmail.com
                            </p>

                            <span
                                class="inline-block mt-3 px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                                Tenant
                            </span>
                        </div>

                    </div>

                    <!-- Profile Information -->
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

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    John Doe
                                </div>
                            </div>

                            <!-- Phone -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    Phone Number
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    01712345678
                                </div>
                            </div>

                            <!-- Email -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    Email Address
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    johndoe@gmail.com
                                </div>
                            </div>

                            <!-- Gender -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    Gender
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    Male
                                </div>
                            </div>

                            <!-- NID -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    NID Number
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    1234567890123
                                </div>
                            </div>

                            <!-- University -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    University Name
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    North South University
                                </div>
                            </div>

                            <!-- Student ID -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    Student ID Number
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                                    NSU123456
                                </div>
                            </div>

                            <!-- Role -->
                            <div>
                                <label class="block text-sm font-semibold text-slate-600 mb-2">
                                    Role
                                </label>

                                <div
                                    class="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-lg text-slate-500">
                                    Tenant
                                </div>
                            </div>

                        </div>

                        <!-- Documents -->
                        <div class="mt-10">

                            <h3 class="text-lg font-bold text-blue-950 mb-6">
                                Uploaded Documents
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">



                                <!-- Student ID Photo -->
                                <div>
                                    <label class="block text-sm font-semibold text-slate-600 mb-3">
                                        Student ID Card
                                    </label>

                                    <div class="border border-slate-200 rounded-xl p-4 bg-slate-50">
                                        <img src="../assets/student-id.png" alt="Student ID Card"
                                            class="w-full h-48 object-contain rounded-lg">
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>

            </main>

        </section>

    </div>

    <FooterSlide />
</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "TenantProfile",
    components: {
        FooterSlide
    }
};
</script>
