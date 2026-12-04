<script setup>
    import { useCartStore } from '@/stores/cart';

    const cartStore = useCartStore();
    defineProps({
        product: Object,
    });
</script>

<template>
    <div
        class="p-5 bg-slate-100 rounded-4x1 flex items-start justify-between gap-10"
    >
        <div class="flex gap-4 flex-1">
            <div class="w-30 h-30 overflow-hidden">
                <img
                    :src="product.imageUrl"
                    alt=""
                    class="w-full h-full object-cover"
                >
            </div>
            <div class="pt-2">
                <h3 class="text-xl font-semibold mb-3">
                    {{ product.title }}
                </h3>
                <div class="flex gap-3 items-center">
                    <button
                        @click="cartStore.removeFromCart(product.id)"
                        class="rounded-4x1 bg-red-500 shadow p-3 cursor-pointer hover:scale-110 transition"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.5 4.98335C14.725 4.70835 11.9333 4.56668 9.15 4.56668C7.5 4.56668 5.85 4.65001 4.2 4.81668L2.5 4.98335" fill="white"/>
<path d="M17.5 4.98335C14.725 4.70835 11.9333 4.56668 9.15 4.56668C7.5 4.56668 5.85 4.65001 4.2 4.81668L2.5 4.98335" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.08325 4.14166L7.26659 3.04999C7.39992 2.25832 7.49992 1.66666 8.90825 1.66666H11.0916C12.4999 1.66666 12.6083 2.29166 12.7333 3.05832L12.9166 4.14166" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.7084 7.61667L15.1667 16.0083C15.0751 17.3167 15.0001 18.3333 12.6751 18.3333H7.32508C5.00008 18.3333 4.92508 17.3167 4.83341 16.0083L4.29175 7.61667" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.6084 13.75H11.3834" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.91675 10.4167H12.0834" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

                    </button>
                </div>
            </div>
        </div>
        <div class="pt-2">
            <b class="text-xl">{{ product.price.toLocaleString("ru-RU") }}Р</b>
        </div>
        <div class="rounded-4x1 bg-white p-1 flex items-center">
            <button
                class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4x1 p-3 hover:bg-slate-200 transition"
                @click="cartStore.updateQuantity(product.id,-1)"
            >
                -
            </button>
            <span class="w-12 text-center">{{ product.quantity }}</span>
            <button
                class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4x1 p-3 hover:bg-slate-200 transition"
                @click="cartStore.updateQuantity(product.id,1)"
            >
                +
            </button>
        </div>
    </div>
</template>
