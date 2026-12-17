<script setup>
import { onMounted, ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";
import LoginModal from "./components/modals/LoginModal.vue";
import RegisterModal from "./components/modals/RegisterModal.vue";

const authStore = useAuthStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const isMenuOpen = ref(false);
const menuButton = ref(null);

const closeMenuFromKeyboard = () => {
    if (!isMenuOpen.value) return;

    isMenuOpen.value = false;
    menuButton.value?.focus();
};

const openAuthModal = (modal) => {
    isMenuOpen.value = false;
    authStore.activeModal = modal;
};

onMounted(() => {
    authStore.checkAuth();
});
</script>

<template>
    <div class="flex min-h-dvh flex-col">
        <div class="mx-auto mb-12 w-full max-w-[1440px] px-4 sm:px-6 lg:mb-25">
            <nav
                aria-label="Основная навигация"
                class="border-b border-slate-200 py-3"
                @keydown.esc="closeMenuFromKeyboard"
            >
                <div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                    <div class="flex min-w-0 items-center justify-between gap-3 xl:shrink-0">
                        <div class="flex min-w-0 items-center gap-3">
                            <img
                                src="/logo.svg"
                                alt="Behoof"
                                class="h-auto w-32 sm:w-40 lg:w-auto"
                            />
                            <p class="hidden text-sm lg:block">
                                Лучшие цены <br />
                                в интернет-магазинах
                            </p>
                        </div>

                        <button
                            ref="menuButton"
                            type="button"
                            class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 transition hover:bg-slate-200 lg:hidden"
                            :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
                            :aria-expanded="isMenuOpen"
                            aria-controls="header-navigation"
                            @click="isMenuOpen = !isMenuOpen"
                        >
                            <svg
                                aria-hidden="true"
                                class="size-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                            >
                                <path v-if="isMenuOpen" d="M6 6l12 12M18 6L6 18" />
                                <path v-else d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>

                    <ul
                        id="header-navigation"
                        class="flex-col gap-2 border-t border-slate-200 pt-3 lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:gap-6 lg:border-0 lg:pt-0"
                        :class="isMenuOpen ? 'flex' : 'hidden'"
                    >
                        <li>
                            <RouterLink
                                :to="{ name: 'catalog' }"
                                @click="isMenuOpen = false"
                                class="flex min-h-11 items-center gap-2 text-sm sm:gap-3 sm:text-base"
                            >
                                <span
                                    class="shrink-0 rounded-xl bg-slate-100 p-2 transition hover:bg-slate-200 sm:p-3.5"
                                >
                                    <img
                                        src="/catalog-icon.svg"
                                        alt=""
                                    />
                                </span>
                                Каталог
                            </RouterLink>
                        </li>
                        <li>
                            <RouterLink
                                :to="{ name: 'cart' }"
                                @click="isMenuOpen = false"
                                class="flex min-h-11 items-center gap-2 text-sm sm:gap-3 sm:text-base"
                            >
                                <span class="shrink-0 rounded-xl bg-slate-100 p-2 transition hover:bg-slate-200 sm:p-3.5">
                                    <img src="/cart-icon.svg" alt="" />
                                </span>
                                Корзина ({{ cartStore.totalItems }})
                            </RouterLink>
                        </li>
                        <li>
                            <RouterLink
                                :to="{ name: 'favorites' }"
                                @click="isMenuOpen = false"
                                class="flex min-h-11 items-center gap-2 text-sm sm:gap-3 sm:text-base"
                            >
                                <span class="shrink-0 rounded-xl bg-slate-100 p-2 transition hover:bg-slate-200 sm:p-3.5">
                                    <img src="/like-outline.svg" alt="" />
                                </span>
                                Избранное ({{ favoritesStore.items.length }})
                            </RouterLink>
                        </li>
                        <li v-if="authStore.isAuthenticated">
                            <RouterLink
                                :to="{ name: 'orders' }"
                                @click="isMenuOpen = false"
                                class="flex min-h-11 items-center gap-2 text-sm sm:gap-3 sm:text-base"
                            >
                                <span class="shrink-0 rounded-xl bg-slate-100 p-2 transition hover:bg-slate-200 sm:p-3.5">
                                    <img src="/orders-icon.svg" alt="" />
                                </span>
                                Заказы
                            </RouterLink>
                        </li>
                        <li class="mt-1 flex min-w-0 flex-wrap items-center gap-3 border-t border-slate-200 pt-3 lg:mt-0 lg:border-0 lg:pt-0">
                            <!-- Блок авторизации -->
                            <template v-if="authStore.isAuthenticated">
                                <span
                                    class="min-w-0 wrap-break-word text-sm font-medium text-slate-700"
                                >{{ authStore.user?.fullName }} </span>
                                <button
                                    @click="isMenuOpen = false; authStore.logout()"
                                    class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium
                                    text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                                >Выйти</button>
                            </template>
                            <template v-else>
                                <button
                                    @click="openAuthModal('login')"
                                    class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700
                                    transition cursor-pointer hover:bg-slate-100"
                                >Войти</button>
                                <button
                                    @click="openAuthModal('register')"
                                    class="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white
                                    shadow-sm transition cursor-pointer hover:bg-red-400"
                                >Регистрация</button>
                            </template>
                        </li>
                    </ul>
                </div>
            </nav>
            <RouterView />
            <!-- Модальные окна -->
            <LoginModal
                :isOpen="authStore.activeModal === 'login'"
                @close="authStore.activeModal = null"
                @switch-to-register="authStore.activeModal = 'register'"
            />

            <RegisterModal
                :isOpen="authStore.activeModal === 'register'"
                @close="authStore.activeModal = null"
                @switch-to-login="authStore.activeModal = 'login'"
            />
        </div>
        <footer class="mt-auto bg-slate-100 p-4 sm:p-6">
            <div class="text-center text-sm text-slate-500 sm:text-base">
                Copyright © 2023 Behoof, Inc. Все права защищены
            </div>
        </footer>
    </div>
</template>

<style scoped></style>