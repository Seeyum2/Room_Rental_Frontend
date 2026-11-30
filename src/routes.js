import {createWebHistory, createRouter} from "vue-router";

import IndexPage from './components/IndexPage.vue';

import LoginPage from './components/LoginPage.vue';
import RegisterPage from './components/RegisterPage.vue';
import HomePage from './components/HomePage.vue';
import AboutPage from './components/AboutPage.vue';
import ContactPage from './components/ContactPage.vue';

import PropertyPage from './components/PropertyPage.vue';
import LandlordPage from './components/LandlordPage.vue';
import ListingPage from './components/ListingPage.vue';
import LandlordProfile from './components/LandlordProfile.vue';
import AddListing from './components/AddListing.vue';
import ViewListing from './components/ViewListing.vue';
import EditListing from './components/EditListing.vue';
import EditLandlord from './components/EditLandlord.vue';

import TenantPage from './components/TenantPage.vue';
import TenantFavourite from './components/TenantFavourite.vue';
import TenantProfile from './components/TenantProfile.vue';
import EditTenant from './components/EditTenant.vue';




const routes= [
    {
        name: 'IndexPage',
        path: '/',
        component: IndexPage
    },
    {
        name: 'LoginPage',
        path: '/log-in',
        component: LoginPage
    },
    {
        name: 'RegisterPage',
        path: '/register',
        component: RegisterPage
    },
    {
        name: 'HomePage',
        path: '/home-page',
        component: HomePage
    },
    {
        name: 'AboutPage',
        path: '/about',
        component: AboutPage
    },
    {
        name: 'ContactPage',
        path: '/contact',
        component: ContactPage
    },
    {
        name: 'PropertyPage',
        path: '/property',
        component: PropertyPage
    },
    {
        name: 'LandlordPage',
        path: '/landlord',
        component: LandlordPage
    },
    {
        name: 'ListingPage',
        path: '/listing',
        component: ListingPage
    },
    {
        name: 'LandlordProfile',
        path: '/landlord-profile',
        component: LandlordProfile
    },
    {
        name: 'AddListing',
        path: '/add-listing',
        component: AddListing
    },
    {
        name: 'ViewListing',
        path: '/view-listing',
        component: ViewListing
    },
    {
        name: 'EditListing',
        path: '/edit-listing',
        component: EditListing
    },
    {
        name: 'EditLandlord',
        path: '/edit-landlord',
        component: EditLandlord
    },
    {
        name: 'TenantPage',
        path: '/tenant',
        component: TenantPage
    },
    {
        name: 'TenantFavourite',
        path: '/tenant-favourite',
        component: TenantFavourite
    },
    {
        name: 'TenantProfile',
        path: '/tenant-profile',
        component: TenantProfile
    },
    {
        name: 'EditTenant',
        path: '/edit-tenant',
        component: EditTenant
    }
];
const router=createRouter({
    history:createWebHistory(),
    routes
});

export default router;