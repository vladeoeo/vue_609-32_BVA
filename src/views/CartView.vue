<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { useOrdersStore } from "@/stores/orders";
import CartProduct from "@/components/cards/CartProduct.vue";
import VInput from "@/components/form/VInput.vue";
import RadioCard from "@/components/form/RadioCard.vue";

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();
const ordersStore = useOrdersStore();

// Доставка
const deliveryMethod = ref("pickup"); // 'pickup' | 'courier'
const address = reactive({
    city: "",
    street: "",
    apartment: "",
    comment: "",
});

const validationError = ref("");
const isSubmitting = ref(false);

// Проверка заполнения адреса перед оформлением
const validateForm = () => {
    validationError.value = "";
    if (deliveryMethod.value === "courier") {
        if (!address.city.trim() || !address.street.trim()) {
            validationError.value =
                "Пожалуйста, укажите город и улицу для доставки курьером";
            return false;
        }
    }
    return true;
};

// Непосредственное создание заказа и редирект на страницу заказа
const processOrderCreation = async () => {
    if (!validateForm()) return;

    isSubmitting.value = true;
    try {
        const deliveryDetails = {
            delivery: {
                method: deliveryMethod.value,
                methodLabel:
                    deliveryMethod.value === "pickup"
                        ? "Самовывоз из магазина"
                        : "Доставка курьером",
                fullAddress:
                    deliveryMethod.value === "courier"
                        ? `${address.city}, ${address.street}${address.apartment ? ", кв. " + address.apartment : ""}${address.comment ? " (" + address.comment + ")" : ""}`
                        : "Пункт самовывоза",
            },
        };
        const createdOrder = await ordersStore.createOrder(deliveryDetails);
        cartStore.clearCart(); // Очищаем корзину
        router.push({ name: "orders" }); // Перенаправляем на страницу заказов
    } catch (err) {
        validationError.value = err.message;
    } finally {
        isSubmitting.value = false;
    }
};
// Обработчик нажатия на кнопку «Оформить заказ»
const handleOrderClick = () => {
    if (!validateForm()) return;
    if (authStore.isAuthenticated) {
        processOrderCreation();
    } else {
        // Если гость — открываем модальное окно регистрации
        authStore.activeModal = "register";
    }
};
</script>
<template>
    <main class="pt-6 sm:pt-10">
        <h1 class="mb-5 text-3xl font-bold sm:text-[40px]">Корзина</h1>
        <div v-if="cartStore.items.length === 0" class="flex flex-col gap-5">
            <p>Корзина пуста 🛒</p>
            <RouterLink to="/" class="underline">Перейти к покупкам</RouterLink>
        </div>
        <div v-else class="flex flex-col gap-5 lg:flex-row lg:items-start">
            <div class="flex w-full min-w-0 flex-col gap-4 lg:w-auto lg:flex-2">
                <cart-product v-for="item in cartStore.items" :key="item.id" :product="item"></cart-product>
            </div>
            <div class="flex w-full min-w-0 flex-col gap-3 rounded-2xl bg-slate-100 p-4 sm:p-5 lg:w-auto lg:flex-1">
                <h2 class="text-lg font-bold text-slate-800"> Способ получения </h2>
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <!-- Вариант 1: Самовывоз -->
                    <radio-card labelText="Самовывоз из магазина" description="Бесплатно, сегодня" v-model="deliveryMethod" value="pickup"/>
                    <!-- Вариант 2: Доставка курьером -->
                    <radio-card labelText="Доставка курьером" description="По указанному адресу" v-model="deliveryMethod" value="courier"/>
                </div>
                <!-- Поля адреса (отображаются только при выборе курьера) -->
                <div v-if="deliveryMethod === 'courier'" class="space-y-4 border-t border-slate-200 pt-4">
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                        <v-input label-text="Город *" placeholder="Например, Сургут" v-model="address.city"/>
                        <v-input label-text="Улица и дом *" placeholder="ул. Ленина, д. 10" v-model="address.street"/>
                    </div>
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                        <v-input label-text="Квартира / Офис" placeholder="кв. 42" v-model="address.apartment"/>
                        <v-input label-text="Комментарий курьеру" placeholder="Код домофона, подъезд" v-model="address.comment"/>
                    </div>
                </div>
                <p v-if="validationError" class="mb-2 text-xs text-red-600"> {{ validationError }}</p>
                <button @click="handleOrderClick" :disabled="isSubmitting"
                    class="p-4 bg-red-500 rounded-2xl text-white font-medium cursor-pointer hover:bg-red-400 disabled:bg-red-200 transition"
                >
                    {{ isSubmitting ? "Оформление..." : "Оформить заказ" }}
                </button>
                <div class="flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h4 class="text-md font-bold">Итого:</h4>
                        <p>Товаров ({{ cartStore.totalItems }})</p>
                    </div>
                    <b class="text-xl">
                        {{ cartStore.totalPrice.toLocaleString("ru-RU") }}₽
                    </b>
                </div>
            </div>
        </div>
    </main>
</template>