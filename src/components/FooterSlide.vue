<template>
    <footer class="bg-blue-950 text-white pt-12 pb-6">

        <div class="max-w-7xl mx-auto px-6">

            <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

                <!-- Logo and Description -->
                <div>

                    <img src="../assets/logo.png" alt="RoomRental" class="w-48 mb-5">

                    <p class="text-blue-200 leading-7 max-w-sm">
                        Making rental accommodation easier for students,
                        bachelors, and working professionals.
                    </p>

                </div>

                <!-- Quick Links -->
                <div>

                    <h3 class="text-lg font-bold mb-5">
                        Quick Links
                    </h3>

                    <ul class="space-y-3 text-blue-200">

                        <li>
                            <button @click="$router.push('/')" class="hover:text-white transition">
                                Home
                            </button>
                        </li>

                        <li>
                            <button @click="$router.push('/about')" class="hover:text-white transition">
                                About Us
                            </button>
                        </li>

                        <li>
                            <button @click="$router.push('/contact')" class="hover:text-white transition">
                                Contact Us
                            </button>
                        </li>

                        <li>
                            <button @click="$router.push('/search')" class="hover:text-white transition">
                                Explore Properties
                            </button>
                        </li>

                    </ul>

                </div>

                <!-- Contact -->
                <div>

                    <h3 class="text-lg font-bold mb-5">
                        Get In Touch
                    </h3>

                    <div class="space-y-4 text-blue-200">

                        <p class="flex items-center gap-3">
                            <i class="fas fa-envelope"></i>
                            support@roomrental.com
                        </p>

                        <p class="flex items-center gap-3">
                            <i class="fas fa-phone"></i>
                            +880 1XXXXXXXXX
                        </p>

                        <p class="flex items-center gap-3">
                            <i class="fas fa-map-marker-alt"></i>
                            Bangladesh
                        </p>

                    </div>

                </div>

            </div>

            <div class="border-t border-blue-800 pt-6 text-center text-blue-300 text-sm">
                © 2026 RoomRental. All Rights Reserved.
            </div>

        </div>

    </footer>
</template>

<script>
export default {
    name: 'FooterSlide'
}
</script>