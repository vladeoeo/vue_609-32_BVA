<script setup>
import { useFavoritesStore } from "@/stores/favorites";
import VProduct from "@/components/cards/VProduct.vue";
const favoritesStore = useFavoritesStore();
</script>
<template>
    <main class="pt-6 sm:pt-10">
        <h1 class="mb-5 text-3xl font-bold sm:text-[40px]">Избранное</h1>
        <div
            v-if="favoritesStore.items.length === 0"
            class="flex flex-col gap-5"
        >
            <p>В избранном пока ничего нет 🤍</p>
            <RouterLink
                class="underline"
                to="/"
            >
                Перейти в каталог
            </RouterLink>
        </div>
        <div
            v-else
            class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5"
        >
            <v-product
                v-for="item in favoritesStore.items"
                :key="item.id"
                :product="item"
            ></v-product>
        </div>
    </main>
</template>