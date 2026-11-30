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
        <main class="flex-1 p-5 md:p-8 min-w-0">

            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div>
                    <h2 class="text-2xl font-bold text-blue-950">
                        Edit Listing Details!
                    </h2>
                    <p class="text-sm text-slate-500 mt-1">
                        Complete information about your property listing.
                    </p>
                </div>


            </div>


            <!-- Listing Details Card -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <form @submit.prevent="updateListing" class="p-5 md:p-7">

                    <!-- Basic Information -->
                    <div class="mb-8">
                        <h3 class="text-lg font-bold text-blue-950 mb-5">
                            Basic Information
                        </h3>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Property Title
                                </label>
                                <input type="text" v-model="form.title" placeholder="Enter property title"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Property Type
                                </label>
                                <select v-model="form.property_type"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                                    <option value="">Select property type</option>
                                    <option value="apartment">Apartment</option>
                                    <option value="seat">Seat</option>
                                    <option value="room">Room</option>
                                </select>
                            </div>

                            <div class="md:col-span-2">
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Description
                                </label>
                                <textarea v-model="form.description" rows="4" placeholder="Describe your property..."
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 resize-none"></textarea>
                            </div>

                        </div>
                    </div>

                    <div class="border-t border-slate-200 my-7"></div>

                    <!-- Property Details -->
                    <div class="mb-8">
                        <h3 class="text-lg font-bold text-blue-950 mb-5">
                            Property Details
                        </h3>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Monthly Rent (৳)
                                </label>
                                <input type="number" v-model="form.rent_amount" placeholder="15000"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Bedrooms
                                </label>
                                <input type="number" v-model="form.bedrooms" placeholder="2"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Bathrooms
                                </label>
                                <input type="number" v-model="form.bathrooms" placeholder="2"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Area (Sqft)
                                </label>
                                <input type="number" v-model="form.sqft" placeholder="950"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                        </div>
                    </div>

                    <div class="border-t border-slate-200 my-7"></div>

                    <!-- Location Information -->
                    <div class="mb-8">
                        <h3 class="text-lg font-bold text-blue-950 mb-5">
                            Location Information
                        </h3>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div class="md:col-span-2">
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Full Address
                                </label>
                                <input type="text" v-model="form.address" placeholder="Enter house number and road"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Block
                                </label>
                                <input type="text" v-model="form.block" placeholder="Enter block"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    City
                                </label>
                                <input type="text" v-model="form.city" placeholder="Enter city"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Area
                                </label>
                                <input type="text" v-model="form.area" placeholder="Enter area"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Postal Code
                                </label>
                                <input type="text" v-model="form.postal_code" placeholder="Enter postal code"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                        </div>
                    </div>

                    <div class="border-t border-slate-200 my-7"></div>

                    <!-- Tenant Preferences -->
                    <div class="mb-8">
                        <h3 class="text-lg font-bold text-blue-950 mb-5">
                            Tenant Preferences
                        </h3>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-3">
                                    Preferred Tenant Type
                                </label>

                                <div class="flex flex-wrap gap-5">

                                    <label class="flex items-center gap-2 text-slate-600">
                                        <input type="checkbox" value="bachelor" v-model="form.tenant_type"
                                            class="w-4 h-4 accent-blue-600">
                                        Bachelor
                                    </label>

                                    <label class="flex items-center gap-2 text-slate-600">
                                        <input type="checkbox" value="student" v-model="form.tenant_type"
                                            class="w-4 h-4 accent-blue-600">
                                        Student
                                    </label>

                                    <label class="flex items-center gap-2 text-slate-600">
                                        <input type="checkbox" value="job_holder" v-model="form.tenant_type"
                                            class="w-4 h-4 accent-blue-600">
                                        Job Holder
                                    </label>

                                </div>
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Preferred Gender
                                </label>

                                <select v-model="form.gender"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="others">Others</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Available From
                                </label>
                                <input type="date" v-model="form.available_from"
                                    class="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400">
                            </div>

                        </div>
                    </div>

                    <div class="border-t border-slate-200 my-7"></div>

                    <!-- Property Images -->
                    <div class="mb-8">
                        <h3 class="text-lg font-bold text-blue-950 mb-2">
                            Property Images
                        </h3>
                        <p class="text-sm text-slate-500 mb-5">
                            Upload new images to replace the existing property images.
                        </p>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">

                            <div v-for="(image, index) in images" :key="index">
                                <label class="block text-sm font-semibold text-slate-700 mb-2">
                                    Property Image {{ index + 1 }}
                                </label>

                                <input type="file" accept="image/*" @change="handleImage($event, index)"
                                    class="w-full text-sm text-slate-600 border border-slate-300 rounded-lg p-3 file:mr-3 file:px-3 file:py-2 file:border-0 file:rounded-md file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200">
                            </div>

                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="border-t border-slate-200 pt-6 flex flex-col-reverse sm:flex-row justify-end gap-3">

                        <button type="button" @click="$router.push('/listing')"
                            class="px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-100 transition">
                            Cancel
                        </button>

                        <button type="submit" @click="$router.push('/listing')"
                            class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                            Update Listing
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
    name: "EditListing",

    components: {
        FooterSlide
    },

    data() {
        return {
            form: {
                title: "Modern 2 Bed Shared Apartment",
                description: "A comfortable apartment near NSU, shops, restaurants, and public transport.",
                property_type: "apartment",
                rent_amount: 15000,
                bedrooms: 2,
                bathrooms: 2,
                sqft: 950,
                address: "House 12, Road 5",
                block: "C",
                city: "Dhaka",
                area: "Bashundhara R/A",
                postal_code: "1229",
                available_from: "2026-12-01",
                tenant_type: ["bachelor", "student", "job_holder"],
                gender: "male"
            },

            images: [null, null, null]
        };
    },

    methods: {
        handleImage(event, index) {
            const file = event.target.files[0];

            if (file) {
                this.images[index] = file;
            }
        },

        updateListing() {
            const formData = new FormData();

            // Add listing information
            Object.keys(this.form).forEach(key => {
                if (key === "tenant_type") {
                    this.form.tenant_type.forEach(type => {
                        formData.append("tenant_type[]", type);
                    });
                } else {
                    formData.append(key, this.form[key]);
                }
            });

            // Add selected images
            this.images.forEach((image, index) => {
                if (image) {
                    formData.append(`images[${index}]`, image);
                }
            });

            console.log("Updated Listing Data:", this.form);
            console.log("Selected Images:", this.images);
            console.log("Form Data:", [...formData.entries()]);

            alert("Listing details are ready to be updated!");

        }
    }
};
</script>