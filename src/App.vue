<script setup>
import VCatalog from './components/VCatalog.vue';
</script>

<template>
  <body class="flex flex-col justify-between h-dvh">
    <div class="mx-auto w-[1440px] mb-25">
      <nav class="py-3 border-b border-b-slate-200">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <img
              src="../public/favicon.ico"
              alt=""
            >
            <p class="text-sm">
              Лучшие цены <br/>
              в интернет-магазинах
            </p>
          </div>
          <ul class="flex gap-10">
            <li>
              <a
                href=""
                class="flex gap-3 items-center"
              >
                <span
                  class="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition"
                >
                  <img
                    src="../public/cart-icon.svg"
                  >
                </span>
                Корзина
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <v-catalog/>
    </div>
    <footer class="p-6 bg-slate-100">
      <div class="text-center text-slate-500">
        Copyright 2023 Behoof, Inc. Все права защищены
      </div>
    </footer>
  </body>
</template>