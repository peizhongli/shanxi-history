<template>
  <h1 class="title">藏品</h1>
  <van-grid :column-num="2" :gutter="10" :border="false" clickable>
    <van-grid-item
      v-for="(item, index) in collections"
      class="item"
      :key="index"
      @click="toDetail(index)"
    >
      <van-image :src="item.image" />
      <p>{{ item.title }}</p>
    </van-grid-item>
  </van-grid>
  <van-popup
    v-model:show="show"
    position="right"
    :style="{ width: '100%', height: '100%' }"
    @closed="handleClose"
  >
    <van-nav-bar
      :title="current.title"
      left-arrow
      @click-left="handleClose"
      class="pop-bar"
    />
    <div class="collection">
      <h1>{{ current.title }}</h1>
      <img :src="current.image" alt="" @click="openPreview([current.image])" />
      <ul>
        <li data-label="时期：">{{ current.time }}</li>
        <li data-label="文物级别：">{{ current.level }}</li>
        <li data-label="出土地点：">{{ current.place }}</li>
        <li data-label="尺寸：">{{ current.size }}</li>
        <li data-label="材质：">{{ current.material }}</li>
      </ul>
      <p v-for="(i, idx) in current.description" :key="idx">{{ i }}</p>
    </div>
  </van-popup>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { showImagePreview } from "vant";
import axios from "axios";

const router = useRouter();

const collections = ref([]);
const show = ref(false);
const current = ref({});

const getCollections = async () => {
  try {
    const { data } = await axios("/apis/collections.json");
    collections.value = data;
  } catch (error) {
    console.log("error :>> ", error);
  }
};

const toDetail = (index) => {
  show.value = true;
  current.value = collections.value[index];
};

const handleClose = () => {
  show.value = false;
  current.value = {};
};

const openPreview = (imgs, index) => {
  showImagePreview({
    images: imgs,
    startPosition: index,
  });
};

onMounted(() => {
  getCollections();
});
</script>
<style lang="less" scoped>
.item {
  color: #333;

  p {
    margin-top: 10px;
    text-indent: 0;
  }

  :deep(.van-grid-item__content) {
    border-radius: 6px;
  }

  :deep(img) {
    margin-top: 0;
  }
}

h1 {
  margin-bottom: 20px;
}
li {
  &::before {
    content: attr(data-label);
  }
}

.collection {
  max-height: calc(100vh - 46px);
  overflow: auto;
  padding: 30px;
  color: #333;

  img {
    width: 50%;
    margin: 10px auto;
  }
}

.pop-bar:deep(.van-icon-arrow-left) {
  font-size: 23px;
  color: #333;
}
</style>
