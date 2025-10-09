<script setup lang="ts">
import { computed, shallowRef } from 'vue';
import { BadgeGroup, DataTable } from '@fewangsit/wangsvue-fats';
import {
  TableColumn,
  TableCellComponent,
} from '@fewangsit/wangsvue-fats/datatable';
import { MenuItem } from '@fewangsit/wangsvue-fats/menuitem';
import router from '@/router';
import DialogDeleteUser from './DialogDeleteUser/DialogDeleteUser.vue';
import BrandTableFilter from './BrandTableFilter.vue';
import BrandHeader from './BrandHeader.vue';

import { GetBrandListAssetQueryParameter } from '@tagsamurai/fats-api-services/src/dto/settingsBrand.dto';
import { SettingBrandService } from '@tagsamurai/fats-api-services';
import { FetchListResponse } from '@tagsamurai/fats-api-services/src/types/fetchResponse.type';
import { BrandList } from '@tagsamurai/fats-api-services/src/types/settingsBrand.type';
import { Category, Model } from '@/types/brand.type';
import { BadgeGroupProps } from '@fewangsit/wangsvue-fats/badgegroup';
import { Brand } from '@tagsamurai/fats-api-services/src/types/importData.type';

const selectedBrand = shallowRef<Brand>();
const showDeleteUserDialog = shallowRef<boolean>(false);

const singleAction: MenuItem[] = [
  {
    label: 'Edit',
    icon: 'edit',
    command: (): void => {
      console.log('test');
    },
  },
  {
    label: 'Detail',
    icon: 'file-info',
    command: (): void => {
      router.push(`/detail/${selectedBrand.value?._id}`);
    },
  },
  {
    label: 'Delete User',
    icon: 'delete-bin',
    danger: true,
    command: (): void => {
      showDeleteUserDialog.value = true;
    },
  },
];

const tableColumns = computed<TableColumn[]>(() => {
  return [
    {
      field: 'name',
      header: 'Brand',
      sortable: true,
      fixed: true,
    },
    {
      field: 'category',
      header: 'Category',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const categoryName = data.category.map((item: Category) => item.name);
        return {
          component: BadgeGroup,
          props: {
            labels: categoryName,
            severity: 'primary',
            limit: 2,
          } as BadgeGroupProps,
        };
      },
    },
    {
      field: 'models',
      header: 'Model/Type',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const modelName = data.models.map((model: Model) => model.name);
        return {
          component: BadgeGroup,
          props: {
            labels: modelName,
            severity: 'dark',
            limit: 2,
          } as BadgeGroupProps,
        };
      },
    },
    {
      field: 'totalAssets',
      header: 'Total Asset',
      sortable: true,
      fixed: true,
    },
    {
      field: 'updatedAt',
      header: 'Last Modified',
      sortable: true,
      fixed: true,
    },
  ];
});

const getTableData = async (
  params: GetBrandListAssetQueryParameter,
): Promise<FetchListResponse<BrandList> | undefined> => {
  try {
    const { data } = await SettingBrandService.getBrandList(params);
    console.log(data);
    return data;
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
    @toggle-option="selectedBrand = $event"
    data-key="_id"
    lazy
    table-name="brand"
    use-option
    use-paginator
  />
  <DialogDeleteUser
    v-model:visible="showDeleteUserDialog"
    :list="selectedBrand ? [selectedBrand] : []"
    list-label="name"
  />
</template>
