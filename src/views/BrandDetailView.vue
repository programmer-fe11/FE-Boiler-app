<script setup lang="ts">
import BrandDetailModule from '@/components/modules/BrandModule/BrandDetailModule.vue';
import { useBreadcrumbStore } from '@/store';
import { BreadcrumbMenu } from '@fewangsit/wangsvue-fats/breadcrumb';
import { onMounted } from 'vue';

onMounted(() => {
  setBreadcrumbs(menus);
});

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
  {
    name: 'Detail',
  },
];
</script>

<template>
  <BrandDetailModule />
</template>
