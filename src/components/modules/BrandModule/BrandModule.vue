<script setup lang="ts">
import { computed, shallowRef } from 'vue';
import { Badge, BadgeGroup, DataTable } from '@fewangsit/wangsvue-fats';
import {
  FetchResponse,
  TableCellComponent,
  QueryParams,
  TableColumn,
} from '@fewangsit/wangsvue-fats/datatable';
import { MenuItem } from '@fewangsit/wangsvue-fats/menuitem';
import { Member } from '@/types/member.type';
import router from '@/router';
import DialogDeleteUser from './DialogDeleteUser/DialogDeleteUser.vue';
import BrandTableFilter from './BrandTableFilter.vue';
import BrandHeader from './BrandHeader.vue';

import { GetBrandListAssetQueryParameter } from '@tagsamurai/fats-api-services/src/dto/settingsBrand.dto';
import { SettingBrandService } from '@tagsamurai/fats-api-services';

const selectedUser = shallowRef<Member>();
const showDeleteUserDialog = shallowRef<boolean>(false);

const singleAction: MenuItem[] = [
  {
    label: 'Detail',
    icon: 'checkbox-blank-circle',
    command: (): void => {
      router.push('/detail');
    },
  },
  {
    label: 'Delete User',
    icon: 'checkbox-blank-circle',
    danger: true,
    command: (): void => {
      showDeleteUserDialog.value = true;
    },
  },
];

const tableColumns = computed<TableColumn[]>(() => {
  return [
    {
      field: 'nickName',
      header: 'Brand',
      sortable: true,
      reorderable: false,
      fixed: true,
      bodyComponent: (data: Member): TableCellComponent => ({
        component: Badge,
        props: {
          label: data.nickName,
        },
      }),
    },
    {
      field: 'email',
      header: 'Category',
      sortable: true,
      fixed: true,
    },
    {
      field: 'teams',
      header: 'Model/Type',
      sortable: false,
      bodyComponent: (data: Member): TableCellComponent => ({
        component: BadgeGroup,
        props: {
          labels: data.teams,
          limit: 2,
          headerLabel: 'Teams',
        },
      }),
    },
    {
      field: 'Total Asset',
      header: 'Total Asset',
      sortable: false,
      bodyComponent: (data: Member): TableCellComponent => ({
        component: BadgeGroup,
        props: {
          labels: data.teams,
          limit: 2,
          headerLabel: 'Teams',
        },
      }),
    },
    {
      field: 'Last Modified',
      header: 'Last Modified',
      sortable: false,
      bodyComponent: (data: Member): TableCellComponent => ({
        component: BadgeGroup,
        props: {
          labels: data.teams,
          limit: 2,
          headerLabel: 'Teams',
        },
      }),
    },
  ];
});

const getTableData = async (
  params: GetBrandListAssetQueryParameter,
): Promise<FetchResponse<Member> | undefined | void> => {
  try {
    const test = await SettingBrandService.getBrandList(params);
    console.log(test);
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <BrandHeader />
  <BrandTableFilter />
  <DataTable
    :columns="tableColumns"
    :fetch-function="getTableData"
    :options="singleAction"
    @toggle-option="selectedUser = $event"
    data-key="_id"
    lazy
    table-name="user-list"
    use-option
    use-paginator
  />
  <DialogDeleteUser
    v-model:visible="showDeleteUserDialog"
    :list="selectedUser ? [selectedUser] : []"
    list-label="name"
  />
</template>
