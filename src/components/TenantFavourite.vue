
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
                        class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <span>⌂</span>
                        Dashboard
                    </a>

                    <a href="/tenant-favourite"
                        class=" flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white font-medium">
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



                </div>
            </main>

        </section>

    </div>

    <FooterSlide />
</template>

<script>
import FooterSlide from './FooterSlide.vue';
export default {
    name: "TenantFavourite",
    components: {
        FooterSlide
    }
};
</script>
