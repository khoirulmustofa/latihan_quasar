<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center bg-primary text-white">
        <div class="text-center">
          <q-spinner-puff color="white" size="5em" />
          <h4 class="q-mt-md text-weight-bold">Latihan Quasar</h4>
          <div class="text-subtitle1">Memuat aplikasi...</div>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

onMounted(() => {
  setTimeout(() => {
    void router.replace('/login');
  }, 2000);
});
</script>

<style scoped>
.bg-primary {
  background: linear-gradient(135deg, #1976D2 0%, #0D47A1 100%);
}
</style>
