
<template>
    <div class="w-full bg-slate-50 min-h-screen">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="relative z-20 bg-blue-500 shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo -->
                <div class="w-52">
                    <img class="w-full h-auto object-contain"
                        src="../assets/logo.png" alt="RoomRental">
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

                <!-- Tenant Account -->
                <div class="flex items-center gap-3">
                    <div class="hidden sm:block text-right">
                        <p class="text-white font-semibold text-sm">John Doe</p>
                        <p class="text-blue-100 text-xs">Tenant Account</p>
                    </div>

                    <div @click="$router.push('/tenant-profile')" class="w-11 h-11 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold text-lg">
                        J
                    </div>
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
                        class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white font-medium">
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

            <!-- ================= MAIN CONTENT ================= -->
            <main class="flex-1 min-w-0 p-5 md:p-8">

                <!-- Welcome Header -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-blue-950">
                            Welcome Back, John!
                        </h2>
                        <p class="text-slate-500 mt-2">
                            Find a comfortable place that feels like home.
                        </p>
                    </div>

                    <!-- <button @click="$router.push('/search')"
                        class="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm">
                        + save preferences
                    </button> -->

                </div>

                

                <!-- Dashboard Statistics -->
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-9">

                    <!-- Available Properties -->
                    <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-slate-500 font-medium">
                                    Available Properties
                                </p>
                                <h3 class="text-3xl font-bold text-blue-950 mt-2">
                                    120+
                                </h3>
                            </div>

                            <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                                🏠
                            </div>
                        </div>
                        <p class="text-xs text-green-600 mt-4">
                            Explore available rental listings
                        </p>
                    </div>

                    <!-- Favourite Properties -->
                    <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-slate-500 font-medium">
                                    Favourite Properties
                                </p>
                                <h3 class="text-3xl font-bold text-blue-950 mt-2">
                                    08
                                </h3>
                            </div>

                            <div class="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-2xl">
                                ♡
                            </div>
                        </div>
                        <p class="text-xs text-slate-500 mt-4">
                            Properties saved to your favourites
                        </p>
                    </div>

                    <!-- Profile Status -->
                    <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-slate-500 font-medium">
                                    Profile Status
                                </p>
                                <h3 class="text-2xl font-bold text-green-600 mt-2">
                                    Completed
                                </h3>
                            </div>

                            <div class="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
                                ✓
                            </div>
                        </div>
                        <p class="text-xs text-slate-500 mt-4">
                            Your tenant profile is ready
                        </p>
                    </div>

                </div>

               

                <!-- Recently Viewed -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">

                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                        <div>
                            <h2 class="text-xl font-bold text-blue-950">
                                Recently Viewed
                            </h2>
                            <p class="text-sm text-slate-500 mt-1">
                                Continue exploring properties you checked earlier.
                            </p>
                        </div>

                        <button @click="$router.push('/home-page')"
                            class="text-sm font-semibold text-blue-600 hover:text-blue-800">
                            Browse More →
                        </button>
                    </div>

                    <div class="flex flex-col sm:flex-row items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition">

                        <img src="../assets/properties/property1.jpg"
                            alt="Recently viewed apartment"
                            class="w-full sm:w-28 h-24 object-cover rounded-lg">

                        <div class="flex-1 w-full">
                            <h3 class="font-bold text-blue-950">
                                Modern Shared Apartment
                            </h3>
                            <p class="text-sm text-slate-500 mt-1">
                                Bashundhara R/A, Dhaka
                            </p>
                            <p class="text-sm font-bold text-blue-600 mt-2">
                                ৳15,000 / month
                            </p>
                        </div>

                        <button @click="$router.push('/property')"
                            class="w-full sm:w-auto px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                            View Again
                        </button>

                    </div>

                </div>

                <!-- Help Section -->
                <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5">

                    <div>
                        <h3 class="text-lg font-bold text-blue-950">
                            Need Help Finding a Room?
                        </h3>
                        <p class="text-sm text-slate-600 mt-2">
                            Have questions? Contact our support team for assistance.
                        </p>
                    </div>

                    <button @click="$router.push('/contact')"
                        class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition whitespace-nowrap">
                        Contact Support
                    </button>

                </div>

            </main>

        </section>

    </div>

    <FooterSlide />
</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "TenantPage",
    components: {
        FooterSlide
    }
};
</script>
