<script setup>
import { useFavoritesStore } from "@/stores/favorites";
import { useCartStore } from "@/stores/cart";

const favoritesStore = useFavoritesStore();
const cartStore = useCartStore();
defineProps({
    product: Object,
});
</script>
<template>
    <div
        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-100 p-4 sm:gap-5 sm:p-5"
    >
        <div class="flex w-full min-w-0 gap-3 sm:w-auto sm:flex-1 sm:gap-4">
            <div class="h-20 w-20 shrink-0 overflow-hidden rounded-lg sm:h-30 sm:w-30">
                <img
                    :src="product.imageUrl"
                    alt=""
                    class="h-full w-full object-contain"
                />
            </div>
            <div class="min-w-0">
                <h3 class="mb-3 wrap-break-word font-semibold sm:text-xl">
                    {{ product.title }}
                </h3>
                <div class="flex flex-wrap items-center gap-2">
                    <button
                        @click="favoritesStore.toggleFavorite(product)"
                        class="rounded-4xl shadow p-3 cursor-pointer hover:scale-110 transition"
                        :class="[
                            favoritesStore.isFavorite(product.id)
                                ? 'bg-red-500'
                                : 'bg-white',
                        ]"
                    >
                        <!-- иконка like-outline.svg -->
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M9.99999 18.0417C9.74166 18.0417 9.49166 18.0083 9.28332 17.9333C6.09999 16.8417 1.04166 12.9667 1.04166 7.24167C1.04166 4.325 3.39999 1.95834 6.29999 1.95834C7.80832 1.95834 9.14999 2.59167 9.99999 3.60834C10.85 2.59167 12.1917 1.95834 13.7 1.95834C16.6 1.95834 18.9583 4.325 18.9583 7.24167C18.9583 12.9667 13.9 16.8417 10.7167 17.9333C10.5083 18.0083 10.2583 18.0417 9.99999 18.0417ZM6.29999 3.20834C4.09166 3.20834 2.29166 5.01667 2.29166 7.24167C2.29166 12.9333 7.76666 16.1 9.69166 16.7583C9.84166 16.8083 10.1667 16.8083 10.3167 16.7583C12.2333 16.1 17.7083 12.9417 17.7083 7.24167C17.7083 5.01667 15.9083 3.20834 13.7 3.20834C12.4417 3.20834 11.2667 3.8 10.6167 4.79167C10.3417 5.20834 9.65832 5.20834 9.38332 4.79167C8.73332 3.79167 7.56666 3.20834 6.29999 3.20834Z"
                                :fill="
                                    favoritesStore.isFavorite(product.id)
                                        ? '#fff'
                                        : '#263141'
                                "
                            />
                        </svg>
                    </button>
                    <button
                        @click="cartStore.removeFromCart(product.id)"
                        class="rounded-4xl bg-white shadow p-3 cursor-pointer hover:scale-110 transition"
                    >
                        <!-- Иконка trash-icon -->
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18 5.31667C15.225 5.04167 12.4333 4.9 9.65 4.9C8 4.9 6.35 4.98333 4.7 5.15L3 5.31667M7.58333 4.475L7.76667 3.38333C7.9 2.59167 8 2 9.40833 2H11.5917C13 2 13.1083 2.625 13.2333 3.39167L13.4167 4.475M16.2083 7.95L15.6667 16.3417C15.575 17.65 15.5 18.6667 13.175 18.6667H7.825C5.5 18.6667 5.425 17.5667 5.33333 16.3417L4.79167 7.95M9.10833 14.0833H11.8833M8.41667 10.75H12.5833"
                                stroke="#263141"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <div>
            <b class="text-lg sm:text-xl">{{ product.price.toLocaleString("ru-RU") }} ₽</b>
        </div>
        <div class="flex shrink-0 items-center rounded-xl bg-white p-1">
            <button
                class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl p-3 hover:bg-slate-200 transition"
                @click="cartStore.updateQuantity(product.id, -1)"
            >
                -
            </button>
            <span class="min-w-8 px-1 text-center">{{ product.quantity }}</span>
            <button
                class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl p-3 hover:bg-slate-200 transition"
                @click="cartStore.updateQuantity(product.id, 1)"
            >
                +
            </button>
        </div>
    </div>
</template>