<template>
  <div>
    <h2>{{ details.title }}</h2>
    <p class="time"><van-icon name="clock-o" />{{ details.date }}</p>
    <p class="location"><van-icon name="location-o" />{{ details.place }}</p>
    <p v-for="(i, idx) in details.content" :key="idx">{{ i }}</p>
    <img
      v-for="(i, idx) in details.images"
      :key="idx"
      :src="i"
      alt=""
      @click="openPreview(details.images, idx)"
    />
    <RouterLink to="/activity" class="return-btn">{{
      "<< 返回活动"
    }}</RouterLink>
    <van-field
      v-model="message"
      rows="2"
      autosize
      label="评论"
      type="textarea"
      maxlength="140"
      show-word-limit
      label-width="40px"
      class="comment-wrap"
      placeholder="畅所欲言吧~（最多140字）"
    />
    <div style="text-align: right">
      <van-button plain hairline class="submit-btn" @click="submit" size="small"
        >提交</van-button
      >
    </div>
    <ul v-if="comments.length">
      <li v-for="(i, index) in comments" :key="index" class="comment">
        <van-divider />
        <p>{{ i.content }}</p>
        <p class="des">
          <span>{{ dayjs(i.createTime).format("YYYY-MM-DD HH:mm:ss") }}</span>
          <span
            >{{ i.name }}&nbsp;
            <van-icon name="delete-o" @click="onDelete(i)" />
          </span>
        </p>
      </li>
    </ul>
    <div v-else class="empty">空空如也，快来抢沙发~</div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { showImagePreview, showNotify, showConfirmDialog } from "vant";
import dayjs from "dayjs";
import axios from "axios";
import useLocalCRUD from "../hooks/useLocalCRUD";

const { addItem, queryItems, deleteItem } = useLocalCRUD("COMMENT_LIST");
const route = useRoute();
const router = useRouter();

const details = ref({});
const message = ref("");
const comments = ref([]);

const openPreview = (imgs, index) => {
  showImagePreview({
    images: imgs,
    startPosition: index,
  });
};

const getDetails = async () => {
  try {
    const { data } = await axios("/apis/activities.json");
    details.value = data.find((i) => i.id === +route.params.id);
  } catch (error) {}
};

const getComments = async () => {
  try {
    const { data } = await queryItems();
    comments.value = data.filter((i) => i.activityId === route.params.id);
  } catch (error) {}
};

const submit = async () => {
  await addItem({
    content: message.value,
    name: "周杰伦",
    activityId: route.params.id,
  });
  message.value = "";
  showNotify({ type: "success", message: "感谢评论！" });
  getComments();
};

const onDelete = async (item) => {
  try {
    await showConfirmDialog({
      message: "删除后无法恢复，确认删除吗？",
    });
    await deleteItem(item.id);
    showNotify({ type: "warning", message: "该评论已删除！" });
    getComments();
  } catch (error) {}
};

onMounted(() => {
  getDetails();
  getComments();
});
</script>
<style lang="less" scoped>
img {
  border-radius: 6px;
  margin: 10px auto 0;
}

h1 {
  .van-icon {
    font-size: 26px;
    margin: 2px 5px 0 0;
  }
}
h2 {
  margin: 10px 0 0;
  font-size: 18px;
}

.time,
.location {
  margin: 5px 0 0;
  padding: 0;
  text-indent: 0;
  font-size: 15px;

  .van-icon {
    margin-right: 4px;
  }
}

.location {
  margin-top: 0;
}

.return-btn {
  display: block;
  width: fit-content;
  margin: 30px auto;
  color: #fff;
  text-decoration: underline;
}

.comment-wrap {
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
}

.submit-btn {
  margin-top: 10px;
  background: #9d3621;
  color: #fff;
  border-color: #fff;
  padding: 0 15px;
}

.empty {
  margin: 20px auto 0;
  text-align: center;
}

.comment {
  padding: 0 10px;
  p {
    text-indent: 0;
  }
  .des {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
  }
}
</style>
