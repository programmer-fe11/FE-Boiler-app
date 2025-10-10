<script setup lang="ts">
import { Icon, DataTable, Badge, BadgeGroup } from '@fewangsit/wangsvue-fats/';
import { SettingBrandService } from '@tagsamurai/fats-api-services';
import {
  Component,
  computed,
  onBeforeUnmount,
  onMounted,
  shallowRef,
} from 'vue';
import { FetchListResponse } from '@tagsamurai/fats-api-services/src/types/fetchResponse.type';
import {
  BrandListAsset,
  BrandListCategory,
} from '@tagsamurai/fats-api-services/src/types/settingsBrand.type';
import { useRoute } from 'vue-router';

import {
  GetBrandListAssetQueryParameter,
  GetBrandListCategoryQueryParameter,
} from '@tagsamurai/fats-api-services/src/dto/settingsBrand.dto';
import {
  TableCellComponent,
  TableColumn,
} from '@fewangsit/wangsvue-fats/datatable';
import { AxiosResponse } from 'axios';
import { BadgeGroupProps } from '@fewangsit/wangsvue-fats/badgegroup';
import { BadgeProps } from '@fewangsit/wangsvue-fats/badge';
import { Category } from '@/types/brand.type';
import { Image } from '@fewangsit/wangsvue-fats';
import { ImageProps } from '@fewangsit/wangsvue-fats/image';

type BrandModel = {
  _id: string;
  name: string;
  key: number;
  brand: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

onMounted(() => {
  document.body.classList.replace('bg-grayscale-100', 'bg-white');
});

onBeforeUnmount(() => {
  document.body.classList.replace('bg-white', 'bg-grayscale-100');
});
const route = useRoute();

const showCategoryList = shallowRef<boolean>(false);
const showRelatedAsset = shallowRef<boolean>(false);

const tableColumnDetail = computed<TableColumn[]>(() => {
  return [
    {
      field: 'category',
      header: 'Category',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        return {
          component: Badge,
          props: {
            label: data.category.name,
            severity: 'primary',
          } as BadgeProps,
        };
      },
    },
    {
      field: 'models',
      header: 'Model/Type',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const modelName = data.models.map((item: BrandModel) => item.name);
        return {
          component: BadgeGroup,
          props: {
            labels: modelName,
            severity: 'primary',
            limit: 2,
          } as BadgeGroupProps,
        };
      },
    },
  ];
});

const tableColumnRelatedAsset = computed<TableColumn[]>(() => {
  return [
    {
      field: 'assets',
      header: 'Photo',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const photo = data.assets.assetImageSmall;
        return {
          component: Image,
          props: {
            width: 28,
            src: photo,
          } as ImageProps,
        };
      },
    },
    { field: 'name', header: 'Name', sortable: true, fixed: true },
    {
      field: 'assets',
      header: 'Model/Type',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const model = data.assets.model.name;
        return {
          component: Badge,
          props: { label: model, severity: 'dark' } as BadgeProps,
        };
      },
    },
    {
      field: 'assets',
      header: 'Group',
      sortable: true,
      fixed: true,
      bodyComponent: (data): TableCellComponent => {
        const group = data.assets.group.name;
        return {
          component: Badge,
          props: { label: group, severity: 'primary' } as BadgeProps,
        };
      },
    },
    {
      field: 'assets.updatedAt',
      header: 'Last Modified',
      sortable: true,
      fixed: true,
    },
  ];
});

const getDetail = async (
  params: GetBrandListCategoryQueryParameter,
): Promise<FetchListResponse<BrandListCategory>> => {
  const { data } = await SettingBrandService.getBrandListCategory(
    route.params.id as string,
    params,
  );
  console.log(data);
  return data;
};

const getRelatedAsset = async (
  params: GetBrandListAssetQueryParameter,
): Promise<FetchListResponse<BrandListAsset>> => {
  const { data } = await SettingBrandService.getBrandListAsset(
    route.params.id as string,
    params,
  );
  console.log(data);
  return data;
};
getRelatedAsset({});
</script>

<template>
  <div class="flex flex-col py-[3px] gap-3">
    <h2 class="!font-bold !text-[14px]">Brand Detail</h2>
    <h3 class="!font-bold">Name: <Badge label="Samsung" /></h3>
    <div
      @click="showCategoryList = !showCategoryList"
      class="w-full cursor-pointer flex justify-between items-center text-xs font-medium bg-primary-50 p-2 rounded-lg"
    >
      Category List
      <Icon
        :icon="!showCategoryList ? 'arrow-down' : 'arrow-up-s'"
        class="text-black w-6 h-6 border transition-all"
      />
    </div>

    <DataTable
      v-show="showCategoryList"
      :columns="tableColumnDetail"
      :fetch-function="getDetail"
    />
    <div
      @click="showRelatedAsset = !showRelatedAsset"
      class="w-full cursor-pointer flex justify-between text-xs items-center font-medium bg-primary-50 p-2 rounded-lg"
    >
      Related Asset
      <Icon
        :icon="!showRelatedAsset ? 'arrow-down' : 'arrow-up-s'"
        @click="showRelatedAsset = !showRelatedAsset"
        class="text-black w-6 h-6 border transition-all"
      />
    </div>
    <DataTable
      v-show="showRelatedAsset"
      :columns="tableColumnRelatedAsset"
      :fetch-function="getRelatedAsset"
    />
  </div>
</template>
