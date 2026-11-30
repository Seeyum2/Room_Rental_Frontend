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
                    class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition ">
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
        <!-- <main class="flex-1 p-5 md:p-8 min-w-0">



            Header 
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div>
                    <h2 class="text-2xl font-bold text-blue-950">
                        View Listing Details!
                    </h2>


                </div>



            </div>



           

        </main> -->



        <!-- Main Content -->
        <main class="flex-1 p-5 md:p-8 min-w-0">

            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div>
                    <h2 class="text-2xl font-bold text-blue-950">
                        View Listing Details!
                    </h2>
                    <p class="text-sm text-slate-500 mt-1">
                        Complete information about your property listing.
                    </p>
                </div>

                <button @click="$router.push('/listing')"
                    class="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    ← Back to Listings
                </button>

            </div>


            <!-- Listing Details Card -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <!-- Property Images -->
                <div class="p-5 md:p-7">

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <!-- Main Image -->
                        <div class="md:col-span-2">
                            <img src="../assets/properties/property1.jpg" alt="Main Property Image"
                                class="w-full h-64 md:h-96 object-cover rounded-xl">
                        </div>

                        <!-- Other Images -->
                        <div class="grid grid-cols-2 md:grid-cols-1 gap-4">

                            <img src="../assets/properties/property2.jpg" alt="Property Image 2"
                                class="w-full h-32 md:h-[184px] object-cover rounded-xl">

                            <img src="../assets/properties/property3.jpg" alt="Property Image 3"
                                class="w-full h-32 md:h-[184px] object-cover rounded-xl">

                        </div>

                    </div>

                </div>


                <!-- Title and Rent -->
                <div class="px-5 md:px-7 pb-6 border-b border-slate-200">

                    <div class="flex flex-col sm:flex-row justify-between gap-4">

                        <div>

                            <div class="flex items-center gap-3 mb-3">

                                <span class="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    Apartment
                                </span>

                                <span
                                    class="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    Active
                                </span>

                            </div>

                            <h1 class="text-2xl md:text-3xl font-bold text-blue-950">
                                Modern 2 Bed Shared Apartment
                            </h1>

                            <p class="text-slate-500 mt-2">
                                📍 Bashundhara R/A, Dhaka
                            </p>

                        </div>

                        <div class="sm:text-right">

                            <p class="text-sm text-slate-500">
                                Monthly Rent
                            </p>

                            <h2 class="text-3xl font-bold text-blue-700">
                                ৳15,000
                            </h2>

                            <p class="text-sm text-slate-500">
                                Per Month
                            </p>

                        </div>

                    </div>

                </div>


                <!-- Property Overview -->
                <div class="p-5 md:p-7 border-b border-slate-200">

                    <h2 class="text-xl font-bold text-blue-950 mb-5">
                        Property Overview
                    </h2>

                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

                        <div class="bg-slate-50 rounded-xl p-4 text-center">
                            <div class="text-2xl mb-2">🛏️</div>
                            <h3 class="text-xl font-bold text-blue-950">2</h3>
                            <p class="text-sm text-slate-500">Bedrooms</p>
                        </div>

                        <div class="bg-slate-50 rounded-xl p-4 text-center">
                            <div class="text-2xl mb-2">🚿</div>
                            <h3 class="text-xl font-bold text-blue-950">2</h3>
                            <p class="text-sm text-slate-500">Bathrooms</p>
                        </div>

                        <div class="bg-slate-50 rounded-xl p-4 text-center">
                            <div class="text-2xl mb-2">📐</div>
                            <h3 class="text-xl font-bold text-blue-950">950</h3>
                            <p class="text-sm text-slate-500">Square Feet</p>
                        </div>

                        <div class="bg-slate-50 rounded-xl p-4 text-center">
                            <div class="text-2xl mb-2">🏠</div>
                            <h3 class="text-lg font-bold text-blue-950">Apartment</h3>
                            <p class="text-sm text-slate-500">Property Type</p>
                        </div>

                    </div>

                </div>


                <!-- Description -->
                <div class="p-5 md:p-7 border-b border-slate-200">

                    <h2 class="text-xl font-bold text-blue-950 mb-4">
                        Description
                    </h2>

                    <p class="text-slate-600 leading-7">
                        A beautiful and well-maintained apartment located in
                        Bashundhara Residential Area, Dhaka. The apartment offers
                        spacious bedrooms, clean bathrooms, a modern kitchen,
                        and a comfortable living environment. It is close to
                        North South University, shopping centers, restaurants,
                        and public transportation. Ideal for students and
                        working professionals.
                    </p>

                </div>


                <!-- Location Details -->
                <div class="p-5 md:p-7 border-b border-slate-200">

                    <h2 class="text-xl font-bold text-blue-950 mb-5">
                        Location Details
                    </h2>

                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

                        <div>
                            <p class="text-sm text-slate-500 mb-1">Address</p>
                            <p class="font-semibold text-blue-950">House 12, Road 5</p>
                        </div>

                        <div>
                            <p class="text-sm text-slate-500 mb-1">Block</p>
                            <p class="font-semibold text-blue-950">Block C</p>
                        </div>

                        <div>
                            <p class="text-sm text-slate-500 mb-1">Area</p>
                            <p class="font-semibold text-blue-950">Bashundhara R/A</p>
                        </div>

                        <div>
                            <p class="text-sm text-slate-500 mb-1">City</p>
                            <p class="font-semibold text-blue-950">Dhaka</p>
                        </div>

                        <div>
                            <p class="text-sm text-slate-500 mb-1">Postal Code</p>
                            <p class="font-semibold text-blue-950">1229</p>
                        </div>

                    </div>

                </div>


                <!-- Tenant Preferences -->
                <div class="p-5 md:p-7 border-b border-slate-200">

                    <h2 class="text-xl font-bold text-blue-950 mb-5">
                        Tenant Preferences
                    </h2>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <!-- Tenant Type -->
                        <div>

                            <p class="text-sm text-slate-500 mb-3">
                                Preferred Tenant Type
                            </p>

                            <div class="flex flex-wrap gap-2">

                                <span class="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-sm font-medium">
                                    Bachelor
                                </span>

                                <span class="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-sm font-medium">
                                    Student
                                </span>

                                <span class="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-sm font-medium">
                                    Job Holder
                                </span>

                            </div>

                        </div>

                        <!-- Gender -->
                        <div>

                            <p class="text-sm text-slate-500 mb-3">
                                Preferred Gender
                            </p>

                            <span class="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg text-sm font-medium">
                                Male
                            </span>

                        </div>

                    </div>

                </div>


                <!-- Availability -->
                <div class="p-5 md:p-7">

                    <h2 class="text-xl font-bold text-blue-950 mb-4">
                        Availability Information
                    </h2>

                    <div
                        class="bg-blue-50 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                        <div>
                            <p class="text-sm text-slate-500">
                                Available From
                            </p>

                            <p class="text-lg font-bold text-blue-950 mt-1">
                                01 December 2026
                            </p>
                        </div>

                        <span class="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold w-fit">
                            Available
                        </span>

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
    name: "ViewListing",
    components: {
        FooterSlide
    }
};  
</script>