<template>
  <div class="wrap">
    <h1>溯汉唐风韵源流 寻华夏文明根脉</h1>
    <div v-for="(item, index) in contentList" :key="index">
      <p>{{ item.paragraph }}</p>
      <img
        v-for="(i, idx) in item.images"
        :key="idx"
        :src="i"
        alt=""
        @click="openPreview(item.images, idx)"
      />
    </div>
    <div class="collection" v-for="(item, index) in collections" :key="index">
      <h1>{{ item.title }}</h1>
      <img :src="item.image" alt="" @click="openPreview([item.image])" />
      <ul>
        <li data-label="时期：">{{ item.time }}</li>
        <li data-label="文物级别：">{{ item.level }}</li>
        <li data-label="出土地点：">{{ item.place }}</li>
        <li data-label="尺寸：">{{ item.size }}</li>
        <li data-label="材质：">{{ item.material }}</li>
      </ul>
      <p v-for="(i, idx) in item.description" :key="idx">{{ i }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { showImagePreview } from "vant";
import axios from "axios";

const contentList = ref([]);
const collections = ref([]);

const getContent = async () => {
  try {
    const { data } = await axios("/apis/main.json");
    contentList.value = data;
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const getCollections = async () => {
  try {
    const { data } = await axios("/apis/collections.json");
    collections.value = data;
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const openPreview = (imgs, index) => {
  showImagePreview({
    images: imgs,
    startPosition: index,
  });
};

onMounted(() => {
  getContent();
  getCollections();
});
</script>
<style lang="less" scoped>
li {
  &::before {
    content: attr(data-label);
  }
}

.collection {
  margin-top: 30px;

  img {
    width: 50%;
    margin: 10px auto;
  }
}
</style>
