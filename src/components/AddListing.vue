<template>
    <div class="w-full bg-slate-50">

        <!-- ================= NAVIGATION BAR ================= -->
        <nav class="relative z-20 bg-blue-500 shadow-md w-full">

            <div class="w-full h-20 px-3 flex justify-between items-center">

                <!-- Logo: Left -->
                <div class="w-52">
                    <img class="w-full h-auto object-contain" src="../assets/logo.png" alt="Roomrental">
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
            <div class="mb-7">
                <h2 class="text-2xl font-bold text-blue-950">
                    Add New Listing!
                </h2>
                <p class="text-slate-500 mt-1">
                    Fill in the details below to add a new property.
                </p>
            </div>

            <!-- Listing Form -->
            <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">

                <form @submit.prevent="submitListing">

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <!-- Title -->
                        <div class="md:col-span-2">
                            <label class="block text-blue-950 font-semibold mb-2">
                                Listing Title
                            </label>
                            <input type="text" v-model="form.title" placeholder="Enter property title"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Description -->
                        <div class="md:col-span-2">
                            <label class="block text-blue-950 font-semibold mb-2">
                                Description
                            </label>
                            <textarea v-model="form.description" rows="4" placeholder="Describe your property..."
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
                                required></textarea>
                        </div>

                        <!-- Property Type -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Property Type
                            </label>
                            <select v-model="form.property_type"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                                <option value="" disabled>Select property type</option>
                                <option value="apartment">Apartment</option>
                                <option value="seat">Seat</option>
                                <option value="room">Room</option>
                            </select>
                        </div>

                        <!-- Rent Amount -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Rent Amount (৳)
                            </label>
                            <input type="number" v-model="form.rent_amount" placeholder="Enter monthly rent" min="0"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Bedrooms -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Bedrooms
                            </label>
                            <input type="number" v-model="form.bedrooms" placeholder="Number of bedrooms" min="0"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Bathrooms -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Bathrooms
                            </label>
                            <input type="number" v-model="form.bathrooms" placeholder="Number of bathrooms" min="0"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Square Feet -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Square Feet (sqft)
                            </label>
                            <input type="number" v-model="form.sqft" placeholder="Enter area in sqft" min="0"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Address -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Address
                            </label>
                            <input type="text" v-model="form.address" placeholder="House / Road / Street"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Block -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Block
                            </label>
                            <input type="text" v-model="form.block" placeholder="Enter block"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition">
                        </div>

                        <!-- City -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                City
                            </label>
                            <input type="text" v-model="form.city" placeholder="Enter city"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Area -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Area
                            </label>
                            <input type="text" v-model="form.area" placeholder="Enter area"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Postal Code -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Postal Code
                            </label>
                            <input type="text" v-model="form.postal_code" placeholder="Enter postal code"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>

                        <!-- Available From -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Available From
                            </label>
                            <input type="date" v-model="form.available_from"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                        </div>



                        <!-- Gender -->
                        <div>
                            <label class="block text-blue-950 font-semibold mb-2">
                                Preferred Gender
                            </label>
                            <select v-model="form.gender"
                                class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                                required>
                                <option value="" disabled>Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="others">Others</option>
                            </select>
                        </div>

                    </div>

                    <!-- Tenant Type -->
                    <div>
                        <label class="block text-blue-950 font-semibold mt-3 mb-3">
                            Preferred Tenant Type
                        </label>

                        <div class="space-y-3">

                            <label class="flex items-center gap-3 cursor-pointer text-slate-700">
                                <input type="checkbox" value="bachelor" v-model="form.tenant_type"
                                    class="w-5 h-5 accent-blue-950 cursor-pointer">
                                Bachelor
                            </label>

                            <label class="flex items-center gap-3 cursor-pointer text-slate-700">
                                <input type="checkbox" value="job_holder" v-model="form.tenant_type"
                                    class="w-5 h-5 accent-blue-950 cursor-pointer">
                                Job Holder
                            </label>

                            <label class="flex items-center gap-3 cursor-pointer text-slate-700">
                                <input type="checkbox" value="student" v-model="form.tenant_type"
                                    class="w-5 h-5 accent-blue-950 cursor-pointer">
                                Student
                            </label>

                        </div>
                    </div>

                    

                    <!-- Property Images -->
                    <div class="md:col-span-2 mt-2">

                        <label class="block text-blue-950 font-semibold mb-3">
                            Property Images
                        </label>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">

                            <!-- Image 1 -->
                            <div>
                                <label class="block text-slate-600 text-sm mb-2">
                                    Image 1 (Main Image)
                                </label>

                                <input type="file" accept="image/*" @change="handleImage($event, 0)"
                                    class="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 text-sm cursor-pointer"
                                    required>
                            </div>

                            <!-- Image 2 -->
                            <div>
                                <label class="block text-slate-600 text-sm mb-2">
                                    Image 2
                                </label>

                                <input type="file" accept="image/*" @change="handleImage($event, 1)"
                                    class="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 text-sm cursor-pointer">
                            </div>

                            <!-- Image 3 -->
                            <div>
                                <label class="block text-slate-600 text-sm mb-2">
                                    Image 3
                                </label>

                                <input type="file" accept="image/*" @change="handleImage($event, 2)"
                                    class="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 text-sm cursor-pointer">
                            </div>

                        </div>
                    </div>

                    <!-- Submit Button -->
                    <div class="flex justify-end mt-8 pt-6 border-t border-slate-200">
                        <button type="submit"
                            class="px-8 py-3 bg-blue-950 text-white font-semibold rounded-lg hover:bg-blue-800 transition duration-300 cursor-pointer shadow-md">
                            Add Listing
                        </button>
                    </div>

                </form>

            </div>

        </main>


    </section>

    <FooterSlide />


</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "AddListing",
     components: {
        FooterSlide
    },

    data() {
        return {
            form: {
                title: "",
                description: "",
                property_type: "",
                rent_amount: "",
                bedrooms: "",
                bathrooms: "",
                sqft: "",
                address: "",
                block: "",
                city: "",
                area: "",
                postal_code: "",
                available_from: "",
                tenant_type: [],
                gender: ""
            },

            images: [null, null, null]
        };
    },

    methods: {
        // Handle Property Images
        handleImage(event, index) {
            const file = event.target.files[0];

            if (file) {
                this.images[index] = file;
            }
        },

        // Submit Listing
        submitListing() {
            console.log("Listing Data:", this.form);
            console.log("Property Images:", this.images);

            // Laravel API integration will be added here.
        }
    }
};
</script>