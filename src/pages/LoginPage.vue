<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center bg-blue-1"> <!-- Ubah warna latar -->
        <q-card class="q-pa-md" style="width: 90%; max-width: 400px;">
          <q-card-section>
            <h5 class="text-center text-dark">Login</h5>
          </q-card-section>
          <q-card-section>
            <q-form @submit.prevent="handleLogin">
              <q-input v-model="email" label="Email" type="email" class="q-mb-md" />
              <q-input v-model="password" label="Password" type="password" />
              <q-btn type="submit" label="Login" color="primary" class="full-width q-mt-md" />
            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const router = useRouter();

const handleLogin = async () => {
  // Lakukan validasi/login di sini
  await router.replace('/home');
};
</script>
