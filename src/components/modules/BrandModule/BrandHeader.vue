<script setup lang="ts">
import { shallowRef, watch } from 'vue';
import {
  Button,
  ButtonDownload,
  ButtonFilter,
  ButtonSearch,
} from '@fewangsit/wangsvue-fats';
import { Member } from '@/types/member.type';
import DialogDeleteUser from './DialogDeleteUser/DialogDeleteUser.vue';
import BrandDialogRegisterEditForm from './BrandDialogRegisterEditForm.vue';

const dataSelected = shallowRef<Member[]>([]);
const showRegisterDialog = shallowRef<boolean>(false);
const showDeleteUserDialog = shallowRef<boolean>(false);
</script>

<template>
  <div class="flex justify-end gap-2" data-wv-section="tabletoolbars">
    <div class="flex gap-1">
      <ButtonSearch class="ml-auto" table-name="brand" />
      <ButtonFilter table-name="brand" />
      <ButtonDownload file-name="Download" table-name="brand" />
    </div>
    <Button @click="showRegisterDialog = true" icon="add" label="Brand" />
  </div>

  <DialogDeleteUser
    v-model:visible="showDeleteUserDialog"
    :list="dataSelected"
    list-label="name"
  />
  <BrandDialogRegisterEditForm
    :visible="showRegisterDialog"
    @close-dialog-form="showRegisterDialog = false"
  />
</template>
