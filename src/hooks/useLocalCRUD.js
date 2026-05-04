export const SUCCESS_CODE = 200;
export const ERROR_CODE = 400;

const generateUUID = () => {
  let dt = new Date().getTime();
  const uuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
    /[xy]/g,
    function (c) {
      const r = (dt + Math.random() * 16) % 16 | 0;
      dt = Math.floor(dt / 16);
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    }
  );
  return uuid;
};

const generateSuccess = (data = null) => {
  return {
    code: SUCCESS_CODE,
    data,
    success: true,
  };
};

const generateFailed = (data = null) => {
  return {
    code: ERROR_CODE,
    data,
    success: false,
  };
};

const useLocalCRUD = (key) => {
  const setData = (data) => {
    window.localStorage.setItem(key, JSON.stringify(data));
  };

  const getData = (defaultVal = []) => {
    const res = window.localStorage.getItem(key);
    return res ? JSON.parse(res) : defaultVal;
  };

  const queryItems = (search = {}) => {
    return new Promise((resolve, reject) => {
      const list = getData();
      resolve(
        generateSuccess(
          list.filter((i) => {
            let result = true;
            for (let j in search) {
              if (i[j] && !i[j].includes(search[j])) {
                result = false;
              }
            }
            return result;
          })
        )
      );
    });
  };

  const deleteItem = (id) => {
    return new Promise((resolve, reject) => {
      // const res = window.localStorage.get(key);
      // if (!res) {
      //   reject(generateFailed());
      // } else {
      setData(getData().filter((i) => i.id !== id));
      resolve(generateSuccess());
      // }
    });
  };

  const queryItem = (id) => {
    return new Promise((resolve, reject) => {
      const list = getData();
      resolve(generateSuccess(list.find((i) => i.id === id)));
    });
  };

  const addItem = (item) => {
    return new Promise((resolve, reject) => {
      setData([
        ...getData(),
        { ...item, createTime: +new Date(), id: generateUUID() },
      ]);
      resolve(generateSuccess());
    });
  };

  const updateItem = (id, item) => {
    return new Promise((resolve, reject) => {
      // const res = window.localStorage.get(key);
      // if (!res) {
      //   reject(generateFailed());
      // } else {
      setData(getData().map((i) => (i.id === id ? item : i)));
      resolve(generateSuccess());
      // }
    });
  };

  return {
    queryItems,
    queryItem,
    addItem,
    deleteItem,
    updateItem,
  };
};

export default useLocalCRUD;
