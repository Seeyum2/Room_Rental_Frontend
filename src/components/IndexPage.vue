<template>
    <div class="w-full bg-slate-50 min-h-screen">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="fixed  z-20 bg-transparent shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo: Left -->
                <div class="w-52">
                    <img class="w-full h-auto object-contain" src="../assets/logo.png" alt="RoomRental">
                </div>

                <!-- Center Navigation -->
                <div class="hidden md:flex items-center gap-10">
                    <button @click="$router.push('/')"
                        class="text-white text-lg hover:shadow-xl cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        Home
                    </button>

                    <button @click="$router.push('/about')"
                        class="text-white text-lg hover:shadow-xl cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        About
                    </button>

                    <button @click="$router.push('/contact')"
                        class="text-white text-lg hover:shadow-xl cursor-pointer hover:text-blue-600 hover:underline underline-offset-8 transition">
                        Contact
                    </button>
                </div>

                <!-- Login and Signup: Right -->
                <div class="flex items-center gap-3 ">
                    <button @click="$router.push('/log-in')"
                        class="bg-white text-blue-600 border cursor-pointer border-blue-600 hover:shadow-xl px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white hover:scale-105 transition-all duration-300">
                        LogIn
                    </button>

                    <button @click="$router.push('/register')"
                        class="bg-blue-600 text-white px-5 py-2 cursor-pointer hover:shadow-xl rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300">
                        Sign Up
                    </button>
                </div>

            </div>
        </nav>


        <!-- ================= BANNER SECTION ================= -->
        <section class="relative w-full">

            <!-- Banner Image -->
            <img class="w-full h-[480px] object-cover" src="../assets/banner/latestBanner.png" alt="Dhaka City">

            <!-- Dark Overlay for Better Text Contrast -->
            <div class="absolute inset-0 bg-gradient-to-r
                from-blue-950/70 via-blue-900/35 to-blue-950/10">
            </div>

            <!-- Banner Content -->
            <div class="absolute inset-0 z-10 flex flex-col
    items-start justify-center gap-5
    pl-8 md:pl-20 lg:pl-28 pr-5">

                <!-- Welcome Text -->
                <h3 class="text-sky-300 text-lg md:text-2xl
        font-semibold tracking-widest text-left">
                    WELCOME TO ROOMRENTAL
                </h3>

                <!-- Main Heading -->
                <h1 class="text-white text-3xl md:text-5xl
        font-bold text-left">
                    FIND YOUR <span class="text-blue-400">PERFECT</span> HOME
                </h1>

                <!-- Description -->
                <p class="text-white text-base md:text-lg
        text-left max-w-2xl">
                    Discover comfortable and affordable rental
                    homes for bachelors.
                </p>

                <!-- Search Bar -->
                <div class="w-full max-w-3xl bg-white p-3
        rounded-xl shadow-xl">

                    <div class="flex items-center gap-3">

                        <input type="text" placeholder="Enter location, area or property name..." class="flex-1 min-w-0 outline-none px-4 py-3
                text-slate-700 placeholder:text-slate-400
                bg-transparent">

                        <button class="bg-blue-600 text-white
                px-6 md:px-8 py-3 rounded-lg
                cursor-pointer font-medium
                hover:bg-blue-700 hover:scale-105
                transition-all duration-300 hover:shadow-xl">
                            Search
                        </button>

                    </div>
                </div>

            </div>
        </section>


        <!-- ================= POPULAR LISTINGS ================= -->
        <section class="max-w-8xl mx-auto mt-12 px-6 pb-12">

            <!-- Section Heading -->
            <div class="text-center mb-10">

                <h1 class="text-3xl md:text-4xl
                    font-bold text-blue-950">
                    Discover Popular Listings
                </h1>

                <p class="text-slate-600 mt-3 text-base">
                    Explore comfortable and affordable places
                    to make your next home.
                </p>

            </div>

            <!-- Property Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2
                lg:grid-cols-5 gap-6">

                <!-- Property 1 -->
                <a href="/property">
                    <div class="bg-white border border-slate-200
    rounded-xl shadow-sm overflow-hidden
    hover:shadow-xl hover:-translate-y-1
    transition-all duration-300 cursor-pointer">

                        <!-- Property Image -->

                        <div class="h-48 overflow-hidden">
                            <img src="../assets/properties/property1.jpg" alt="Property Image"
                                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                        </div>

                        <div class="p-5">

                            <h2 class="text-xl font-semibold text-blue-950 mb-3">
                                Property 1
                            </h2>

                            <p class="text-slate-600">
                                Description of Property 1.
                            </p>
                        </div>


                    </div>
                </a>


                <!-- Property 2 -->
                <a href="/property">
                    <div class="bg-white border border-slate-200
                    rounded-xl shadow-sm overflow-hidden
                    hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300 cursor-pointer">

                        <div class="h-48 overflow-hidden">
                            <img src="../assets/properties/property2.jpg" alt="Property Image"
                                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                        </div>

                        <div class="p-5">
                            <h2 class="text-xl font-semibold
                            text-blue-950 mb-3">
                                Property 2
                            </h2>

                            <p class="text-slate-600">
                                Description of Property 2.
                            </p>
                        </div>

                    </div>
                </a>


                <!-- Property 3 -->
                <a href="/property">
                    <div class="bg-white border border-slate-200
                    rounded-xl shadow-sm overflow-hidden
                    hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300 cursor-pointer">

                        <div class="h-48 overflow-hidden">
                            <img src="../assets/properties/property3.jpg" alt="Property Image"
                                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                        </div>

                        <div class="p-5">
                            <h2 class="text-xl font-semibold
                            text-blue-950 mb-3">
                                Property 3
                            </h2>

                            <p class="text-slate-600">
                                Description of Property 3.
                            </p>
                        </div>

                    </div>
                </a>


                <!-- Property 4 -->
                <a href="/property">
                    <div class="bg-white border border-slate-200
                    rounded-xl shadow-sm overflow-hidden
                    hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300 cursor-pointer">

                        <div class="h-48 overflow-hidden">
                            <img src="../assets/properties/property4.jpg" alt="Property Image"
                                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                        </div>

                        <div class="p-5">
                            <h2 class="text-xl font-semibold
                            text-blue-950 mb-3">
                                Property 4
                            </h2>

                            <p class="text-slate-600">
                                Description of Property 4.
                            </p>
                        </div>

                    </div>
                </a>

                <!-- Property 5 -->
                <a href="/property">
                    <div class="bg-white border border-slate-200
                    rounded-xl shadow-sm overflow-hidden
                    hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300 cursor-pointer">

                        <div class="h-48 overflow-hidden">
                            <img src="../assets/properties/property5.jpeg" alt="Property Image"
                                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                        </div>
                        <div class="p-5">
                            <h2 class="text-xl font-semibold
                            text-blue-950 mb-3">
                                Property 5
                            </h2>

                            <p class="text-slate-600">
                                Description of Property 5.
                            </p>
                        </div>

                    </div>
                </a>

            </div>
        </section>

        <!-- ================= FOOTER ================= -->
        
        <FooterSlide />

    </div>
</template>


<script>
import FooterSlide from "./FooterSlide.vue";

export default {
    name: "IndexPage",
    components: {
        FooterSlide
    }
}
</script>
