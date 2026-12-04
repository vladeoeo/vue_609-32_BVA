<script setup>
    import {useCartStore} from '@/stores/cart';
    import {useRouter} from 'vue-router';
    import cartProduct from '@/components/cartProduct.vue';

    const cartStore = useCartStore();
    const router = useRouter();

    const checkout = () => {
        alert('Заказ успешно "оформлен"!')
        cartStore.clearCart(); // очищаем корзину
        router.push({name:"orders"}) // перенаправляем на страницу заказов
    }

</script>

<template>
    <main class="pt-10">
        <h1 class="text-[40px] font-bold mb-5">Корзина</h1>
        <div
            v-if="cartStore.items.length === 0"
            class="flex flex-col gap-5"
        >
            <p>Корзина пуста</p>
            <RouterLink to="/" class="underline">Перейти к покупкам</RouterLink>
        </div>
        <div
            v-else
            class="flex gap-5 items-start"
        >
            <div class="flex flex-2 flex-col gap-5">
                <cart-product
                    v-for="item in cartStore.items"
                    :key="item.id"
                    :product="item"
                >
                </cart-product>
            </div>
            <div class="p-5 bg-slate-100 rounded-4x1 flex flex-col gap-3 flex-1">
                <button
                    @click="checkout"
                    class="p-4 bg-red-500 rounded-2x1 text-white font-medium cursor-pointer hover:bg-red-400 transition"
                >
                    Оформить заказ
                </button>
                <p class="text-slate-500 text-sm">
                    Адрес и дополнительную ифнормацию можно указать при оформлении заказа
                </p>
                <div class="flex justify-between items-end">
                    <div>
                        <h4 class="text-md font-bold">Итого:</h4>
                        <p>Товаров {{ cartStore.totalItems }}</p>
                    </div>
                    <b class="text-xl">
                        {{ cartStore.totalPrice.toLocaleString("ru-RU") }}Р
                    </b>
                </div>
            </div>
        </div>
    </main>
</template>