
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

            <div class="relative max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">

                <span class="inline-block px-5 py-2 rounded-full bg-blue-800 text-blue-100 text-sm font-semibold mb-6">
                    GET IN TOUCH
                </span>

                <h1 class="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                    We'd Love to
                    <span class="text-blue-400">Hear From You.</span>
                </h1>

                <p class="text-blue-100 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
                    Have a question, need assistance, or want to know more
                    about RoomRental? Our team is here to help you.
                </p>

            </div>

        </section>


        <!-- ================= CONTACT INFORMATION ================= -->
        <section class="max-w-7xl mx-auto px-6 -mt-10 relative z-10">

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                <!-- Email -->
                <div class="bg-white rounded-2xl shadow-lg p-7 text-center hover:-translate-y-2 transition duration-300">

                    <div class="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl mb-5">
                        <i class="fas fa-envelope"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-2">
                        Email Us
                    </h3>

                    <p class="text-slate-500 mb-3">
                        Send us your questions anytime.
                    </p>

                    <a href="mailto:support@roomrental.com"
                        class="text-blue-600 font-semibold hover:underline">
                        support@roomrental.com
                    </a>

                </div>

                <!-- Phone -->
                <div class="bg-white rounded-2xl shadow-lg p-7 text-center hover:-translate-y-2 transition duration-300">

                    <div class="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl mb-5">
                        <i class="fas fa-phone-alt"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-2">
                        Call Us
                    </h3>

                    <p class="text-slate-500 mb-3">
                        Talk to our support team.
                    </p>

                    <a href="tel:+8801XXXXXXXXX"
                        class="text-blue-600 font-semibold hover:underline">
                        +880 1XXXXXXXXX
                    </a>

                </div>

                <!-- Location -->
                <div class="bg-white rounded-2xl shadow-lg p-7 text-center hover:-translate-y-2 transition duration-300">

                    <div class="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl mb-5">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>

                    <h3 class="text-xl font-bold text-blue-950 mb-2">
                        Our Location
                    </h3>

                    <p class="text-slate-500 mb-3">
                        We are here to serve you.
                    </p>

                    <p class="text-blue-600 font-semibold">
                        Bangladesh
                    </p>

                </div>

            </div>

        </section>


        <!-- ================= CONTACT FORM SECTION ================= -->
        <section class="max-w-7xl mx-auto px-6 py-20">

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

                <!-- Left Content -->
                <div class="pt-3">

                    <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">
                        Contact Us
                    </span>

                    <h2 class="text-3xl md:text-4xl font-bold text-blue-950 mt-4 mb-6 leading-tight">
                        Let's Start a
                        <span class="text-blue-600">Conversation</span>
                    </h2>

                    <p class="text-slate-600 leading-8 mb-8">
                        Whether you are looking for a rental property, want
                        to list your property, or have questions about our
                        platform, feel free to reach out. We would be happy
                        to assist you.
                    </p>

                    <!-- Contact Details -->
                    <div class="space-y-6">

                        <div class="flex items-start gap-4">

                            <div class="w-12 h-12 shrink-0 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                <i class="fas fa-envelope"></i>
                            </div>

                            <div>
                                <h3 class="font-bold text-blue-950">
                                    Email Support
                                </h3>

                                <p class="text-slate-500 mt-1">
                                    support@roomrental.com
                                </p>
                            </div>

                        </div>

                        <div class="flex items-start gap-4">

                            <div class="w-12 h-12 shrink-0 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                <i class="fas fa-clock"></i>
                            </div>

                            <div>
                                <h3 class="font-bold text-blue-950">
                                    Support Hours
                                </h3>

                                <p class="text-slate-500 mt-1">
                                    Saturday – Thursday
                                </p>

                                <p class="text-slate-500">
                                    9:00 AM – 6:00 PM
                                </p>
                            </div>

                        </div>

                        <div class="flex items-start gap-4">

                            <div class="w-12 h-12 shrink-0 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                <i class="fas fa-headset"></i>
                            </div>

                            <div>
                                <h3 class="font-bold text-blue-950">
                                    Customer Assistance
                                </h3>

                                <p class="text-slate-500 mt-1">
                                    We are ready to help with your rental journey.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>


                <!-- Right Contact Form -->
                <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-9">

                    <h3 class="text-2xl font-bold text-blue-950 mb-2">
                        Send Us a Message
                    </h3>

                    <p class="text-slate-500 mb-7">
                        Fill out the form below and we'll get back to you.
                    </p>

                    <form @submit.prevent="submitForm">

                        <!-- Name and Email -->
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    v-model="form.name"
                                    placeholder="Enter your name"
                                    required
                                    class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                >
                            </div>

                            <div>
                                <label class="block text-blue-950 font-semibold mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    v-model="form.email"
                                    placeholder="Enter your email"
                                    required
                                    class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                >
                            </div>

                        </div>

                        <!-- Phone -->
                        <div class="mt-5">

                            <label class="block text-blue-950 font-semibold mb-2">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                v-model="form.phone"
                                placeholder="Enter your phone number"
                                class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                            >

                        </div>

                        <!-- Subject -->
                        <div class="mt-5">

                            <label class="block text-blue-950 font-semibold mb-2">
                                Subject
                            </label>

                            <select
                                v-model="form.subject"
                                required
                                class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none bg-white focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                            >
                                <option value="" disabled>Select a subject</option>
                                <option value="General Inquiry">General Inquiry</option>
                                <option value="Rental Assistance">Rental Assistance</option>
                                <option value="Property Listing">Property Listing</option>
                                <option value="Technical Support">Technical Support</option>
                                <option value="Feedback">Feedback</option>
                                <option value="Other">Other</option>
                            </select>

                        </div>

                        <!-- Message -->
                        <div class="mt-5">

                            <label class="block text-blue-950 font-semibold mb-2">
                                Your Message
                            </label>

                            <textarea
                                v-model="form.message"
                                rows="5"
                                placeholder="Write your message here..."
                                required
                                class="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none resize-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                            ></textarea>

                        </div>

                        <!-- Submit Button -->
                        <button
                            type="submit"
                            class="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-semibold shadow-md transition duration-300"
                        >
                            Send Message
                            <i class="fas fa-paper-plane ml-2"></i>
                        </button>

                    </form>

                </div>

            </div>

        </section>


        <!-- ================= FAQ SECTION ================= -->
        <section class="bg-blue-50 py-20">

            <div class="max-w-4xl mx-auto px-6">

                <div class="text-center mb-12">

                    <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">
                        Need Help?
                    </span>

                    <h2 class="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                        Frequently Asked Questions
                    </h2>

                    <p class="text-slate-500 mt-4">
                        Here are some answers to common questions.
                    </p>

                </div>

                <div class="space-y-4">

                    <div
                        v-for="(faq, index) in faqs"
                        :key="index"
                        class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
                    >

                        <button
                            @click="toggleFaq(index)"
                            class="w-full flex items-center justify-between gap-4 p-5 text-left"
                        >

                            <span class="font-semibold text-blue-950">
                                {{ faq.question }}
                            </span>

                            <i
                                :class="openFaq === index
                                    ? 'fas fa-minus text-blue-600'
                                    : 'fas fa-plus text-blue-600'"
                            ></i>

                        </button>

                        <div
                            v-if="openFaq === index"
                            class="px-5 pb-5 text-slate-500 leading-7"
                        >
                            {{ faq.answer }}
                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- ================= CALL TO ACTION ================= -->
        <section class="px-6 py-20">

            <div class="max-w-7xl mx-auto bg-blue-600 rounded-3xl px-6 py-14 md:py-16 text-center relative overflow-hidden">

                <div class="absolute w-64 h-64 bg-blue-400 rounded-full opacity-30 -top-28 -left-20"></div>

                <div class="absolute w-72 h-72 bg-blue-800 rounded-full opacity-30 -bottom-40 -right-20"></div>

                <div class="relative">

                    <h2 class="text-3xl md:text-4xl font-bold text-white mb-5">
                        Your Perfect Place Is Waiting!
                    </h2>

                    <p class="text-blue-100 max-w-2xl mx-auto leading-7 mb-8">
                        Explore available rental properties and find a place
                        that matches your needs and lifestyle.
                    </p>

                    <button
                        @click="$router.push('/search')"
                        class="bg-white text-blue-600 px-9 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition shadow-lg"
                    >
                        Explore Properties
                        <i class="fas fa-arrow-right ml-2"></i>
                    </button>

                </div>

            </div>

        </section>


        <!-- ================= FOOTER ================= -->
        <footer class="bg-blue-950 text-white pt-12 pb-6">

            <div class="max-w-7xl mx-auto px-6">

                <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

                    <!-- Logo and Description -->
                    <div>

                        <img
                            src="../assets/logo.png"
                            alt="RoomRental"
                            class="w-48 mb-5"
                        >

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

    </div>
</template>


<script>
export default {
    name: "ContactPage",

    data() {
        return {
            form: {
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            },

            openFaq: null,

            faqs: [
                {
                    question: "How can I find a rental property?",
                    answer: "You can visit our property search page and explore available properties based on your preferred location, budget, and accommodation requirements."
                },
                {
                    question: "Can landlords list their properties on RoomRental?",
                    answer: "Yes. Landlords can create an account, complete their profile, and add property listings to connect with potential tenants."
                },
                {
                    question: "Who can use RoomRental?",
                    answer: "RoomRental is designed for students, bachelors, and working professionals looking for suitable rental accommodation, as well as landlords who want to list their properties."
                },
                {
                    question: "How can I contact the support team?",
                    answer: "You can contact us through the contact form on this page or use the email and phone information provided above."
                }
            ]
        };
    },

    methods: {
        toggleFaq(index) {
            this.openFaq = this.openFaq === index ? null : index;
        },

        submitForm() {
            console.log("Contact Form Data:", this.form);

            alert("Thank you for contacting RoomRental! Your message has been received.");

            this.form = {
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            };
        }
    }
};
</script>
