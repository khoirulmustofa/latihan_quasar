<template>
  <q-layout view="hHh Lpr fFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title>
          Aplikasi Saya
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <!-- Konten utama -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Tab navigasi di footer -->
    <q-footer elevated class="bg-white">
      <q-tabs
        no-caps
        active-color="primary"
        indicator-color="transparent"
        class="text-grey-8"
      >
        <q-route-tab
          name="home"
          icon="home"
          label="Home"
          to="/home"
          exact
        />
        <q-route-tab
          name="keuangan"
          icon="account_balance"
          label="Keuangan"
          to="/home/keuangan"
        />
        <q-route-tab
          name="menu"
          icon="menu"
          label="Menu"
          to="/home/menu"
        />
        <q-route-tab
          name="profile"
          icon="person"
          label="Profile"
          to="/home/profile"
        />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
// Tidak perlu script tambahan
</script>
