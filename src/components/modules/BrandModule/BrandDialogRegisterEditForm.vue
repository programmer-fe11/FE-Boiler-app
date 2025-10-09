<script setup lang="ts">
import {
  ButtonBulkAction,
  ButtonSelectTree,
  DialogForm,
  InputBadge,
} from '@fewangsit/wangsvue-fats/';

import { ref, shallowRef } from 'vue';

const props = defineProps<{ idEdit?: string }>();
const emit = defineEmits<{ closeDialogForm: [] }>();
const visible = defineModel<boolean>('visible', { required: true });

const selectedCategory = ref<number[]>([]);
const dataSelected = shallowRef<any>();
</script>

<template>
  <DialogForm
    v-model:visible="visible"
    :buttons-template="['submit', 'cancel', 'clear']"
    :header="!props.idEdit ? 'Create Brand' : 'Edit Brand'"
    @close="emit('closeDialogForm')"
    show-stay-checkbox
    stay-checkbox-label="Stay on this form after submitting"
    width="large"
  >
    <!--
 bodyComponent = InputBadge pada add brand dialog selectcategory =
    buttonselecttree 
-->
    <template #fields>
      <div class="flex flex-col gap-3">
        <div class="flex gap-6">
          <InputBadge
            class="flex-1"
            label="Brand Name"
            mandatory
            placeholder="Enter brand name"
          />
          <ButtonSelectTree
            v-model:value="selectedCategory"
            class="flex-1"
            field-data-key="id"
            field-label="Category"
            label="Select Category"
            mandatory
            selection-mode="checkbox"
            type="category"
          />
        </div>
        <div class="flex flex-col gap-2">
          <ButtonBulkAction
            v-model:selected-data="dataSelected"
            :options="[{ label: 'delete', icon: 'delete-bin', danger: true }]"
            show-select-all-button
          />
        </div>
      </div>
    </template>
  </DialogForm>
</template>
