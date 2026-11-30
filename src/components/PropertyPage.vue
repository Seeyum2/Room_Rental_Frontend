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

        <section class="w-full min-h-screen bg-white py-6">

            <div class="w-full max-w-8xl mx-auto px-5 md:px-8 flex flex-col">

                <!-- Property Heading -->
                <div class="w-full flex justify-between items-center mb-6">
                    <div>
                        <h1 class="text-4xl font-bold text-blue-950">
                            Shared room in a quiet flat
                        </h1>
                        <p class="text-xl text-slate-500 mt-1">
                            Shared room in Block #C, Bashundhara, Dhaka
                        </p>
                    </div>
                </div>

                <!-- IMAGE GALLERY: FIRST ROW -->
                <div class="w-full grid grid-cols-1 md:grid-cols-3 gap-3 h-auto h-[400px] mb-10">

                    <div class="md:col-span-2 h-[300px] md:h-full rounded-2xl overflow-hidden">
                        <img src="../assets/properties/property1.jpg" class="w-full h-full object-cover" alt="">
                    </div>

                    <div class="grid grid-rows-2 gap-3 h-[300px] md:h-full">
                        <div class="rounded-2xl overflow-hidden">
                            <img src="../assets/properties/property2.jpg" class="w-full h-full object-cover" alt="">
                        </div>

                        <div class="rounded-2xl overflow-hidden">
                            <img src="../assets/properties/property3.jpg" class="w-full h-full object-cover" alt="">
                        </div>
                    </div>

                </div>

                <div class="mt-0 clear-both">

                    <!-- CONTENT AND PRICING: SECOND ROW -->
                    <div class="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                        <!-- PROPERTY DETAILS -->
                        <div class="lg:col-span-2 min-w-0">

                            <div class="pb-6 border-b border-slate-200">
                                <h2 class="text-3xl font-semibold text-blue-950">
                                    Hosted by Md Mizanur Rahman
                                </h2>
                                <p class="text-lg text-slate-500 mt-1">
                                    1 room, shared bath, 2 flatmates, non-furnished
                                </p>
                            </div>

                            <!-- Highlights -->
                            <div class="py-6 border-b border-slate-200 space-y-5">

                                <div class="flex gap-4">
                                    <i class="fa-solid fa-shield-halved text-blue-600"></i>
                                    <div>
                                        <h3 class="font-semibold text-slate-800">Verified Landlord </h3>
                                        <p class="text-sm text-slate-500">
                                            Landlord's identity and place have been checked.
                                        </p>
                                    </div>
                                </div>

                                <div class="flex gap-4">
                                    <i class="fa-regular fa-calendar text-blue-600"></i>
                                    <div>
                                        <h3 class="font-semibold text-slate-800">Flexible stays</h3>
                                        <p class="text-sm text-slate-500">
                                            Flexible move-in and move-out dates.
                                        </p>
                                    </div>
                                </div>

                                <div class="flex gap-4">
                                    <i class="fa-solid fa-circle-dollar-to-slot text-blue-600"></i>
                                    <div>
                                        <h3 class="font-semibold text-slate-800">Bills included</h3>
                                        <p class="text-sm text-slate-500">
                                            Electricity, water and Wi-Fi included.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <!-- About -->
                            <div class="py-6 border-b border-slate-200">
                                <h2 class="text-3xl font-semibold text-blue-950 mb-3">
                                    About this place
                                </h2>
                                <p class="text-xl text-slate-600 leading-7">
                                    A bright room with a window.
                                    The flat is shared with friendly mates and is
                                    close to cafes, shops and university.
                                </p>
                            </div>

                            <!-- Amenities -->
                            <div class="py-6">
                                <h2 class="text-xl font-semibold text-blue-950 mb-5">
                                    What this place offers
                                </h2>

                                <div class="grid grid-cols-2 md:grid-cols-3 gap-5 text-xl text-slate-700">
                                    <p><i class="fa-solid fa-wifi text-blue-600 mr-2"></i>Fast Wi-Fi</p>
                                    <!-- <p><i class="fa-solid fa-chair text-blue-600 mr-2"></i>Desk and chair</p> -->
                                    <!-- <p><i class="fa-solid fa-soap text-blue-600 mr-2"></i>Washing machine</p> -->
                                    <p><i class="fa-solid fa-utensils text-blue-600 mr-2"></i>Shared kitchen</p>
                                    <p><i class="fa-solid fa-toilet text-blue-600 mr-2"></i>Washroom</p>
                                    <p><i class="fa-solid fa-bed text-blue-600 mr-2"></i>Bed shared</p>
                                </div>
                            </div>

                        </div>

                        <!-- PRICING CARD -->
                        <div class="lg:col-span-1 min-w-0">

                            <div class="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 lg:sticky lg:top-24">

                                <div class="flex justify-between items-center mb-5">
                                    <h2 class="text-4xl font-bold text-blue-950">
                                        ৳15,000
                                        <span class="text-xl font-normal text-slate-500">
                                            / month
                                        </span>
                                    </h2>


                                </div>

                                <div class="border border-slate-200 rounded-xl overflow-hidden mb-5">

                                    <div class="grid grid-cols-1">
                                        <div class="p-3 border-r border-b border-slate-200">
                                            <label class="text-lg font-semibold">Starting from</label>
                                            <h1>01 December 2026</h1>
                                        </div>
                                    </div>

                                    <div class="p-3">
                                        <label class="text-lg font-semibold">Roommate required</label>
                                        <h1>2 persons</h1>
                                    </div>

                                </div>

                                <div class="flex justify-between items-center mb-5">
                                    <h2 class="text-4xl font-bold text-blue-950">
                                        Landlord Contact Information

                                    </h2>


                                </div>

                                <div class="border border-slate-200 rounded-xl overflow-hidden mb-5">

                                    <div class="grid grid-cols-1">
                                        <div class="p-3 border-r border-b border-slate-200">
                                            <label class="text-lg font-semibold">Phone Number</label>
                                            <h1>+8801712345678</h1>
                                        </div>
                                    </div>

                                    <div class="p-3">
                                        <label class="text-lg font-semibold">Address</label>
                                        <h1>13/2, Block #C, Bashundhara R/A, Dhaka</h1>
                                    </div>

                                </div>



                                <hr class="my-6">

                                <div class="space-y-3 text-sm text-slate-600">
                                    <div class="flex justify-between">
                                        <span>First month</span>
                                        <span>৳15,000</span>
                                    </div>

                                    <div class="flex justify-between">
                                        <span>Refundable deposit</span>
                                        <span>৳15,000</span>
                                    </div>

                                    <div class="flex justify-between">
                                        <span>Service fee</span>
                                        <span>৳500</span>
                                    </div>

                                    <hr>

                                    <div class="flex justify-between font-bold text-blue-950">
                                        <span>Total due at booking</span>
                                        <span>৳30,500</span>
                                    </div>
                                </div>



                            </div>

                        </div>

                    </div>

                </div>

                <div>
                    <h1 class="text-3xl font-semibold text-blue-950 mb-7">Locate your stay at google maps</h1>
                    <img clas="w-600" src="../assets/maps.png" alt="">
                </div>

            </div>

        </section>

    </div>

    <FooterSlide />
</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "PropertyPage",
    components: {
        FooterSlide
    }
};
</script>