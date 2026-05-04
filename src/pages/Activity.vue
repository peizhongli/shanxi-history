<template>
  <h1><van-icon name="flower-o" />临时展览</h1>
  <div
    v-for="(item, index) in activities"
    :key="index"
    class="card"
    @click="toDetail(item)"
  >
    <img :src="item.images[0]" alt="" />
    <h2>{{ item.title }}</h2>
    <p class="time"><van-icon name="clock-o" />{{ item.date }}</p>
    <p class="location"><van-icon name="location-o" />{{ item.place }}</p>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { showImagePreview } from "vant";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();

const activities = ref([]);

const getActivities = async () => {
  try {
    const { data } = await axios("/apis/activities.json");
    activities.value = data;
  } catch (error) {}
};

const toDetail = (item) => {
  router.push(`/activity/${item.id}`);
};

onMounted(() => {
  getActivities();
});
</script>
<style lang="less" scoped>
.card {
  width: 90vw;
  margin: 10px auto;
  padding: 12px;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
}

img {
  border-radius: 6px;
  margin: 0;
}

h1 {
  .van-icon {
    font-size: 26px;
    margin: 2px 5px 0 0;
  }
}
h2 {
  color: #333;
  margin: 10px 0 0;
  font-size: 18px;
}

.time,
.location {
  margin: 5px 0 0;
  padding: 0;
  text-indent: 0;
  font-size: 15px;
  color: #666;

  .van-icon {
    margin-right: 4px;
  }
}

.location {
  margin-top: 0;
}
</style>
