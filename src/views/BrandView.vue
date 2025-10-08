<script setup lang="ts">
import { onMounted } from 'vue';
import { useBreadcrumbStore } from '@/store';
import { BreadcrumbMenu } from '@fewangsit/wangsvue-fats/breadcrumb';
import BrandModule from '@/components/modules/BrandModule/BrandModule.vue';

const { setBreadcrumbs } = useBreadcrumbStore();

const menus: BreadcrumbMenu[] = [
  {
    name: 'Settings',
  },
  {
    name: 'Asset',
  },
  {
    name: 'Brand',
  },
];

onMounted(() => {
  setBreadcrumbs(menus);
});
</script>

<template>
  <BrandModule />
</template>
