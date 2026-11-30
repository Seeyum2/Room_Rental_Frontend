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
                    class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white font-medium">
                    <span>▣</span>
                    My Listings
                </a>


                <a href="/landlord-profile"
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
        <main class="flex-1 p-5 md:p-8 min-w-0">

            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div>
                    <h2 class="text-2xl font-bold text-blue-950">
                        Welcome, Landlord!
                    </h2>

                    <p class="text-sm text-slate-500 mt-1">
                        Manage your property listings
                    </p>
                </div>

                <button @click="$router.push('/add-listing')"
                    class="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white px-5 py-3 rounded-lg font-medium shadow-sm">
                    + Add New Listing
                </button>

            </div>





            <!-- My recent Listings -->
            <div class="mb-5 flex items-center justify-between">

                <h2 class="text-xl font-bold text-blue-950">
                    Your Listings
                </h2>



            </div>


            <!-- Listing Card -->


            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 mt-4">

                <div class="flex flex-col sm:flex-row sm:items-center gap-4">

                    <!-- Property Image -->
                    <a href="/view-listing">
                        <img src="../assets/properties/property1.jpg" alt="Modern apartment"
                            class="w-full sm:w-28 h-24 object-cover rounded-lg" />
                    </a>

                    <!-- Property Details -->
                    <a href="/view-listing" class="flex-1">
                        <div>
                            <h3 class="font-bold text-blue-950">
                                2 Bed Shared Room
                            </h3>

                            <p class="text-sm text-slate-500 mt-1">
                                North South University
                            </p>
                        </div>
                    </a>

                    <!-- Right Side: Status and Actions -->
                    <div class="sm:ml-auto flex items-end gap-3">

                        <!-- Status -->
                        <div>
                            <span class="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-lg">
                                Active
                            </span>
                        </div>

                        <!-- Action Buttons -->
                        <div class="flex items-center gap-3 sm:ml-4">

                            <button class="p-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                            @click="$router.push('/edit-listing')"
                                title="Edit Listing">
                                ✎
                            </button>

                            <button class="p-2.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition"
                                title="Delete Listing">
                                ♜
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Second Listing Card -->

            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 mt-4">

                <div class="flex flex-col sm:flex-row sm:items-center gap-4">

                    <!-- Property Image -->
                    <a href="/view-listing">
                        <img src="../assets/properties/property2.jpg" alt="Modern apartment"
                            class="w-full sm:w-28 h-24 object-cover rounded-lg" />
                    </a>

                    <!-- Property Details -->
                    <a href="/view-listing" class="flex-1">
                        <div>
                            <h3 class="font-bold text-blue-950">
                                Modern 3 Bed Apartment
                            </h3>

                            <p class="text-sm text-slate-500 mt-1">
                                Bashundhara R/A, Dhaka
                            </p>
                        </div>
                    </a>

                    <!-- Right Side: Status and Actions -->
                    <div class="sm:ml-auto flex items-end gap-3">

                        <!-- Status -->
                        <div>
                            <span class="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-lg">
                                Active
                            </span>
                        </div>

                        <!-- Action Buttons -->
                        <div class="flex items-center gap-3 sm:ml-4">

                            <button class="p-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                @click="$router.push('/edit-listing')"
                                title="Edit Listing">
                                ✎
                            </button>

                            <button class="p-2.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition"
                                title="Delete Listing">
                                ♜
                            </button>

                        </div>

                    </div>

                </div>

            </div>


        </main>

    </section>

    <FooterSlide />


</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "ListingPage",
    components: {
        FooterSlide
    }
};  
</script>