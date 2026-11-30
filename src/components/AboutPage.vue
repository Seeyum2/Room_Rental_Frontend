
<template>
    <div class="w-full bg-slate-50 min-h-screen">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="relative z-20 bg-blue-500 shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo -->
                <div class="w-52">
                    <img
                        class="w-full h-auto object-contain"
                        src="../assets/logo.png"
                        alt="Roomrental"
                    >
                </div>

                <!-- Center Navigation -->
                <div class="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">

                    <button
                        @click="$router.push('/')"
                        class="text-white text-lg cursor-pointer hover:text-blue-100 hover:underline underline-offset-8 transition"
                    >
                        Home
                    </button>

                    <button
                        @click="$router.push('/about')"
                        class="text-white text-lg cursor-pointer hover:text-blue-100 hover:underline underline-offset-8 transition"
                    >
                        About
                    </button>

                    <button
                        @click="$router.push('/contact')"
                        class="text-white text-lg cursor-pointer hover:text-blue-100 hover:underline underline-offset-8 transition"
                    >
                        Contact
                    </button>

                </div>

                

            </div>
        </nav>


        <!-- ================= HERO SECTION ================= -->
        <section class="relative bg-blue-950 overflow-hidden">

            <div class="absolute inset-0 opacity-20">
                <div class="absolute w-96 h-96 bg-blue-400 rounded-full blur-3xl -top-40 -right-20"></div>
                <div class="absolute w-80 h-80 bg-cyan-400 rounded-full blur-3xl -bottom-40 -left-20"></div>
            </div>

            <div class="relative max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">

                <span class="inline-block px-5 py-2 rounded-full bg-blue-800 text-blue-100 text-sm font-semibold mb-6">
                    ABOUT ROOMRENTAL
                </span>

                <h1 class="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                    Finding Your Perfect
                    <span class="text-blue-400">Room</span>
                    Starts Here.
                </h1>

                <p class="text-blue-100 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
                    RoomRental makes finding comfortable, affordable, and
                    reliable rental accommodation easier for students and
                    working professionals.
                </p>

                <div class="mt-9 flex flex-col sm:flex-row justify-center gap-4">

                    <button
                        @click="$router.push('/search')"
                        class="px-8 py-3.5 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition shadow-lg"
                    >
                        Explore Properties
                    </button>

                    <button
                        @click="$router.push('/contact')"
                        class="px-8 py-3.5 border border-blue-200 text-white rounded-lg font-semibold hover:bg-white hover:text-blue-950 transition"
                    >
                        Contact Us
                    </button>

                </div>

            </div>
        </section>


        <!-- ================= INTRODUCTION SECTION ================= -->
        <section class="max-w-7xl mx-auto px-6 py-20">

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                <!-- Image -->
                <div class="relative">

                    <div class="rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src="../assets/banner/residential.jpeg"
                            alt="Residential accommodation"
                            class="w-full h-80 md:h-[430px] object-cover"
                        >
                    </div>

                    <div class="absolute -bottom-7 -right-3 md:-right-7 bg-white rounded-xl shadow-xl p-5 md:p-7">
                        <h3 class="text-3xl font-bold text-blue-600">100%</h3>
                        <p class="text-sm text-slate-500 mt-1">
                            Focused on better living
                        </p>
                    </div>

                </div>

                <!-- Content -->
                <div class="pt-6 lg:pt-0">

                    <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">
                        Who We Are
                    </span>

                    <h2 class="text-3xl md:text-4xl font-bold text-blue-950 mt-4 mb-6 leading-tight">
                        Making Rental Living
                        <span class="text-blue-600">Simple and Convenient</span>
                    </h2>

                    <p class="text-slate-600 leading-8 mb-5">
                        Finding the right place to live can be challenging.
                        Students and working professionals often struggle to
                        find suitable accommodation that matches their budget,
                        location, and lifestyle.
                    </p>

                    <p class="text-slate-600 leading-8 mb-7">
                        RoomRental is designed to make that journey easier.
                        Our platform connects tenants with landlords and helps
                        them discover rental properties through a convenient
                        and user-friendly experience.
                    </p>

                    <div class="space-y-4">

                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <i class="fas fa-check"></i>
                            </div>
                            <p class="text-slate-700 font-medium">
                                Easy property discovery
                            </p>
                        </div>

                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <i class="fas fa-check"></i>
                            </div>
                            <p class="text-slate-700 font-medium">
                                Convenient tenant and landlord connection
                            </p>
                        </div>

                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <i class="fas fa-check"></i>
                            </div>
                            <p class="text-slate-700 font-medium">
                                Accommodation options for different needs
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>


        <!-- ================= MISSION & VISION ================= -->
        <section class="bg-blue-50 py-20">

            <div class="max-w-7xl mx-auto px-6">

                <div class="text-center mb-14">

                    <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">
                        Our Purpose
                    </span>

                    <h2 class="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                        What Drives Us
                    </h2>

                    <p class="text-slate-500 mt-4 max-w-2xl mx-auto">
                        We believe finding a place to call home should be
                        simple, convenient, and stress-free.
                    </p>

                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <!-- Mission -->
                    <div class="bg-white rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-lg transition duration-300">

                        <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
                            <i class="fas fa-bullseye"></i>
                        </div>

                        <h3 class="text-2xl font-bold text-blue-950 mb-4">
                            Our Mission
                        </h3>

                        <p class="text-slate-600 leading-8">
                            Our mission is to simplify the rental accommodation
                            process by providing an accessible platform where
                            tenants can discover suitable properties and
                            landlords can connect with potential tenants.
                        </p>

                    </div>

                    <!-- Vision -->
                    <div class="bg-white rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-lg transition duration-300">

                        <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
                            <i class="fas fa-eye"></i>
                        </div>

                        <h3 class="text-2xl font-bold text-blue-950 mb-4">
                            Our Vision
                        </h3>

                        <p class="text-slate-600 leading-8">
                            Our vision is to build a trusted rental community
                            where finding accommodation and managing property
                            listings becomes easier through technology and
                            meaningful connections.
                        </p>

                    </div>

                </div>

            </div>
        </section>


        <!-- ================= WHY CHOOSE US ================= -->
        <section class="max-w-7xl mx-auto px-6 py-20">

            <div class="text-center mb-14">

                <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">
                    Why RoomRental
                </span>

                <h2 class="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                    Why Choose Us?
                </h2>

                <p class="text-slate-500 mt-4 max-w-2xl mx-auto">
                    Everything you need to make your rental journey easier
                    and more convenient.
                </p>

            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                <!-- Card 1 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-search"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        Easy Property Search
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Discover rental properties based on your preferred
                        location.
                    </p>

                </div>

                <!-- Card 2 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-handshake"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        Direct Connections
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Create meaningful connections between landlords and
                        tenants through one convenient platform.
                    </p>

                </div>

                <!-- Card 3 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-wallet"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        Budget Friendly
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Explore accommodation options that suit different
                        budgets and personal preferences.
                    </p>

                </div>

                <!-- Card 4 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-heart"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        Save Your Favourites
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Keep track of properties you like and revisit your
                        preferred accommodation options easily.
                    </p>

                </div>

                <!-- Card 5 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-user-shield"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        User Friendly Platform
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Enjoy a simple and organized experience designed
                        around the needs of tenants and landlords.
                    </p>

                </div>

                <!-- Card 6 -->
                <div class="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

                    <div class="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">
                        <i class="fas fa-house-user"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-3">
                        Better Living Experience
                    </h3>

                    <p class="text-slate-500 leading-7">
                        Find accommodation that fits your lifestyle, whether
                        you are a student or a bachelor working professional.
                    </p>

                </div>

            </div>
        </section>


        <!-- ================= CALL TO ACTION ================= -->
        <section class="px-6 pb-20">

            <div class="max-w-7xl mx-auto bg-blue-600 rounded-3xl px-6 py-14 md:py-16 text-center relative overflow-hidden">

                <div class="absolute w-64 h-64 bg-blue-400 rounded-full opacity-30 -top-28 -left-20"></div>
                <div class="absolute w-72 h-72 bg-blue-800 rounded-full opacity-30 -bottom-40 -right-20"></div>

                <div class="relative">

                    <h2 class="text-3xl md:text-4xl font-bold text-white mb-5">
                        Ready to Find Your Perfect Place?
                    </h2>

                    <p class="text-blue-100 max-w-2xl mx-auto leading-7 mb-8">
                        Start exploring rental properties today and take
                        the next step toward finding a place that feels like home.
                    </p>

                    <button
                        @click="$router.push('/search')"
                        class="bg-white text-blue-600 px-9 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition shadow-lg"
                    >
                        Find Your Home
                        <i class="fas fa-arrow-right ml-2"></i>
                    </button>

                </div>

            </div>

        </section>


        <!-- ================= FOOTER ================= -->
        <FooterSlide />

    </div>
</template>

<script>
import FooterSlide from "./FooterSlide.vue";

export default {
    name: "AboutPage",
    components: {
        FooterSlide
    }
};
</script>
