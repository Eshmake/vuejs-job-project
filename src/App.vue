<!--App.vue-->

<!--Contains cross-page formatting-->

<script setup>
    import Navbar from '@/components/Navbar.vue';
    import { RouterView } from 'vue-router';
</script>

<template>
    <Navbar />
    <RouterView />
</template>